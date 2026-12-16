// Keep the existing browser list and optional base URL for local scripts.
import { spawnSync } from "node:child_process";

const [browsers = "chromium,firefox,webkit", baseURL, ...args] = process.argv.slice(2);
const projects = browsers.split(",").map((name) => `--project=${name}`);
if (process.env.E2E_ONLY) args.push("--pass-with-no-tests");
const result = spawnSync("pnpm", ["exec", "playwright", "test", ...projects, ...args], {
  stdio: "inherit",
  env: baseURL ? { ...process.env, E2E_BASE_URL: baseURL } : process.env,
});
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
