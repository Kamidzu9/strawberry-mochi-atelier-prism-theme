import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const themeDir = path.join(root, "themes", "Strawberry-Mochi-Atelier");
const iconDir = path.join(root, "iconthemes", "Strawberry-Mochi-Atelier");
const catDir = path.join(root, "catpacks", "Strawberry-Mochi-Atelier");

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function json(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function alphaCapablePng(file) {
  const bytes = fs.readFileSync(file);
  const signature = "89504e470d0a1a0a";
  assert(bytes.subarray(0, 8).toString("hex") === signature, `${file} is not PNG`);
  const colorType = bytes.readUInt8(25);
  return colorType === 4 || colorType === 6 || bytes.includes(Buffer.from("tRNS"));
}

function relativeLuminance(hex) {
  const channels = [1, 3, 5].map((index) => Number.parseInt(hex.slice(index, index + 2), 16) / 255);
  const linear = channels.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrast(foreground, background) {
  const first = relativeLuminance(foreground);
  const second = relativeLuminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

const theme = json(path.join(themeDir, "theme.json"));
assert(theme.name === "Strawberry Mochi Atelier", "Unexpected theme name");
assert(theme.widgets === "Fusion", "Theme must use the Fusion widget style");
assert(fs.existsSync(path.join(themeDir, theme.qssFilePath)), "QSS file is missing");

for (const [name, value] of Object.entries({ ...theme.colors, ...theme.logColors })) {
  if (typeof value === "string") assert(/^#[0-9A-Fa-f]{6}$/.test(value), `Invalid color ${name}: ${value}`);
}

const qss = fs.readFileSync(path.join(themeDir, theme.qssFilePath), "utf8");
const opens = [...qss].filter((char) => char === "{").length;
const closes = [...qss].filter((char) => char === "}").length;
assert(opens === closes && opens > 0, `Unbalanced QSS braces: ${opens}/${closes}`);
assert(!/(\/Users\/|[A-Z]:\\Users\\|file:\/\/)/i.test(qss), "QSS contains a machine-specific path");
assert(qss.includes("QToolButton#qt_toolbar_ext_button"), "Toolbar overflow button must have a dedicated style");
assert(contrast("#FFFFFF", "#BE4E80") >= 4.5, "Primary button contrast is below WCAG AA");
assert(contrast("#5A3B4E", "#F7D8E6") >= 4.5, "Standard button contrast is below WCAG AA");
assert(contrast("#FCEFF6", "#2E2029") >= 4.5, "Console contrast is below WCAG AA");

for (const match of qss.matchAll(/url\(([^)]+)\)/g)) {
  const reference = match[1].trim().replace(/^['"]|['"]$/g, "");
  const target = reference.startsWith("themes/") ? path.join(root, reference) : path.join(themeDir, reference);
  assert(fs.existsSync(target), `Missing QSS resource: ${reference}`);
}

const icons = fs.readdirSync(path.join(iconDir, "scalable")).filter((name) => name.endsWith(".svg"));
assert(icons.length === 43, `Expected 43 scalable icons, found ${icons.length}`);
assert(!icons.includes("customcommadns.svg"), "Legacy misspelled icon must not ship");
assert(fs.readFileSync(path.join(iconDir, "index.theme"), "utf8").includes("Name=Strawberry Mochi Atelier"), "Invalid icon index");

const catpack = json(path.join(catDir, "catpack.json"));
assert(catpack.name === "Strawberry Mochi Atelier", "Unexpected CatPack name");
assert(catpack.variants.length === 0, "Canonical CatPack must not contain seasonal variants");

for (const relative of [catpack.default]) {
  const target = path.join(catDir, relative);
  assert(fs.existsSync(target), `Missing CatPack asset: ${relative}`);
  assert(alphaCapablePng(target), `CatPack asset has no alpha-capable PNG channel: ${relative}`);
}

assert(!fs.existsSync(path.join(catDir, "drafts")), "Draft assets must not ship");
const catPngs = fs.readdirSync(catDir).filter((name) => name.endsWith(".png"));
assert(catPngs.length === 1 && catPngs[0] === catpack.default, `Expected only ${catpack.default}, found ${catPngs.join(", ")}`);
console.log(`✓ theme JSON and ${opens} QSS blocks`);
console.log("✓ primary, standard, and console contrast meet WCAG AA");
console.log(`✓ ${icons.length} scalable icons`);
console.log("✓ one canonical alpha-capable CatPack mascot and no variants");
