// Writes icon-180.png and icon-512.png: Basis the bull's face on green. Run: node tools/icons.mjs
import { deflateSync } from "node:zlib";
import { writeFileSync } from "node:fs";

const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (buf) => { let c = ~0; for (const b of buf) c = crcTable[(c ^ b) & 255] ^ (c >>> 8); return ~c >>> 0; };
const chunk = (type, data) => {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0); out.write(type, 4); data.copy(out, 8);
  out.writeUInt32BE(crc(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
};
const hex = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16));
const C = { bg: hex("#22c55e"), head: hex("#e08a46"), tuft: hex("#b8642c"), horn: hex("#f4e9d8"), snout: hex("#f7b7a3"), nostril: hex("#b56b5c"), eye: hex("#2a1a12"), white: hex("#ffffff"), ring: hex("#ffd43b") };

// Shapes in a 0..120 design space (same as mascot.js), painted back to front.
const ell = (cx, cy, rx, ry) => (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
const rrect = (x0, y0, w, h, r) => (x, y) => {
  const dx = Math.max(x0 + r - x, 0, x - (x0 + w - r)), dy = Math.max(y0 + r - y, 0, y - (y0 + h - r));
  return x >= x0 && x <= x0 + w && y >= y0 && y <= y0 + h && dx * dx + dy * dy <= r * r;
};
const ring = (cx, cy, r, t) => (x, y) => Math.abs(Math.hypot(x - cx, y - cy) - r) <= t;
const horn = (side) => (x, y) => { const u = side < 0 ? x : 120 - x; return u > 8 && u < 34 && y > 10 && y < 40 && y > 40 - (34 - u) * 1.3 && y < 44 - (u - 8) * 0.55; };
const layers = [
  [horn(-1), C.horn], [horn(1), C.horn],
  [rrect(20, 24, 80, 80, 36), C.head], [ell(60, 26, 12, 7), C.tuft],
  [ell(44, 52, 6, 6), C.eye], [ell(76, 52, 6, 6), C.eye], [ell(46, 50, 2, 2), C.white], [ell(78, 50, 2, 2), C.white],
  [ell(60, 82, 26, 18), C.snout], [ell(51, 79, 4, 5), C.nostril], [ell(69, 79, 4, 5), C.nostril],
  [ring(60, 100, 5, 1.6), C.ring],
];

function png(size) {
  const raw = Buffer.alloc(size * (size * 3 + 1));
  const S = 4; // supersampling per axis for smooth edges
  for (let py = 0; py < size; py++) {
    raw[py * (size * 3 + 1)] = 0;
    for (let px = 0; px < size; px++) {
      const acc = [0, 0, 0];
      for (let sy = 0; sy < S; sy++) for (let sx = 0; sx < S; sx++) {
        // 12% padding around the 120-unit face
        const x = ((px + (sx + 0.5) / S) / size) * 150 - 15, y = ((py + (sy + 0.5) / S) / size) * 150 - 12;
        let col = C.bg;
        for (const [hit, c] of layers) if (hit(x, y)) col = c;
        acc[0] += col[0]; acc[1] += col[1]; acc[2] += col[2];
      }
      raw.set(acc.map((v) => Math.round(v / (S * S))), py * (size * 3 + 1) + 1 + px * 3);
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]);
}
for (const s of [180, 512]) writeFileSync(new URL(`../icon-${s}.png`, import.meta.url), png(s));
