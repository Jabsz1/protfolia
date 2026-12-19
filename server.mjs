import { createServer } from "node:http";
import { createHash, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { createReadStream, mkdirSync, statSync } from "node:fs";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";
import { categories } from "./fathima-career-canvas.lovable.app/assets/categories.js";

const production = process.env.NODE_ENV === "production";
const password = process.env.ADMIN_PASSWORD || (production ? "" : "1234");
if (!password || (production && password.length < 12)) {
  throw new Error("Set ADMIN_PASSWORD to at least 12 characters for production.");
}

const site = fileURLToPath(new URL("./fathima-career-canvas.lovable.app/", import.meta.url));
const dataDir = resolve(process.env.PORTFOLIO_DATA_DIR || ".data");
const publicOrigin = process.env.PUBLIC_ORIGIN || process.env.RENDER_EXTERNAL_URL;
const digest = (value) => createHash("sha256").update(value).digest();
const expectedPassword = digest(password);
const sessions = new Map();
const attempts = new Map();
const sessionAge = 8 * 60 * 60 * 1000;
const maxFile = 10 * 1024 * 1024;
const idPattern = /^[0-9a-f-]{36}$/;
const staticTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};
const previewTypes = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp" };
const acceptedFiles = new Set([...Object.keys(previewTypes), ".pdf", ".doc", ".docx", ".xls", ".xlsx", ".csv", ".txt", ".eml", ".msg", ".html", ".htm", ".css", ".js", ".json", ".md", ".zip"]);

mkdirSync(dataDir, { recursive: true });
const db = new DatabaseSync(join(dataDir, "portfolio.sqlite"));
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS works (
    id TEXT PRIMARY KEY, category TEXT NOT NULL, title TEXT NOT NULL, description TEXT NOT NULL,
    link TEXT NOT NULL, file_name TEXT, file_type TEXT, file_data BLOB, updated_at INTEGER NOT NULL
  );
`);

const summaryColumns = "id, category, title, description, link, file_name, file_type";
const listAll = db.prepare("SELECT " + summaryColumns + " FROM works ORDER BY updated_at DESC, id");
const listCategory = db.prepare("SELECT " + summaryColumns + " FROM works WHERE category = ? ORDER BY updated_at DESC, id");
const existing = db.prepare("SELECT file_name FROM works WHERE id = ?");
const getFile = db.prepare("SELECT file_name, file_type, file_data FROM works WHERE id = ?");
const insert = db.prepare("INSERT INTO works VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
const update = db.prepare("UPDATE works SET category=?, title=?, description=?, link=?, updated_at=? WHERE id=?");
const replaceFile = db.prepare("UPDATE works SET file_name=?, file_type=?, file_data=? WHERE id=?");
const remove = db.prepare("DELETE FROM works WHERE id=?");

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function json(response, status, body, headers = {}) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers });
  response.end(JSON.stringify(body));
}

function cookie(value, seconds) {
  const secure = production ? "; Secure" : "";
  return "portfolio_session=" + value + "; Path=/; HttpOnly; SameSite=Strict; Max-Age=" + seconds + secure;
}

function sessionToken(request) {
  return /(?:^|;\s*)portfolio_session=([0-9a-f]{64})(?:;|$)/.exec(request.headers.cookie || "")?.[1];
}

function authenticated(request) {
  const token = sessionToken(request);
  return (sessions.get(token) || 0) > Date.now();
}

const cleanup = setInterval(() => {
  const now = Date.now();
  for (const [key, expiry] of sessions) if (expiry < now) sessions.delete(key);
  for (const [key, attempt] of attempts) if (attempt.until < now) attempts.delete(key);
}, 60_000);
cleanup.unref();

async function form(request, maxSize) {
  const chunks = [];
  let size = 0;
  if (Number(request.headers["content-length"]) > maxSize) throw new RequestError(413, "The upload exceeds the size limit.");
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > maxSize) {
      request.resume();
      throw new RequestError(413, "The upload exceeds the size limit.");
    }
    chunks.push(chunk);
  }
  try {
    return await new Response(Buffer.concat(chunks), {
      headers: { "content-type": request.headers["content-type"] || "" },
    }).formData();
  } catch {
    throw new RequestError(400, "The form could not be read.");
  }
}

function textField(fields, key, limit) {
  const value = fields.get(key) ?? "";
  if (typeof value !== "string" || value.length > limit) throw new RequestError(400, "Check the " + key + " field.");
  return value.trim();
}

function workSummary(row) {
  return {
    id: row.id, category: row.category, title: row.title, description: row.description, link: row.link,
    file: row.file_name ? { name: row.file_name, preview: row.file_type.startsWith("image/") } : null,
  };
}

async function saveWork(request, id) {
  const fields = await form(request, maxFile + 32_768);
  const category = textField(fields, "category", 60);
  const title = textField(fields, "title", 120);
  const description = textField(fields, "description", 2000);
  const link = textField(fields, "link", 2048);
  if (!Object.hasOwn(categories, category) || !title) throw new RequestError(400, "Choose a category and enter a title.");
  if (link) {
    const url = URL.parse(link);
    if (!url || !["https:", "http:"].includes(url.protocol) || url.username || url.password) {
      throw new RequestError(400, "Enter an HTTP or HTTPS project link.");
    }
  }

  const uploaded = fields.get("file");
  const removeCurrent = fields.has("removeFile");
  let file;
  if (uploaded !== null) {
    if (!(uploaded instanceof File) || !uploaded.size || uploaded.size > maxFile) {
      throw new RequestError(400, "Choose a nonempty file up to 10 MB.");
    }
    const name = uploaded.name.split(/[/\\]/).pop().replace(/[\x00-\x1f\x7f]/g, "").slice(0, 180);
    const extension = extname(name).toLowerCase();
    if (!acceptedFiles.has(extension)) throw new RequestError(400, "This file type is unsupported. Try a PDF or ZIP.");
    file = { name, type: previewTypes[extension] || "application/octet-stream", data: new Uint8Array(await uploaded.arrayBuffer()) };
  }

  const previous = id && existing.get(id);
  if (id && !previous) throw new RequestError(404, "This work no longer exists.");
  if (!(link || file || (previous?.file_name && !removeCurrent))) {
    throw new RequestError(400, "Add a work file or project link.");
  }

  const updatedAt = Date.now();
  if (!id) {
    id = randomUUID();
    insert.run(id, category, title, description, link, file?.name ?? null, file?.type ?? null, file?.data ?? null, updatedAt);
    return id;
  }
  db.exec("BEGIN");
  try {
    update.run(category, title, description, link, updatedAt, id);
    if (file || removeCurrent) replaceFile.run(file?.name ?? null, file?.type ?? null, file?.data ?? null, id);
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
  return id;
}

async function handleApi(request, response, url) {
  const path = url.pathname;
  const method = request.method;
  if (method === "GET" && path === "/api/health") return json(response, 200, { ok: true });
  if (method === "GET" && path === "/api/session") return json(response, 200, { authenticated: authenticated(request) });
  if (method === "GET" && path === "/api/works") {
    const category = url.searchParams.get("category");
    if (category && !Object.hasOwn(categories, category)) throw new RequestError(404, "Unknown work category.");
    const rows = category ? listCategory.all(category) : listAll.all();
    return json(response, 200, rows.map(workSummary));
  }

  const [, , collection, id, item, ...rest] = path.split("/");
  const workPath = collection === "works" && idPattern.test(id || "") && !rest.length;
  if (["GET", "HEAD"].includes(method) && workPath && item === "file") {
    const file = getFile.get(id);
    if (!file?.file_name) throw new RequestError(404, "File not found.");
    const download = url.searchParams.has("download") || !file.file_type.startsWith("image/");
    response.writeHead(200, {
      "Content-Type": download ? "application/octet-stream" : file.file_type,
      "Content-Length": file.file_data.byteLength,
      "Content-Disposition": (download ? "attachment" : "inline") + "; filename*=UTF-8''" + encodeURIComponent(file.file_name).replace(/[!'()*]/g, (character) => "%" + character.charCodeAt(0).toString(16)),
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "Cache-Control": "no-store",
    });
    return response.end(method === "HEAD" ? undefined : file.file_data);
  }

  if (!["POST", "PUT", "DELETE"].includes(method)) throw new RequestError(404, "Page not found.");
  if (request.headers["sec-fetch-site"] === "cross-site" || (request.headers.origin && request.headers.origin !== (publicOrigin || url.origin))) {
    throw new RequestError(403, "Open the portfolio directly to make changes.");
  }
  if (method === "POST" && path === "/api/login") {
    const key = production ? "public-admin" : request.socket.remoteAddress;
    const now = Date.now();
    const old = attempts.get(key);
    const attempt = old?.until > now ? old : { count: 0, until: now + 60_000 };
    if (attempt.count >= 8) throw new RequestError(429, "Too many attempts. Try again in a minute.");
    attempt.count += 1;
    attempts.set(key, attempt);
    const fields = await form(request, 2048);
    if (!timingSafeEqual(digest(textField(fields, "password", 128)), expectedPassword)) {
      throw new RequestError(401, "Incorrect password.");
    }
    attempts.delete(key);
    sessions.delete(sessionToken(request));
    const token = randomBytes(32).toString("hex");
    sessions.set(token, now + sessionAge);
    return json(response, 200, { authenticated: true }, { "Set-Cookie": cookie(token, sessionAge / 1000) });
  }

  if (!authenticated(request)) throw new RequestError(401, "Sign in to manage works.");
  if (method === "POST" && path === "/api/logout") {
    sessions.delete(sessionToken(request));
    return json(response, 200, { authenticated: false }, { "Set-Cookie": cookie("", 0) });
  }
  if (method === "POST" && path === "/api/works") return json(response, 201, { id: await saveWork(request) });
  if (workPath && item === undefined) {
    if (method === "PUT") return json(response, 200, { id: await saveWork(request, id) });
    if (method === "DELETE" && remove.run(id).changes) return json(response, 200, { deleted: true });
  }
  throw new RequestError(404, "Work not found.");
}

function serveSite(request, response, path) {
  if (!["GET", "HEAD"].includes(request.method)) throw new RequestError(405, "Method not allowed.");
  const name = path === "/" ? "index.html" : path.slice(1);
  const allowed = name === "index.html" || name === "favicon.svg" || /^assets\/[^/\\]+$/.test(name);
  const file = resolve(site, name);
  if (!allowed || !file.startsWith(resolve(site) + sep)) throw new RequestError(404, "Page not found.");
  const stats = statSync(file, { throwIfNoEntry: false });
  if (!stats?.isFile()) throw new RequestError(404, "Page not found.");
  response.writeHead(200, {
    "Content-Type": staticTypes[extname(file)] || "application/octet-stream",
    "Content-Length": stats.size,
    "Content-Security-Policy": "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
  });
  if (request.method === "HEAD") return response.end();
  createReadStream(file).on("error", () => response.destroy()).pipe(response);
}

const host = process.env.HOST || (production ? "0.0.0.0" : "127.0.0.1");
const port = Number(process.env.PORT || 3000);
const server = createServer(async (request, response) => {
  response.setHeader("X-Content-Type-Options", "nosniff");
  try {
    const url = new URL(request.url, "http://" + request.headers.host);
    if (url.pathname.startsWith("/api/")) await handleApi(request, response, url);
    else serveSite(request, response, decodeURIComponent(url.pathname));
  } catch (error) {
    if (![RequestError, URIError].some((type) => error instanceof type)) console.error(error);
    if (!response.headersSent) {
      const status = error.status || (error instanceof URIError ? 400 : 500);
      json(response, status, { error: status === 500 ? "Something went wrong. Please try again." : error.message });
    }
  }
});
server.listen(port, host, () => console.log("Portfolio listening on " + host + ":" + server.address().port));
