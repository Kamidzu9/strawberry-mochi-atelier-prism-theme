import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "catpacks", "Strawberry-Mochi-Atelier", "catpack.json"), "utf8"));

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function daysInMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function prismDate(year, partial) {
  const day = Math.min(partial.day, daysInMonth(year, partial.month));
  return new Date(Date.UTC(year, partial.month - 1, day));
}

function resolve(now) {
  now = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  for (const variant of manifest.variants) {
    let start = prismDate(now.getUTCFullYear(), variant.startTime);
    let end = prismDate(now.getUTCFullYear(), variant.endTime);
    if (start > end) {
      if (end < now) end = prismDate(now.getUTCFullYear() + 1, variant.endTime);
      else start = prismDate(now.getUTCFullYear() - 1, variant.startTime);
    }
    if (start <= now && now <= end) return variant.path;
  }
  return manifest.default;
}

const samples = new Map([
  ["2026-01-15", "mochi_atelier_winter.png"],
  ["2024-02-29", "mochi_atelier_winter.png"],
  ["2026-03-01", "mochi_atelier_spring.png"],
  ["2026-05-31", "mochi_atelier_spring.png"],
  ["2026-06-01", "mochi_atelier_summer.png"],
  ["2026-08-15", "mochi_atelier_summer.png"],
  ["2026-09-01", "mochi_atelier_autumn.png"],
  ["2026-10-19", "mochi_atelier_autumn.png"],
  ["2026-10-20", "mochi_atelier_halloween.png"],
  ["2026-10-31", "mochi_atelier_halloween.png"],
  ["2026-11-03", "mochi_atelier_halloween.png"],
  ["2026-11-04", "mochi_atelier_autumn.png"],
  ["2026-11-30", "mochi_atelier_autumn.png"],
  ["2026-12-01", "mochi_atelier_winter.png"]
]);

for (const [iso, expected] of samples) {
  const actual = resolve(new Date(`${iso}T00:00:00Z`));
  assert(actual === expected, `${iso}: expected ${expected}, got ${actual}`);
}

for (const year of [2024, 2025, 2026]) {
  for (let now = new Date(Date.UTC(year, 0, 1)); now.getUTCFullYear() === year; now.setUTCDate(now.getUTCDate() + 1)) {
    assert(resolve(now) !== manifest.default, `${now.toISOString().slice(0, 10)} unexpectedly uses fallback`);
  }
}

assert(manifest.variants[0].path === "mochi_atelier_halloween.png", "Halloween priority range must remain first");
console.log("✓ all seasonal boundaries, overlaps, cross-year dates, and leap day");
