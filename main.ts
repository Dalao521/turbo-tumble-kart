// Turbo Tumble GP — entry point (Node 22).
// Copies the static game into out/ and, with --serve, hosts it locally.
// The game itself is a single self-contained HTML file: no build step,
// no dependencies, no network requests at runtime.
import { cpSync, mkdirSync, existsSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const gameDir: string = join(root, "game");
const outDir: string = join(root, "out");

if (!existsSync(join(gameDir, "index.html"))) {
  console.error("game/index.html not found — run from the repository root.");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
cpSync(gameDir, outDir, { recursive: true });
console.log(`Turbo Tumble GP copied to ${outDir}`);
console.log("Open out/index.html in desktop Chrome, or re-run with --serve.");

if (process.argv.includes("--serve")) {
  const port: number = Number(process.env.PORT ?? 8080);
  const html: Buffer = readFileSync(join(outDir, "index.html"));
  createServer((_req, res) => {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(html);
  }).listen(port, () => console.log(`Serving at http://localhost:${port}`));
}
