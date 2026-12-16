import http from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const root = join(import.meta.dirname, "build");
const port = 4299;
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".wasm": "application/wasm",
  ".xml": "application/xml",
};

http
  .createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if (path.includes("..")) {
      res.writeHead(400);
      res.end();
      return;
    }
    const base = join(root, path);
    const candidates = path.endsWith("/")
      ? [join(base, "index.html")]
      : [base, base + ".html", join(base, "index.html")];
    const file = candidates.find((item) => existsSync(item) && statSync(item).isFile());
    if (!file) {
      res.writeHead(404);
      res.end("not found");
      return;
    }
    res.writeHead(200, {
      "content-type": types[extname(file)] || "application/octet-stream",
      "cache-control": "no-store",
    });
    createReadStream(file).pipe(res);
  })
  .listen(port, "localhost", () => console.log("http://localhost:" + port));
