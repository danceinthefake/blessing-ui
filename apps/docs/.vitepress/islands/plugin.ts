// Renders a Svelte 5 component inside a VitePress (Vue) page. Import it with the `?island`
// suffix, for example `import ButtonBasic from "../demos/ButtonBasic.svelte?island"`, and use the
// result as a Vue component: `<ButtonBasic />`. The server build renders the component with
// `svelte/server`, and the browser mounts the live example. Vue attributes become Svelte props.
import { relative } from "node:path";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vitepress";

const SUFFIX = "?island";
const PREFIX = "\0svelte-island:";
const runtime = (side: "server" | "client") =>
  JSON.stringify(
    fileURLToPath(
      new URL(side === "server" ? "./server.ts" : "./client.svelte.ts", import.meta.url),
    ),
  );

export function svelteIslands(): Plugin {
  return {
    name: "blessing-svelte-islands",
    enforce: "pre",
    async resolveId(id, importer, options) {
      if (!id.endsWith(SUFFIX)) return null;
      const target = await this.resolve(id.slice(0, -SUFFIX.length), importer, {
        ...options,
        skipSelf: true,
      });
      return target ? PREFIX + target.id : null;
    },
    load(id, options) {
      if (!id.startsWith(PREFIX)) return null;
      const file = id.slice(PREFIX.length);
      const docsRoot = fileURLToPath(new URL("../..", import.meta.url));
      const islandId = relative(docsRoot, file).split("\\").join("/");
      const side = options?.ssr ? "server" : "client";
      return [
        `import Component from ${JSON.stringify(file)};`,
        `import { island } from ${runtime(side)};`,
        `export default island(Component, ${JSON.stringify(islandId)});`,
      ].join("\n");
    },
  };
}
