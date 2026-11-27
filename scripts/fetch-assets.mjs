#!/usr/bin/env node
/**
 * Fetch a production package from the private assets repo release
 * and stage it into public/ for Remotion.
 *
 * Usage: node scripts/fetch-assets.mjs <job_id> <assets_repo>
 * Requires env GH_TOKEN (PAT with repo scope on the private assets repo).
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [jobId, assetsRepo] = process.argv.slice(2);
if (!jobId || !assetsRepo) {
  console.error("usage: fetch-assets.mjs <job_id> <assets_repo>");
  process.exit(1);
}

const work = path.resolve("work");
fs.rmSync(work, { recursive: true, force: true });
fs.mkdirSync(path.join(work, "dl"), { recursive: true });

execFileSync(
  "gh",
  ["release", "download", jobId, "-R", assetsRepo, "-p", "pkg-*.tar",
   "--clobber", "-D", path.join(work, "dl")],
  { stdio: "inherit" },
);

const tar = fs.readdirSync(path.join(work, "dl")).find((f) => f.endsWith(".tar"));
if (!tar) throw new Error("package tar not found in release");

execFileSync("tar", ["-xf", path.join(work, "dl", tar), "-C", work], {
  stdio: "inherit",
});

// stage into public/ (dir may not exist on a fresh checkout — it's gitignored)
fs.mkdirSync("public", { recursive: true });
fs.copyFileSync(path.join(work, "production.json"), "public/production.json");
const srcAssets = path.join(work, "assets");
const dstAssets = path.resolve("public/assets");
fs.rmSync(dstAssets, { recursive: true, force: true });
fs.cpSync(srcAssets, dstAssets, { recursive: true });

const manifest = JSON.parse(fs.readFileSync("public/production.json", "utf8"));
console.log(
  `staged production '${manifest.production_id}': ` +
    `${manifest.scenes.length} scenes, ${manifest.duration_s}s, ` +
    `${manifest.assets.length} assets`,
);
