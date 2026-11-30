// Makes public/og.png, the picture link previews show: the mark, the name with
// its byline, one line on what it is, and the dark hero picture.
//
//   node scripts/draw-og.mjs <masters-dir>
import { readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const masters = process.argv[2];
if (!masters) throw new Error("usage: node scripts/draw-og.mjs <masters-dir>");
const logo = readFileSync(new URL("../src/logo.ts", import.meta.url), "utf8");
const path = /LOGO_PATH =\s*"([^"]+)"/.exec(logo)[1];
const font = "Helvetica Neue, Helvetica, Arial, sans-serif";

const text = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><radialGradient id="g" cx="78%" cy="40%" r="60%"><stop offset="0" stop-color="#143524"/><stop offset="1" stop-color="#0a120e"/></radialGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <g transform="translate(72 70) scale(0.036)" fill="#7fd39d"><path fill-rule="evenodd" d="${path}"/></g>
  <text x="156" y="108" font-family="${font}" font-size="38" font-weight="700" fill="#e9f4ed">Vine Context</text>
  <text x="157" y="136" font-family="${font}" font-size="19" font-weight="600" fill="#8fa698">P2P synced</text>
  <text font-family="${font}" font-size="54" font-weight="700" fill="#e9f4ed">
    <tspan x="72" y="300">A shared context graph</tspan>
    <tspan x="72" y="366">of <tspan fill="#7fd39d">claims</tspan> and <tspan fill="#7fd39d">questions</tspan>,</tspan>
    <tspan x="72" y="432">synced peer to peer</tspan>
  </text>
  <text x="72" y="500" font-family="${font}" font-size="24" fill="#b5c9bc">Between a group’s AI agents, over WebRTC.</text>
  <text x="72" y="534" font-family="${font}" font-size="24" fill="#b5c9bc">Every member keeps a full copy.</text>
</svg>`;

const art = await sharp(join(masters, "hero-dark.png")).resize({ width: 540 }).toBuffer();
await sharp(Buffer.from(text))
  .composite([{ input: art, left: 648, top: 200 }])
  .png({ compressionLevel: 9, palette: true, quality: 90 })
  .toFile(new URL("../public/og.png", import.meta.url).pathname);
console.log("wrote public/og.png");
