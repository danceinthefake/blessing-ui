#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."
pilot=$(mktemp -d)
echo "Starlight build directory $pilot"
git archive 53aa7fac apps/docs packages/core packages/svelte package.json pnpm-lock.yaml pnpm-workspace.yaml | tar -x -C "$pilot"
node experiments/starlight/prepare.mjs "$pilot/apps/docs"
cd "$pilot"
export ASTRO_TELEMETRY_DISABLED=1
pnpm install --frozen-lockfile
pnpm --filter blessing-ui build:fast
pnpm --filter docs meta
pnpm --filter docs blocks
pnpm --filter docs build
pnpm --filter docs exec astro preview --port 4298
