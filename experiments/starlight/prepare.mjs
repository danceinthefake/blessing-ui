// Only called on a disposable archive of the last Starlight site.
import { cpSync, readdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const docs = process.argv[2];
replace(
  "astro.config.mjs",
  'title: "Blessing UI",',
  'title: "Blessing UI",\n      routeMiddleware: "./src/language.js",',
);
writeFileSync(
  join(docs, "src/language.js"),
  `// Keep the existing URL set without generating untranslated fallback pages.
export function onRequest({ url, locals }) {
  if (!url.pathname.startsWith("/id/")) return;
  locals.starlightRoute.lang = "id";
  locals.starlightRoute.entryMeta.lang = "id";
}
`,
);
replace(
  "src/components/ThemeBar.svelte",
  'from "blessing-ui"',
  'from "blessing-ui/runes/useTheme"',
);
directImports("components/Hosts", ["BlessDialogHost", "BlessLoadingBar", "BlessToaster"]);
// Keep original source for code disclosures. Only rewrite the compiled copies.
const demos = join(docs, "src/demos");
cpSync(demos, join(docs, "src/examples"), { recursive: true });
replace("scripts/pages.ts", "../../../demos/${demo}?raw", "../../../examples/${demo}?raw");
const content = join(docs, "src/content/docs");
for (const file of readdirSync(content, { recursive: true }).filter((file) =>
  file.endsWith(".mdx"),
)) {
  const path = join(content, file);
  const source = readFileSync(path, "utf8");
  const updated = source.replace(/demos\/([\w/]+\.svelte\?raw)/g, "examples/$1");
  if (updated !== source) writeFileSync(path, updated);
}
replace(
  "src/pages/og.astro",
  'import { BlessMockup } from "blessing-ui";',
  'import BlessMockup from "blessing-ui/components/BlessMockup";',
);
replace("src/lib/palette.ts", 'from "blessing-ui"', 'from "@blessing-ui/core/utils/contrast"');
const modules = new Map(
  Object.entries({
    labelsId: "blessing-ui/locales/id",
    toRRule: "blessing-ui/components/BlessRecurrencePicker",
    blessIcons: "@blessing-ui/core/helpers/icons",
    contrastRatio: "@blessing-ui/core/utils/contrast",
    addDays: "@blessing-ui/core/utils/date",
    toISO: "@blessing-ui/core/utils/date",
  }),
);
const library = join(docs, "../../packages/svelte/src");
const index = readFileSync(join(library, "index.ts"), "utf8");
for (const [, names, file] of index.matchAll(
  /export\s*\{([^}]+)\} from "\.\/runes\/(\w+)\.svelte"/g,
)) {
  for (const name of names.split(",")) modules.set(name.trim(), "blessing-ui/runes/" + file);
}
for (const file of readdirSync(demos, { recursive: true }).filter((file) =>
  file.endsWith(".svelte"),
)) {
  const path = join(demos, file);
  const source = readFileSync(path, "utf8");
  writeFileSync(path, source.replace(/import\s*\{([^}]+)\} from "blessing-ui";/g, compileImports));
}

// Only opt the two measured demo routes into prerendering.
replace(
  "scripts/pages.ts",
  'client:only="svelte"',
  '${["Button","Markdown"].includes(short) ? "client:load" : \'client:only="svelte"\'}',
);

function directImports(file, names) {
  replace(
    "src/" + file + ".svelte",
    "import { " + names.join(", ") + ' } from "blessing-ui";',
    names
      .map((name) => "import " + name + ' from "blessing-ui/components/' + name + '";')
      .join("\n"),
  );
}
function replace(file, from, to) {
  const path = join(docs, file);
  const source = readFileSync(path, "utf8");
  if (source.split(from).length !== 2) throw new Error("Unexpected source in " + file);
  writeFileSync(path, source.replace(from, to));
}

function compileImports(_, names) {
  const imports = [],
    rest = [];
  for (const name of names
    .split(",")
    .map((n) => n.trim())
    .filter(Boolean)) {
    if (existsSync(join(library, "components", name + ".svelte"))) {
      imports.push("import " + name + ' from "blessing-ui/components/' + name + '";');
    } else if (modules.has(name)) {
      imports.push("import { " + name + ' } from "' + modules.get(name) + '";');
    } else rest.push(name);
  }
  if (rest.length) imports.push("import { " + rest.join(", ") + ' } from "blessing-ui";');
  return imports.join("\n");
}
