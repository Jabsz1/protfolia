import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { categories } from "../fathima-career-canvas.lovable.app/assets/categories.js";

test("portfolio uploads are private to administer, public to view, and persist across restarts", async (t) => {
  const dataDir = await mkdtemp(join(tmpdir(), "portfolio-test-"));
  let server;
  let base;
  let session;
  async function start() {
    server = spawn(process.execPath, ["server.mjs"], {
      env: { ...process.env, NODE_ENV: "test", ADMIN_PASSWORD: "1234", PORTFOLIO_DATA_DIR: dataDir, PORT: "0" },
      stdio: ["ignore", "pipe", "inherit"],
    });
    const timeout = AbortSignal.timeout(5000);
    const [line] = await once(server.stdout, "data", { signal: timeout });
    const port = /listening on 127\.0\.0\.1:(\d+)/.exec(line.toString())?.[1];
    assert.ok(port && port !== "0");
    base = "http://127.0.0.1:" + port;
  }
  async function stop() {
    if (!server || server.exitCode !== null || server.signalCode !== null) return;
    const exited = once(server, "exit");
    server.kill();
    await exited;
  }
  t.after(async () => {
    await stop();
    await rm(dataDir, { recursive: true, force: true });
  });
  const send = (path, options) => fetch(base + path, options);
  const login = (password) => send("/api/login", { method: "POST", body: new URLSearchParams({ password }) });
  async function signIn() {
    const response = await login("1234");
    assert.equal(response.status, 200);
    const header = response.headers.get("set-cookie");
    assert.match(header, /HttpOnly; SameSite=Strict/);
    session = header.split(";")[0];
  }
  const write = (path, method, body) => send(path, { method, body, headers: { Cookie: session } });

  await start();
  const home = await (await send("/")).text();
  for (const category of Object.keys(categories)) assert.ok(home.includes('href="#works-' + category + '"'));
  assert.equal((await send("/api/works", { method: "POST" })).status, 401);
  assert.equal((await login("wrong")).status, 401);
  assert.equal((await send("/api/login", { method: "POST", headers: { Origin: "https://example.com" } })).status, 403);
  await signIn();

  const work = new FormData();
  work.set("category", "microsoft-word");
  work.set("title", "Formatting sample");
  work.set("description", "Example public document");
  work.set("file", new Blob(["Example document"]), "sample.txt");
  const published = await write("/api/works", "POST", work);
  assert.equal(published.status, 201, await published.clone().text());
  const { id } = await published.json();
  const fileURL = "/api/works/" + id + "/file";
  const file = await send(fileURL);
  assert.match(file.headers.get("content-disposition"), /^attachment/);
  assert.equal(await file.text(), "Example document");
  assert.equal((await (await send("/api/works?category=microsoft-word")).json())[0].title, "Formatting sample");

  const edit = new FormData();
  edit.set("title", "Edited document");
  edit.set("category", "software-engineering");
  assert.equal((await write("/api/works/" + id, "PUT", edit)).status, 200);
  assert.deepEqual(await (await send("/api/works?category=microsoft-word")).json(), []);
  assert.equal(await (await send(fileURL)).text(), "Example document");

  await stop();
  await start();
  assert.equal((await (await send("/api/works?category=software-engineering")).json())[0].title, "Edited document");
  assert.equal((await write("/api/works/" + id, "DELETE")).status, 401);
  await signIn();
  assert.equal((await write("/api/works/" + id, "DELETE")).status, 200);
  assert.equal((await send(fileURL)).status, 404);
  assert.equal((await write("/api/logout", "POST")).status, 200);
  assert.equal((await write("/api/works", "POST", work)).status, 401);
});
