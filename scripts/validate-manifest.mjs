#!/usr/bin/env node
/**
 * Validate production.json + referenced assets before rendering.
 * Exits non-zero on any violation so the workflow fails fast.
 */
import fs from "node:fs";

const fail = (msg) => {
  console.error(`manifest INVALID: ${msg}`);
  process.exit(1);
};

const m = JSON.parse(fs.readFileSync("public/production.json", "utf8"));

for (const key of ["production_id", "fps", "width", "height", "duration_s",
  "duration_frames", "narration", "scenes", "assets"]) {
  if (m[key] === undefined || m[key] === null) fail(`missing field ${key}`);
}
if (m.width !== 1920 || m.height !== 1080) fail("not 1080p");
if (m.duration_s < 10 || m.duration_s > 3600) fail("duration out of bounds");
if (!Array.isArray(m.scenes) || !m.scenes.length) fail("no scenes");

const seen = new Set();
let cursor = 0;
for (const sc of m.scenes) {
  for (const key of ["id", "type", "from_frame", "duration_frames", "start_s", "end_s"]) {
    if (sc[key] === undefined) fail(`scene ${sc.id ?? "?"} missing ${key}`);
  }
  if (seen.has(sc.id)) fail(`dup scene id ${sc.id}`);
  seen.add(sc.id);
  if (sc.from_frame < cursor - 2) fail(`scene ${sc.id} overlaps previous`);
  cursor = Math.max(cursor, sc.from_frame + sc.duration_frames);
}

const required = [m.narration.master, ...(m.captions ? [m.captions] : []),
  ...(m.music ? [m.music.bed] : [])];
for (const rel of required) {
  if (!fs.existsSync(`public/assets/${rel}`)) fail(`missing asset ${rel}`);
}
for (const rel of m.assets) {
  if (!fs.existsSync(`public/assets/${rel}`)) fail(`listed asset absent: ${rel}`);
}
for (const sc of m.scenes) {
  for (const ev of sc.sfx ?? []) {
    const p = `public/assets/media/sfx/${ev.id}.wav`;
    if (!fs.existsSync(p)) fail(`scene ${sc.id} sfx missing: ${ev.id}`);
  }
  const shot = sc.params?.shot ?? sc.params?.plans?.map?.((p) => p.shot);
  for (const s of Array.isArray(shot) ? shot : shot ? [shot] : []) {
    if (s && !fs.existsSync(`public/assets/${s}`)) {
      console.warn(`warn: optional shot absent ${s} (scene ${sc.id})`);
    }
  }
}
console.log(`manifest OK: ${m.scenes.length} scenes, ${m.duration_s}s, ${m.assets.length} assets`);
