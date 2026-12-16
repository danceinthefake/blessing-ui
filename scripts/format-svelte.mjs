// Check only files touched since the specified commit. Local edits include untracked files.
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const [mode, base = "HEAD"] = process.argv.slice(2);
if (!["--check", "--write"].includes(mode)) throw new Error("Specify --check or --write");
const paths = [
  "packages/svelte/src",
  "apps/docs/demos",
  "apps/docs/blocks",
  "apps/docs/.vitepress/islands",
];
const files = new Set([
  ...gitFiles("diff", "--name-only", "--diff-filter=ACMR", base),
  ...gitFiles("ls-files", "--others", "--exclude-standard"),
]);
if (files.size) {
  const result = spawnSync("prettier", [mode, ...files], { stdio: "inherit" });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} else {
  console.log("No changed Svelte files.");
}

function gitFiles(command, ...args) {
  return execFileSync("git", [command, "-z", ...args, "--", ...paths], { encoding: "utf8" })
    .split("\0")
    .filter((path) => path.endsWith(".svelte") && existsSync(path));
}
