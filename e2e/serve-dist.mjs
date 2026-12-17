// Serve the docs build. /components/button maps to components/button.html.
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, resolve, sep } from "node:path";

const { root, port } = readArgs(process.argv.slice(2));
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".woff2": "font/woff2",
  ".json": "application/json",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".ico": "image/x-icon",
};

const server = createServer((req, res) => {
  const file = findFile(req.url ?? "/");
  if (!file) {
    res.writeHead(404);
    res.end("not found");
    return;
  }
  res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
  res.end(readFileSync(file));
});

server.listen(port, "127.0.0.1", () => {
  console.log("docs " + port);
});

function readArgs(args) {
  const positionals = [];
  let flagPort = 0;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--port") {
      flagPort = Number(args[++i]);
      continue;
    }
    positionals.push(args[i]);
  }
  return {
    root: resolve(positionals[0] ?? "apps/docs/dist"),
    port: flagPort || Number(positionals[1] ?? 4173),
  };
}

function findFile(requestUrl) {
  const url = new URL(requestUrl, "http://127.0.0.1");
  const rel = decodeURIComponent(url.pathname).replace(/^\/+/, "");
  const raw = resolve(root, rel);
  if (raw !== root && !raw.startsWith(root + sep)) return "";
  const candidates = [raw];
  if (!extname(raw)) candidates.push(raw + ".html", join(raw, "index.html"));
  for (const item of candidates) {
    if (existsSync(item) && statSync(item).isFile()) return item;
  }
  return "";
}
