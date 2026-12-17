// Copy the kit build to the docs output that CI and Cloudflare already deploy.
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const kit = resolve(import.meta.dirname, "..");
const dest = resolve(kit, "../docs/dist");
rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
cpSync(resolve(kit, "build"), dest, { recursive: true });
console.log("published docs dist");
