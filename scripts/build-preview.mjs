import { createHash } from "node:crypto";
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";

const source = new URL("../fathima-career-canvas.lovable.app/", import.meta.url);
const output = new URL("../dist/", import.meta.url);
const index = await readFile(new URL("index.html", source), "utf8");
const styles = [...index.matchAll(/^\s*<link rel="stylesheet" href="\.\/(assets\/[^"]+\.css)"[^>]*>/gm)];
if (styles.length !== 2) throw new Error("Could not find the portfolio stylesheets.");
const css = (await Promise.all(styles.map(([, file]) => readFile(new URL(file, source), "utf8")))).join("\n");
const filename = "site-" + createHash("sha256").update(css).digest("hex").slice(0, 12) + ".css";

await mkdir(new URL("assets/", output), { recursive: true });
const assets = ["categories.js", "portfolio.js", "portrait-420.webp", "portrait-800.webp", "portrait-fallback.jpg"];
for (const file of ["favicon.svg", ...assets.map((asset) => "assets/" + asset)]) {
  await cp(new URL(file, source), new URL(file, output));
}
await cp(new URL("assets/fonts/", source), new URL("assets/fonts/", output), { recursive: true });
await writeFile(new URL("assets/" + filename, output), css);
await writeFile(new URL("index.html", output), index
  .replace('<html lang="en">', '<html lang="en" data-public-preview>')
  .replace(styles[0][0], '\n    <link rel="stylesheet" href="./assets/' + filename + '" />')
  .replace(styles[1][0], ""));
