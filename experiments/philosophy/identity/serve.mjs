import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const files = new Map([
  ["/", "index.html"],
  ["/styles.css", "styles.css"],
  ["/lab.js", "lab.js"],
  ["/coast.svg", "coast.svg"],
  ["/logo.svg", "../../../apps/docs/public/logo.svg"],
  [
    "/inter.woff2",
    "../../../apps/docs-kit/vendor/assets/inter-roman-latin.Di8DUHzh.woff2",
  ],
]);
const types = {
  html: "text/html",
  css: "text/css",
  js: "text/javascript",
  svg: "image/svg+xml",
  woff2: "font/woff2",
};
createServer(async (req, res) => {
  const file = files.get(req.url.split("?")[0]);
  if (!file) return res.writeHead(404).end();
  try {
    const body = await readFile(new URL(file, import.meta.url));
    res
      .writeHead(200, { "Content-Type": types[file.split(".").pop()] })
      .end(body);
  } catch {
    res.writeHead(500).end();
  }
}).listen(4287, "127.0.0.1", () => console.log("http://127.0.0.1:4287/"));
