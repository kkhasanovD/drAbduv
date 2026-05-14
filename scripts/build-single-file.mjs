import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const htmlPath = join(dist, "index.html");
const outputPath = join(root, "drabduv-ready.html");

let html = await readFile(htmlPath, "utf8");

const cssMatches = [...html.matchAll(/<link rel="stylesheet" crossorigin href="([^"]+)">/g)];
for (const [, href] of cssMatches) {
  const css = await readFile(join(dist, href.replace(/^\//, "")), "utf8");
  html = html.replace(
    `<link rel="stylesheet" crossorigin href="${href}">`,
    () => `<style>\n${css}\n</style>`,
  );
}

const jsMatches = [...html.matchAll(/<script type="module" crossorigin src="([^"]+)"><\/script>/g)];
for (const [, src] of jsMatches) {
  const js = await readFile(join(dist, src.replace(/^\//, "")), "utf8");
  html = html.replace(
    `<script type="module" crossorigin src="${src}"></script>`,
    () => `<script type="module">\n${js}\n</script>`,
  );
}

await writeFile(outputPath, html, "utf8");

console.log(outputPath);
