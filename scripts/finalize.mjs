#!/usr/bin/env node
/**
 * Final encode: loudness-normalize to YouTube ~-14 LUFS, faststart moov,
 * H.264 high profile, AAC 192k. Writes out/final.mp4.
 * Usage: node scripts/finalize.mjs [in=work/render.mp4] [out=out/final.mp4]
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const [input = "work/render.mp4", output = "out/final.mp4"] = process.argv.slice(2);
fs.mkdirSync("out", { recursive: true });

execFileSync("ffprobe", [
  "-v", "error", "-show_entries", "format=duration", "-of", "json", input,
], { stdio: "inherit" });

execFileSync("ffmpeg", [
  "-y", "-i", input,
  "-c:v", "libx264", "-preset", "slow", "-crf", "19",
  "-pix_fmt", "yuv420p", "-profile:v", "high", "-level", "4.2",
  "-af", "loudnorm=I=-14:TP=-1.0:LRA=11,aresample=48000",
  "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
  "-movflags", "+faststart",
  output,
], { stdio: "inherit" });
console.log("final:", output);
