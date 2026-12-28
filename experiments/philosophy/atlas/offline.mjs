import { mkdir, readFile, writeFile } from "node:fs/promises";
import { shared } from "./serve.mjs";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const local = (file) => new URL(file, import.meta.url);
const read = (file) => readFile(local(file), "utf8");
const uri = (type, buffer) =>
  "data:" + type + ";base64," + buffer.toString("base64");
const imports = {};
for (const file of ["ui", "06", "07", "08", "09", "10", "11", "12", "app"]) {
  const js = (await read(file + ".js")).replaceAll('from "./', 'from "study/');
  imports["study/" + file + ".js"] = uri("text/javascript", Buffer.from(js));
}
let html = (await read("index.html"))
  .replace(
    '<link rel="stylesheet" href="style.css" />',
    "<style>" + (await read("style.css")) + "</style>",
  )
  .replace(
    '<script src="app.js" type="module"></script>',
    `<script type="importmap">${JSON.stringify({ imports })}</script><script type="module">import "study/app.js"</script>`,
  );
for (const [name, path] of Object.entries(shared)) {
  const data = uri(
    name.endsWith("woff2") ? "font/woff2" : "image/svg+xml",
    await readFile(local(path)),
  );
  html = html.replaceAll(name, data);
}
await mkdir(local("dist/"), { recursive: true });
const file = local("dist/field-notes.html");
await writeFile(file, html);
const browser = await chromium.launch();
try {
  const p = await browser.newPage();
  const errors = [];
  p.on("pageerror", (e) => errors.push(e));
  p.on("requestfailed", (r) => errors.push(r.url().slice(0, 80)));
  p.setDefaultTimeout(3000);
  await p.context().setOffline(true);
  await p.goto(file.href);
  for (let i = 6; i <= 12; i++) {
    await p.click('a[href="#' + i + '"]');
    await p.waitForSelector('a[aria-current][href="#' + i + '"]');
    assert(await p.locator("#study").innerText());
  }
  await p.click("#next");
  await p.click("#next");
  assert.equal(await p.innerText("#next"), "Retry reply");
  assert.deepEqual(errors, []);
  console.log("Offline preview passed", file.href);
} finally {
  await browser.close();
}
