import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const workspace = createRequire(new URL("../../packages/svelte/package.json", import.meta.url));
const { createServer } = await import(pathToFileURL(workspace.resolve("vite")).href);
const { svelte } = await import(
  pathToFileURL(workspace.resolve("@sveltejs/vite-plugin-svelte")).href
);

export async function start(port = 0, api = "./block-api.ts") {
  const server = await createServer({
    configFile: false,
    root: import.meta.dirname,
    // Other open previews use different dependency aliases and optimizer settings.
    cacheDir:
      api === "./block-api.ts"
        ? "../../node_modules/.vite-blessing-pilot"
        : "../../node_modules/.vite-blessing-inventory",
    resolve: {
      dedupe: ["svelte"],
      alias: [
        {
          find: /^blessing-ui$/,
          replacement: fileURLToPath(new URL(api, import.meta.url)),
        },
      ],
    },
    plugins: [
      svelte(),
      {
        name: "pilot-ssr",
        async transformIndexHtml(html, { server }) {
          const { renderPilot } = await server.ssrLoadModule("/server.ts");
          return html.replace("<!--pilot-->", renderPilot);
        },
      },
    ],
    server: { host: "127.0.0.1", port, strictPort: true, hmr: false },
  });
  return server.listen();
}

if (import.meta.main) (await start(4290)).printUrls();
