import { spawnSync } from "node:child_process";

const extra = process.argv.slice(2);
const unit = spawnSync("vitest", ["run", ...extra], { stdio: "inherit" });
if (unit.status !== 0) process.exit(unit.status ?? 1);
if (extra.length) process.exit(0);
const ssr = spawnSync("vitest", ["run", "--config", "vitest.ssr.config.ts"], { stdio: "inherit" });
process.exit(ssr.status ?? 1);
