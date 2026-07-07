import { access, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(rootDir, "../public/assets");
const force = process.argv.includes("--force");

await mkdir(assetsDir, { recursive: true });

const ink = "#1A1712";
const paper = "#F4EFE6";
const paperWarm = "#E9DDCC";
const paperAged = "#D8CBB8";
const olive = "#5F6642";
const oliveDark = "#3F472C";
const clay = "#B76E4C";
const rust = "#8F4F32";
const ochre = "#C6A15B";
const deepBrown = "#211A14";

const webpAssets = [
  ["hero-table.webp", "table"],
  ["hero-street.webp", "street"],
  ["hero-notes.webp", "notes"],
  ["hero-hands.webp", "hands"],
  ["case-restaurant-01.webp", "restaurant"],
  ["case-restaurant-02.webp", "prep"],
  ["case-restaurant-03.webp", "menu"],
  ["case-route-01.webp", "street"],
  ["case-route-02.webp", "market"],
  ["case-route-03.webp", "wall"],
  ["case-maker-01.webp", "maker"],
  ["case-maker-02.webp", "wrap"],
  ["case-maker-03.webp", "materials"],
  ["note-menu.webp", "menu"],
  ["note-market.webp", "market"],
  ["note-table.webp", "notes"],
  ["note-corner.webp", "wall"],
  ["note-coffee.webp", "coffee"],
  ["note-hands.webp", "hands"],
];

function svg(width, height, kind) {
  const seed = [...kind].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const palette = {
    table: [oliveDark, clay, paper],
    street: ["#8C8478", deepBrown, paperWarm],
    notes: [paperWarm, paperAged, ink],
    hands: ["#B89772", deepBrown, paper],
    restaurant: [deepBrown, clay, ochre],
    prep: [oliveDark, paperAged, "#7A6748"],
    menu: [paper, rust, deepBrown],
    market: [olive, clay, paperWarm],
    wall: ["#8C8478", ochre, deepBrown],
    maker: ["#5C554D", paperWarm, clay],
    wrap: ["#BFAF95", rust, deepBrown],
    materials: [paperAged, rust, deepBrown],
    coffee: ["#2E2117", clay, paperWarm],
  }[kind] || [paper, clay, ink];

  const shapes = Array.from({ length: 12 }, (_, index) => {
    const x = (seed * (index + 7) * 37) % width;
    const y = (seed * (index + 5) * 29) % height;
    const w = 90 + ((seed + index * 41) % 240);
    const h = 60 + ((seed + index * 23) % 180);
    const rx = 8 + ((seed + index) % 20);
    const color = palette[index % palette.length];
    const opacity = (0.16 + ((seed + index * 11) % 32) / 100).toFixed(2);
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${color}" opacity="${opacity}" transform="rotate(${(index % 5) - 2} ${x + w / 2} ${y + h / 2})"/>`;
  }).join("");

  const marks = kind === "coffee"
    ? `<circle cx="${width * 0.58}" cy="${height * 0.48}" r="${Math.min(width, height) * 0.16}" fill="#2B170E" opacity=".72"/><circle cx="${width * 0.58}" cy="${height * 0.48}" r="${Math.min(width, height) * 0.21}" fill="none" stroke="${paper}" stroke-opacity=".28" stroke-width="10"/>`
    : `<path d="M${width * 0.12} ${height * 0.74} C ${width * 0.3} ${height * 0.45}, ${width * 0.48} ${height * 0.8}, ${width * 0.66} ${height * 0.5} S ${width * 0.86} ${height * 0.28}, ${width * 0.94} ${height * 0.36}" fill="none" stroke="${clay}" stroke-opacity=".2" stroke-width="3"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="18"/></filter>
      <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="${palette[2]}"/>
        <stop offset=".55" stop-color="${palette[0]}"/>
        <stop offset="1" stop-color="${deepBrown}"/>
      </linearGradient>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#bg)"/>
    <ellipse cx="${width * 0.78}" cy="${height * 0.2}" rx="${width * 0.3}" ry="${height * 0.18}" fill="${paper}" opacity=".16" filter="url(#blur)"/>
    ${shapes}
    ${marks}
    <rect width="${width}" height="${height}" fill="${deepBrown}" opacity=".08"/>
  </svg>`;
}

async function writeFallbackWebp(name, kind) {
  const out = path.join(assetsDir, name);
  if (!force && (await exists(out))) {
    console.log(`Skipped existing ${name}`);
    return;
  }

  const [width, height] = name.startsWith("note-") ? [760, 560] : name.startsWith("hero-") ? [900, 680] : [940, 720];
  await sharp(Buffer.from(svg(width, height, kind)))
    .webp({ quality: 82, effort: 5 })
    .toFile(out);
  console.log(`Wrote fallback ${name}`);
}

async function writePaperGrain() {
  const out = path.join(assetsDir, "paper-grain.png");
  if (!force && (await exists(out))) {
    console.log("Skipped existing paper-grain.png");
    return;
  }

  const width = 120;
  const height = 120;
  const channels = 4;
  const data = Buffer.alloc(width * height * channels);
  let seed = 17;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0xffffffff;
  };

  for (let i = 0; i < width * height; i += 1) {
    const v = Math.round(188 + rand() * 46);
    const alpha = Math.round(10 + rand() * 22);
    data[i * channels] = v;
    data[i * channels + 1] = Math.max(0, v - 4);
    data[i * channels + 2] = Math.max(0, v - 11);
    data[i * channels + 3] = alpha;
  }

  await sharp(data, { raw: { width, height, channels } })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(out);
  console.log("Wrote paper-grain.png");
}

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

await Promise.all(webpAssets.map(([name, kind]) => writeFallbackWebp(name, kind)));
await writePaperGrain();

await writeFile(
  path.join(assetsDir, "README.md"),
  [
    "FIELD NOTES STUDIO visual assets are original.",
    "",
    "The primary WebP images were generated with the built-in Codex image_gen tool as real-life editorial contact sheets, then cropped and optimized with sharp.",
    "They show restaurants, local streets, markets, maker hands, paper notes, coffee, and tactile materials.",
    "",
    "No source-site images, logos, client materials, phone mockups, futuristic UI, technology dashboards, or copied brand assets are used.",
    "",
    "scripts/generate-assets.mjs only creates warm editorial fallback placeholders for missing files, or overwrites them with --force.",
    "",
  ].join("\n"),
);

console.log(`Assets ready in ${assetsDir}`);
