import { execFile } from "node:child_process";
import { cp, mkdtemp, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { snippet } from "./snippet.ts";
import { moods } from "./moods.ts";
import { examples } from "./passages.ts";

const run = promisify(execFile);
const pkg = fileURLToPath(new URL("../../packages/svelte/", import.meta.url));

// The local preview accepts choices only. All files and code come from the workspace.
export function starterDownload() {
  return {
    name: "reading-list-starter",
    configureServer(server) {
      server.middlewares.use("/reading-list.tar.gz", async (req, res) => {
        const settings = parseSettings(new URL(req.url, "http://localhost").searchParams);
        if (req.method !== "GET" || !settings) {
          res.writeHead(400).end("Invalid playground settings.");
          return;
        }
        try {
          const archive = await pack(settings);
          res
            .writeHead(200, {
              "Content-Type": "application/gzip",
              "Cache-Control": "no-store",
              "Content-Disposition": 'attachment; filename="reading-list.tar.gz"',
            })
            .end(archive);
        } catch (error) {
          server.config.logger.error(error.message);
          res
            .writeHead(500)
            .end("Could not pack the preview. Rebuild the Svelte package and retry.");
        }
      });
    },
  };
}
function parseSettings(params) {
  const {
    topic,
    expression,
    mood = "light",
    palette,
    height,
    reader,
    motion,
    open,
  } = Object.fromEntries(params);
  if (!Object.hasOwn(moods, mood)) return;
  if (!examples.some((_, i) => String(i) === topic)) return;
  if (!["continuity", "composition", "dialogue", "narration"].includes(expression)) return;
  if (!["Megumi", "Utaha", "Izumi", "Michiru", "Eriri", "Tomoya"].includes(palette)) return;
  if (!["7rem", "9rem", "11rem"].includes(height)) return;
  if (![reader, motion, open].every((v) => v === "true" || v === "false")) return;
  return {
    topic: Number(topic),
    mood,
    expression,
    palette,
    height,
    reader: reader === "true",
    motion: motion === "true",
    open: open === "true",
  };
}

async function pack(settings) {
  const temp = await mkdtemp(join(tmpdir(), "blessing-starter-"));
  const root = join(temp, "reading-list");
  try {
    const html = await readFile(new URL("./starter/index.html", import.meta.url), "utf8");
    const manifest = await readFile(join(pkg, "dist/index.js"), "utf8");
    if (!manifest.includes("provideExpression")) throw new Error("Missing Expression build");
    await run("pnpm", ["pack", "--pack-destination", temp], {
      cwd: pkg,
      maxBuffer: 4 * 1024 * 1024,
    });
    const archive = (await readdir(temp)).find((name) => name.endsWith(".tgz"));
    await Promise.all(
      ["App.svelte", "main.js", "vite.config.js", "README.md", "package.json"].map((name) =>
        cp(
          new URL(
            "./starter/" + (name === "vite.config.js" ? "vite.template.js" : name),
            import.meta.url,
          ),
          join(root, name),
        ),
      ),
    );
    await rename(join(temp, archive), join(root, "blessing-ui-preview.tgz"));
    await writeFile(
      join(root, "index.html"),
      html
        .replace('data-theme="light"', 'data-theme="' + settings.mood + '"')
        .replace('data-palette="megumi"', 'data-palette="' + settings.palette.toLowerCase() + '"'),
    );
    await writeFile(join(root, "Excerpt.svelte"), snippet(settings));
    const { stdout } = await run("tar", ["-czf", "-", "reading-list"], {
      cwd: temp,
      encoding: "buffer",
      maxBuffer: 16 * 1024 * 1024,
    });
    return stdout;
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}
