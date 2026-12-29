// Server-renders a Svelte demo to the HTML the docs page shows before the browser mounts it.
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { resolve } from "node:path";

const repo = resolve(import.meta.dirname, "../../..");
const svelteSrc = resolve(repo, "packages/svelte/src");
const provider = resolve(import.meta.dirname, "../src/DocsIsland.svelte");
const cache = new Map();
let server;
let render;

export async function renderIsland(file, props = {}, { hydrate = false } = {}) {
  const key = file + "\0" + JSON.stringify({ props, hydrate });
  if (cache.has(key)) return cache.get(key);
  await start();
  const mod = await server.ssrLoadModule(file);
  // Hydration needs the same provider boundary on the server and in the browser.
  const { body } = hydrate
    ? render((await server.ssrLoadModule(provider)).default, {
        props: { Island: mod.default, props },
      })
    : render(mod.default, { props });
  cache.set(key, body);
  return body;
}

async function start() {
  if (server) return;
  server = await createServer({
    configFile: false,
    cacheDir: resolve(import.meta.dirname, "../.vite-ssr"),
    plugins: [
      svelte({ configFile: false, preprocess: [vitePreprocess()] }),
      {
        name: "cjs-this",
        enforce: "pre",
        transform(code, id) {
          if (!id.includes("striptags")) return null;
          return code.replace("(this)", "(globalThis)");
        },
      },
    ],
    resolve: {
      alias: {
        "blessing-ui/style.css": resolve(svelteSrc, "style.css"),
        "blessing-ui": resolve(svelteSrc, "index.ts"),
      },
      dedupe: ["svelte"],
    },
    optimizeDeps: { noDiscovery: true },
    ssr: { noExternal: true, optimizeDeps: { noDiscovery: true } },
    server: { middlewareMode: true, fs: { allow: [repo] } },
    appType: "custom",
    logLevel: "error",
  });
  ({ render } = await server.ssrLoadModule("svelte/server"));
}

export async function closeIslands() {
  await server?.close();
  server = undefined;
}
