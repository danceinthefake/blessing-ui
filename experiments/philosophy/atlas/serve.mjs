import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
export const shared = {
  "logo.svg": "../../../apps/docs/public/logo.svg",
  "coast.svg": "../identity/coast.svg",
  "sky.svg": "../components/sky.svg",
  "train.svg": "../preview/train.svg",
  "inter.woff2":
    "../../../apps/docs-kit/vendor/assets/inter-roman-latin.Di8DUHzh.woff2",
};
const types = {
  html: "text/html",
  js: "text/javascript",
  css: "text/css",
  svg: "image/svg+xml",
  woff2: "font/woff2",
};
export function start(port = 0) {
  return createServer(async (req, res) => {
    const name = req.url.split("?")[0].slice(1) || "index.html";
    const file = Object.hasOwn(shared, name)
      ? shared[name]
      : /^[a-z0-9-]+\.(css|html|js)$/.test(name)
        ? name
        : null;
    if (!file) return res.writeHead(404).end();
    try {
      const content = await readFile(new URL(file, import.meta.url));
      res
        .writeHead(200, {
          "Content-Type": types[name.split(".").pop()],
          "Cache-Control": "no-store",
        })
        .end(content);
    } catch {
      res.writeHead(404).end();
    }
  }).listen(port, "127.0.0.1");
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  start(4288).on("listening", () => console.log("http://127.0.0.1:4288/"));
