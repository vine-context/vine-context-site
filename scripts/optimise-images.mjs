// Turns the artwork masters (PNG, from scripts/generate-images.py) into the
// avif and webp files the site serves.
//
//   node scripts/optimise-images.mjs <masters-dir>
//
// Writes public/art/<name>-<light|dark>-<width>.<avif|webp>. After changing the
// pictures, raise VITE_ART in vite.config.ts so browsers fetch the new ones.
import { mkdirSync, readdirSync } from "node:fs";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const src = process.argv[2];
if (!src) throw new Error("usage: node scripts/optimise-images.mjs <masters-dir>");
const out = new URL("../public/art/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });

// A picture shown small (the hero's browser-app card) is cut to its subject and published at its own widths.
const CUT = { app: { region: { left: 224, top: 200, width: 800, height: 520 }, widths: [800, 400] } };

for (const file of readdirSync(src).filter((f) => /-(light|dark)\.png$/.test(f))) {
  const name = basename(file, extname(file));
  const cut = CUT[name.replace(/-(light|dark)$/, "")];
  for (const width of cut?.widths ?? [1600, 800]) {
    const image = () => (cut ? sharp(join(src, file)).extract(cut.region) : sharp(join(src, file))).resize({ width });
    await image().avif({ quality: 58 }).toFile(join(out, `${name}-${width}.avif`));
    await image().webp({ quality: 80 }).toFile(join(out, `${name}-${width}.webp`));
    console.log(`wrote ${name}-${width}.avif and .webp`);
  }
}
