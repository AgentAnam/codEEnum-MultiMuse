#!/usr/bin/env node
// Generate latest.json (updater manifest) for a GitHub Release.
// Usage: node scripts/make-latest-json.mjs <version> <exePath> <apkPath> [outPath]
// Asset URLs point only at AgentAnam/codEEnum-MultiMuse releases, matching
// the in-app download validation. Publish latest.json as a release asset;
// beta (prerelease) builds also find newer betas via the releases list API.
import { createHash } from "node:crypto";
import { readFileSync, statSync, writeFileSync } from "node:fs";
import { basename } from "node:path";

const [version, exePath, apkPath, outPath = "latest.json"] = process.argv.slice(2);
if (!version || !exePath || !apkPath) {
  console.error("Usage: make-latest-json.mjs <version> <exePath> <apkPath> [outPath]");
  process.exit(1);
}
const clean = version.replace(/^v/i, "");
const tag = `v${clean}`;
const base = `https://github.com/AgentAnam/codEEnum-MultiMuse/releases/download/${tag}`;

function asset(path) {
  const data = readFileSync(path);
  return {
    url: `${base}/${basename(path)}`,
    sha256: createHash("sha256").update(data).digest("hex"),
    filename: basename(path),
    size: statSync(path).size,
  };
}

const manifest = {
  version: clean,
  notes: `codEEnum Multi Muse ${clean}. See the GitHub Release notes for changes and SHA-256 hashes.`,
  pub_date: new Date().toISOString(),
  release_page_url: `https://github.com/AgentAnam/codEEnum-MultiMuse/releases/tag/${tag}`,
  platforms: {
    windows: asset(exePath),
    android: asset(apkPath),
  },
};
writeFileSync(outPath, JSON.stringify(manifest, null, 2) + "\n");
console.log(`Wrote ${outPath} for ${tag}`);
