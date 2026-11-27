#!/usr/bin/env node
/**
 * Upload deliverables back to the job's release on the private assets repo.
 * Usage: node scripts/upload.mjs <job_id> <assets_repo>
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const [jobId, assetsRepo] = process.argv.slice(2);
const files = ["out/final.mp4", "out/thumb.jpg", "out/report.json"]
  .filter((f) => fs.existsSync(f));
if (!files.length) {
  console.error("nothing to upload");
  process.exit(1);
}
execFileSync(
  "gh",
  ["release", "upload", jobId, ...files, "-R", assetsRepo, "--clobber"],
  { stdio: "inherit", env: process.env },
);
console.log("uploaded:", files.join(", "));
