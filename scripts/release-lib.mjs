// Pure release helpers used by scripts/release.mjs and verified by packages/svelte/src/release.test.ts.

// Semver 2.0.0 without build metadata: X.Y.Z, or X.Y.Z-<identifiers> for a prerelease.
const SEMVER =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*))*))?$/;

function parse(version) {
  if (typeof version !== "string") throw new Error(`Invalid version: ${String(version)}`);
  const m = version.trim().match(SEMVER);
  if (!m) throw new Error(`Invalid semver version: "${version}"`);
  return { core: [Number(m[1]), Number(m[2]), Number(m[3])], pre: m[4] ? m[4].split(".") : [] };
}

export function parseVersion(version) {
  return parse(version).core;
}

export function isPrerelease(version) {
  return parse(version).pre.length > 0;
}

// Precedence rules of semver 2.0.0, section 11.
export function compareVersions(a, b) {
  const va = parse(a);
  const vb = parse(b);
  for (let i = 0; i < 3; i++) {
    if (va.core[i] !== vb.core[i]) return va.core[i] - vb.core[i];
  }
  if (!va.pre.length || !vb.pre.length) return vb.pre.length - va.pre.length;
  for (let i = 0; i < Math.max(va.pre.length, vb.pre.length); i++) {
    const x = va.pre[i];
    const y = vb.pre[i];
    if (x === undefined) return -1;
    if (y === undefined) return 1;
    if (x === y) continue;
    const nx = /^\d+$/.test(x);
    const ny = /^\d+$/.test(y);
    if (nx && ny) return Number(x) - Number(y);
    if (nx !== ny) return nx ? -1 : 1;
    return x < y ? -1 : 1;
  }
  return 0;
}

// From a prerelease, patch, minor, and major give the release that the prerelease leads to,
// as `npm version` does: 1.0.0-alpha.0 + major = 1.0.0. "prerelease" adds one to the last number.
export function bumpVersion(current, target) {
  const { core, pre } = parse(current);
  const [maj, min, pat] = core;
  if (target === "patch") return pre.length ? `${maj}.${min}.${pat}` : `${maj}.${min}.${pat + 1}`;
  if (target === "minor") {
    return pre.length && pat === 0 ? `${maj}.${min}.0` : `${maj}.${min + 1}.0`;
  }
  if (target === "major") {
    return pre.length && min === 0 && pat === 0 ? `${maj}.0.0` : `${maj + 1}.0.0`;
  }
  if (target === "prerelease") {
    if (!pre.length) {
      throw new Error(
        `${current} is not a prerelease. Give the version, for example ${maj}.${min}.${pat + 1}-alpha.0`,
      );
    }
    const last = pre.at(-1);
    const next = /^\d+$/.test(last)
      ? [...pre.slice(0, -1), String(Number(last) + 1)]
      : [...pre, "0"];
    return `${maj}.${min}.${pat}-${next.join(".")}`;
  }
  parse(target);
  if (compareVersions(target, current) <= 0) {
    throw new Error(`Target version ${target} must be greater than current version ${current}`);
  }
  return target;
}

export function inferBump(unreleasedBody) {
  let section = "";
  for (const raw of unreleasedBody.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const h = line.match(/^###\s+(.+)$/);
    if (h) {
      section = h[1].trim().toLowerCase();
      continue;
    }
    if (section === "added" || section === "changed") return "minor";
  }
  return "patch";
}

// Mirrors the awk check in .github/workflows/release.yml:
// awk -v v="$v" '/^## /{p = index($0, "## " v " ") == 1; next} p' CHANGELOG.md
export function extractReleaseNotes(changelog, version) {
  const lines = changelog.split(/\r?\n/);
  const out = [];
  let active = false;
  for (const line of lines) {
    if (line.startsWith("## ")) {
      active = line === `## ${version}` || line.startsWith(`## ${version} `);
      continue;
    }
    if (active) out.push(line);
  }
  return out.join("\n").trim();
}

function hasReleaseEntries(body) {
  return body
    .split(/\r?\n/)
    .map((l) => l.trim())
    .some((l) => l.length > 0 && !l.startsWith("### "));
}

export function promoteChangelog(changelog, version, date) {
  parseVersion(version);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`Invalid release date "${date}" (expected YYYY-MM-DD)`);
  }
  if (extractReleaseNotes(changelog, version).length > 0) {
    throw new Error(`CHANGELOG.md already contains a section for ${version}`);
  }

  const lines = changelog.split(/\r?\n/);
  const unreleasedIdx = lines.findIndex((l) => /^## Unreleased\s*$/.test(l));
  if (unreleasedIdx === -1) {
    throw new Error('CHANGELOG.md is missing an "## Unreleased" section');
  }

  let nextHeadingIdx = lines.length;
  for (let i = unreleasedIdx + 1; i < lines.length; i++) {
    if (lines[i].startsWith("## ")) {
      nextHeadingIdx = i;
      break;
    }
  }

  const bodyLines = lines.slice(unreleasedIdx + 1, nextHeadingIdx);
  const body = bodyLines.join("\n").trim();
  if (!hasReleaseEntries(body)) {
    throw new Error('"## Unreleased" in CHANGELOG.md has no entries to release');
  }

  const before = lines.slice(0, unreleasedIdx);
  const after = lines.slice(nextHeadingIdx);
  const promoted = [
    ...before,
    "## Unreleased",
    "",
    `## ${version} — ${date}`,
    "",
    body,
    ...(after.length ? ["", ...after] : [""]),
  ];
  const nextChangelog = promoted.join("\n").replace(/\n*$/, "\n");
  const notes = extractReleaseNotes(nextChangelog, version);
  if (!notes) {
    throw new Error(`Failed to verify extracted release notes for ${version}`);
  }
  return { changelog: nextChangelog, notes };
}

export function updatePackageVersion(pkgText, nextVersion) {
  parseVersion(nextVersion);
  const parsed = JSON.parse(pkgText);
  if (typeof parsed.version !== "string") {
    throw new Error('package.json is missing a string "version" field');
  }
  const updated = pkgText.replace(/("version"\s*:\s*")([^"]+)(")/, `$1${nextVersion}$3`);
  if (JSON.parse(updated).version !== nextVersion) {
    throw new Error(`Failed to update version in package.json to ${nextVersion}`);
  }
  return updated;
}
