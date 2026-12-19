import { cp, mkdir, readFile, writeFile } from "node:fs/promises";

const source = new URL("../fathima-career-canvas.lovable.app/", import.meta.url);
const output = new URL("../dist/", import.meta.url);
const index = await readFile(new URL("index.html", source), "utf8");
const css = /href="\.\/assets\/(styles-[^"]+\.css)"/.exec(index)?.[1];
if (!css) throw new Error("Could not find the portfolio stylesheet.");
await mkdir(new URL("assets/", output), { recursive: true });
for (const file of ["favicon.svg", ...[css, "categories.js", "portfolio.css", "portfolio.js", "portrait.webp"].map((asset) => "assets/" + asset)]) {
  await cp(new URL(file, source), new URL(file, output));
}
await writeFile(new URL("index.html", output), index.replace('<html lang="en">', '<html lang="en" data-public-preview>'));
