import { zipSync } from "fflate";
import type { BlessExpressionScope, BlessPalette, BlessTheme } from "blessing-ui";

export interface Starter {
  id: boolean;
  code: string;
  presentation: BlessExpressionScope;
  palette: BlessPalette;
  mood: Exclude<BlessTheme, "system">;
  calm: boolean;
}

export async function prepareStarter(project: Starter, signal: AbortSignal): Promise<Blob> {
  const lang = project.id ? "id" : "en";
  const response = await fetch(`/reading-list-${lang}.json`, { signal });
  if (!response.ok) throw new Error("Missing starter");
  const templates = await response.json();
  signal.throwIfAborted();

  const files: Record<string, Uint8Array> = {};
  const encoder = new TextEncoder();
  for (const name of [
    "package.json",
    "main.js",
    "vite.config.js",
    "labels.json",
    "App.svelte",
    "Reading.svelte",
    "README.md",
  ]) {
    const source = templates[name];
    if (typeof source !== "string" || !source.trim()) throw new Error("Incomplete starter");
    files["reading-list/" + name] = encoder.encode(source);
  }
  files["reading-list/Excerpt.svelte"] = encoder.encode(project.code);
  files["reading-list/presentation.json"] = encoder.encode(
    JSON.stringify(project.presentation, null, 2) + "\n",
  );
  files["reading-list/index.html"] = encoder.encode(`<!doctype html>
<html lang="${lang}" data-theme="${project.mood}" data-palette="${project.palette}"${project.calm ? ' data-motion="calm"' : ""}>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${project.id ? "Daftar bacaan saya" : "My reading list"}</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/main.js"></script>
  </body>
</html>
`);
  return new Blob([new Uint8Array(zipSync(files, { level: 0 }))], { type: "application/zip" });
}
