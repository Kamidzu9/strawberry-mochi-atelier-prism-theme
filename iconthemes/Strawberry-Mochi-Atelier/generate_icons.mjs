import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const output = fileURLToPath(new URL("./scalable/", import.meta.url));
await mkdir(output, { recursive: true });

const c = {
  ink: "#5B3B50",
  pink: "#E96FA8",
  blush: "#FFD9E8",
  lavender: "#9C7ACA",
  lilac: "#EEE6F8",
  mint: "#63B792",
  mintLight: "#DEF3EA",
  gold: "#C99A3D",
  goldLight: "#FFF0C7",
  cream: "#FFFBFD",
  danger: "#C84F68",
  dangerLight: "#FFE3E9",
  sky: "#68A9C9"
};

const star = (x, y, s = 1, fill = c.gold) =>
  `<path d="M${x} ${y - 4*s} L${x + 1.2*s} ${y - 1.2*s} L${x + 4*s} ${y} L${x + 1.2*s} ${y + 1.2*s} L${x} ${y + 4*s} L${x - 1.2*s} ${y + 1.2*s} L${x - 4*s} ${y} L${x - 1.2*s} ${y - 1.2*s} Z" fill="${fill}" stroke="none"/>`;

const heart = (x = 24, y = 25, s = 1, fill = c.pink) =>
  `<path d="M${x} ${y + 7*s} C${x - 12*s} ${y} ${x - 8*s} ${y - 9*s} ${x} ${y - 3*s} C${x + 8*s} ${y - 9*s} ${x + 12*s} ${y} ${x} ${y + 7*s} Z" fill="${fill}"/>`;

const question = (x = 24, y = 24) =>
  `<path d="M${x - 5} ${y - 5} C${x - 4} ${y - 11} ${x + 6} ${y - 11} ${x + 7} ${y - 5} C${x + 8} ${y} ${x + 1} ${y + 1} ${x} ${y + 5}"/><circle cx="${x}" cy="${y + 10}" r="1.4" fill="${c.ink}" stroke="none"/>`;

const check = (x = 24, y = 24) =>
  `<path d="M${x - 9} ${y} L${x - 3} ${y + 6} L${x + 10} ${y - 8}"/>`;

const plus = (x = 24, y = 24) =>
  `<path d="M${x} ${y - 8} V${y + 8} M${x - 8} ${y} H${x + 8}"/>`;

const doc = (accent = c.pink, detail = "lines") => `
  <path d="M13 6 H29 L37 14 V42 H13 Z" fill="${c.cream}"/>
  <path d="M29 6 V14 H37" fill="${c.blush}"/>
  ${detail === "plus" ? `<circle cx="17" cy="32" r="9" fill="${accent}"/>${plus(17,32)}` : ""}
  ${detail === "lines" ? `<path d="M19 21 H31 M19 27 H31 M19 33 H28" stroke="${accent}"/>` : ""}
  ${detail === "heart" ? heart(24,27,.7,accent) : ""}`;

const folder = (accent = c.gold, overlay = "heart") => `
  <path d="M6 15 H20 L24 19 H42 V39 H6 Z" fill="${c.goldLight}"/>
  <path d="M6 15 H20 L24 19 H42 V23 H6 Z" fill="${accent}"/>
  ${overlay === "heart" ? heart(29,30,.6,c.pink) : overlay === "plus" ? `<circle cx="31" cy="31" r="8" fill="${c.pink}"/>${plus(31,31)}` : ""}`;

const gear = (accent = c.lavender, overlay = "heart") => `
  <circle cx="24" cy="24" r="15" fill="${c.lilac}"/>
  <path d="M24 5 V10 M24 38 V43 M5 24 H10 M38 24 H43 M10.5 10.5 L14 14 M34 34 L37.5 37.5 M37.5 10.5 L34 14 M14 34 L10.5 37.5"/>
  <circle cx="24" cy="24" r="8" fill="${accent}"/>
  ${overlay === "heart" ? heart(24,23,.43,c.cream) : `<circle cx="24" cy="24" r="2.2" fill="${c.cream}" stroke="none"/>`}`;

const globe = (accent = c.mint, overlay = "sparkles") => `
  <circle cx="24" cy="24" r="17" fill="${c.mintLight}"/>
  <path d="M8 24 H40 M24 7 C17 14 17 34 24 41 M24 7 C31 14 31 34 24 41 M11 15 H37 M11 33 H37" stroke="${accent}"/>
  ${overlay === "question" ? `<circle cx="34" cy="34" r="9" fill="${c.blush}"/>${question(34,34)}` : `${star(36,12,.75,c.gold)}${star(10,35,.55,c.pink)}`}`;

const cube = (top = c.mint, left = c.pink, right = c.lavender) => `
  <path d="M24 5 L42 15 L24 25 L6 15 Z" fill="${top}"/>
  <path d="M6 15 L24 25 V44 L6 34 Z" fill="${left}"/>
  <path d="M42 15 L24 25 V44 L42 34 Z" fill="${right}"/>`;

const puzzle = (accent = c.lavender) => `
  <path d="M10 11 H20 C19 5 29 5 28 11 H38 V21 C44 20 44 30 38 29 V39 H28 C29 45 19 45 20 39 H10 V29 C4 30 4 20 10 21 Z" fill="${accent}"/>`;

const status = (accent, symbol) => `
  <circle cx="24" cy="24" r="17" fill="${accent}"/>
  <circle cx="24" cy="24" r="12" fill="${c.cream}" opacity=".94" stroke="none"/>
  ${symbol}`;

const svg = (body, accent = c.pink) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
  <g fill="none" stroke="${c.ink}" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round">
    ${body}
  </g>
  ${star(41,7,.5,accent)}
</svg>
`;

const icons = {
  "1f4e6": doc(c.pink, "lines"),
  "1f5de": `${doc(c.lavender, "lines")}${star(11,9,.75,c.gold)}`,
  "2692": `<path d="M10 27 A15 15 0 1 0 15 13"/><path d="M8 10 L16 12 L13 20" fill="${c.blush}"/>${heart(26,25,.65,c.pink)}`,
  "about": `<circle cx="24" cy="24" r="17" fill="${c.blush}"/><circle cx="24" cy="16" r="2" fill="${c.ink}" stroke="none"/><path d="M24 22 V34"/>${heart(35,36,.45,c.lavender)}`,
  "accounts": `<circle cx="24" cy="16" r="8" fill="${c.blush}"/><path d="M9 41 C10 28 38 28 39 41 Z" fill="${c.lilac}"/>${heart(35,34,.45,c.pink)}`,
  "apis": `<circle cx="13" cy="24" r="6" fill="${c.mintLight}"/><circle cx="35" cy="14" r="6" fill="${c.lilac}"/><circle cx="35" cy="35" r="6" fill="${c.blush}"/><path d="M19 22 L29 16 M19 27 L29 32"/>`,
  "bug": `<ellipse cx="24" cy="27" rx="11" ry="13" fill="${c.blush}"/><path d="M18 13 C18 7 30 7 30 13 M24 14 V40 M13 20 L7 16 M13 28 H6 M14 35 L8 40 M35 20 L41 16 M35 28 H42 M34 35 L40 40"/>${heart(24,28,.4,c.pink)}`,
  "cat": `<path d="M10 19 L12 7 L21 13 C23 12 25 12 27 13 L36 7 L38 19 C43 31 35 41 24 41 C13 41 5 31 10 19 Z" fill="${c.blush}"/><circle cx="18" cy="24" r="2" fill="${c.ink}" stroke="none"/><circle cx="30" cy="24" r="2" fill="${c.ink}" stroke="none"/><path d="M21 30 Q24 33 27 30 M24 28 V31"/>${heart(36,37,.4,c.pink)}`,
  "centralmods": `${puzzle(c.lavender)}${heart(24,24,.45,c.cream)}`,
  "checkupdate": `<path d="M11 32 C4 26 9 17 16 17 C18 7 33 8 34 18 C44 18 45 32 36 34 H12" fill="${c.lilac}"/><path d="M24 19 V35 M18 29 L24 35 L30 29" stroke="${c.mint}"/>`,
  "copy": `<rect x="15" y="8" width="24" height="28" rx="5" fill="${c.lilac}"/><rect x="8" y="15" width="24" height="25" rx="5" fill="${c.cream}"/>${heart(20,27,.55,c.pink)}`,
  "coremods": `${gear(c.lavender,"dot")}${star(24,24,1.2,c.gold)}`,
  "custom-commands": `<rect x="6" y="9" width="36" height="30" rx="7" fill="${c.lilac}"/><path d="M13 19 L18 24 L13 29 M22 30 H33"/>${heart(35,14,.4,c.pink)}`,
  "customcommadns": `<rect x="6" y="9" width="36" height="30" rx="7" fill="${c.lilac}"/><path d="M13 19 L18 24 L13 29 M22 30 H33"/>${heart(35,14,.4,c.pink)}`,
  "discord": `<path d="M11 13 C19 8 29 8 37 13 C41 21 42 30 37 38 L30 34 L27 39 H21 L18 34 L11 38 C6 30 7 21 11 13 Z" fill="${c.lilac}"/><circle cx="18" cy="24" r="3" fill="${c.cream}"/><circle cx="30" cy="24" r="3" fill="${c.cream}"/><path d="M17 31 Q24 35 31 31"/>`,
  "externaltools": `<path d="M30 8 A10 10 0 0 0 19 20 L7 32 A5 5 0 0 0 14 39 L26 27 A10 10 0 0 0 39 16 L32 20 L27 15 Z" fill="${c.lilac}"/>${star(37,36,.9,c.gold)}`,
  "help": `<circle cx="24" cy="24" r="17" fill="${c.blush}"/>${question()}${heart(37,37,.4,c.lavender)}`,
  "instance-settings": `${cube(c.mint,c.blush,c.lilac)}<circle cx="35" cy="34" r="9" fill="${c.cream}"/>${gear(c.lavender,"dot").replaceAll('cx="24"','cx="35"').replaceAll('cy="24"','cy="34"').replaceAll('r="15"','r="0"').replaceAll('r="8"','r="5"')}`,
  "jarmods": `<path d="M16 7 H32 V13 L35 18 V39 H13 V18 L16 13 Z" fill="${c.goldLight}"/><path d="M16 13 H32 M13 20 H35"/>${heart(24,29,.6,c.pink)}`,
  "java": `<path d="M10 20 H34 V31 C34 39 13 39 10 31 Z" fill="${c.blush}"/><path d="M34 23 H39 C44 23 44 31 37 32 H34 M17 13 C12 8 23 8 18 4 M25 14 C20 9 31 9 26 5"/>${heart(22,28,.45,c.cream)}`,
  "language": `${globe(c.lavender,"sparkles")}<path d="M10 36 L8 42 L16 38" fill="${c.blush}"/>`,
  "loadermods": `${puzzle(c.pink)}${star(24,24,1.05,c.cream)}`,
  "log": doc(c.lavender, "lines"),
  "minecraft": `${cube("#8FD36F","#B98A62","#8A6247")}<path d="M6 15 L24 25 L42 15" stroke="${c.cream}" opacity=".8"/>`,
  "multimc": `${cube(c.pink,c.lavender,c.mint)}${star(24,18,.8,c.cream)}`,
  "new": doc(c.pink, "plus"),
  "new_alternative": `<circle cx="24" cy="24" r="16" fill="${c.blush}"/>${plus()}${star(37,11,.8,c.gold)}${star(10,37,.6,c.lavender)}`,
  "news": `${doc(c.pink,"lines")}<path d="M18 18 H31" stroke="${c.gold}"/>`,
  "notes": doc(c.pink, "heart"),
  "patreon": `<circle cx="24" cy="24" r="17" fill="${c.blush}"/><circle cx="27" cy="19" r="8" fill="${c.pink}"/><path d="M14 13 V37"/>${heart(34,35,.4,c.lavender)}`,
  "proxy": `<path d="M24 5 L39 11 V22 C39 32 32 39 24 43 C16 39 9 32 9 22 V11 Z" fill="${c.mintLight}"/><circle cx="24" cy="18" r="4" fill="${c.lavender}"/><circle cx="17" cy="30" r="4" fill="${c.pink}"/><circle cx="31" cy="30" r="4" fill="${c.gold}"/><path d="M22 21 L18 27 M26 21 L30 27 M21 30 H27"/>`,
  "quickmods": `${puzzle(c.lilac)}<path d="M27 9 L17 26 H24 L21 40 L33 21 H26 Z" fill="${c.gold}"/>`,
  "refresh": `<path d="M38 19 A15 15 0 1 0 39 29"/><path d="M34 10 L39 19 L29 19" fill="${c.blush}"/><path d="M14 38 L9 29 L19 29" fill="${c.lilac}"/>${heart(24,24,.45,c.pink)}`,
  "resourcepacks": `<path d="M7 17 H41 V41 H7 Z" fill="${c.mintLight}"/><path d="M5 12 H43 V20 H5 Z" fill="${c.blush}"/><path d="M24 12 V41"/><path d="M24 12 C18 12 14 8 17 6 C20 4 24 8 24 12 C24 8 28 4 31 6 C34 8 30 12 24 12 Z" fill="${c.pink}"/>`,
  "screenshots": `<rect x="6" y="13" width="36" height="27" rx="7" fill="${c.lilac}"/><path d="M14 13 L18 8 H30 L34 13" fill="${c.blush}"/><circle cx="24" cy="27" r="8" fill="${c.cream}"/><circle cx="24" cy="27" r="4" fill="${c.pink}"/>${star(38,11,.55,c.gold)}`,
  "settings": gear(c.lavender,"heart"),
  "shaderpacks": `<circle cx="24" cy="24" r="10" fill="${c.goldLight}"/><path d="M24 4 V10 M24 38 V44 M4 24 H10 M38 24 H44 M10 10 L14 14 M34 34 L38 38 M38 10 L34 14 M14 34 L10 38"/>${star(24,24,1.2,c.gold)}`,
  "status-bad": status(c.dangerLight, `<path d="M18 18 L30 30 M30 18 L18 30" stroke="${c.danger}"/>`),
  "status-good": status(c.mintLight, check()),
  "status-running": status(c.blush, `<path d="M20 16 L33 24 L20 32 Z" fill="${c.pink}"/>`),
  "status-yellow": status(c.goldLight, `<circle cx="24" cy="24" r="8"/><path d="M24 19 V25 L28 28" stroke="${c.gold}"/>`),
  "unknown_server": globe(c.sky,"question"),
  "viewfolder": folder(c.gold,"heart"),
  "worlds": globe(c.mint,"sparkles")
};

const license = `SPDX-FileCopyrightText: 2026 Mykhailo Solovei\n\nSPDX-License-Identifier: MIT\n`;

for (const [name, body] of Object.entries(icons)) {
  await writeFile(`${output}/${name}.svg`, svg(body), "utf8");
  await writeFile(`${output}/${name}.svg.license`, license, "utf8");
}

console.log(`Generated ${Object.keys(icons).length} Strawberry Mochi Atelier icons in ${output}`);
