import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { inflateSync } from "node:zlib";
import { describe, expect, it } from "vitest";

/**
 * Row 26, judge FAIL round 3, fix 2 (docs/02-strategy/judge-verdicts.md#row-26): favicon, .ico and app icons on a
 * transparent background, a 512 px app icon that the page actually links. These tests decode the real files
 * (no image library) so «transparent» is a fact about the bytes, not about how a viewer paints them.
 */

const root = (p: string) => resolve(process.cwd(), p);

type Png = { width: number; height: number; colorType: number; rgba: Uint8Array };

/** Minimal PNG decoder: 8-bit RGBA only (colour type 6), which is what an icon with real alpha must be. */
const decodePng = (buf: Buffer): Png => {
  expect(buf.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  let off = 8;
  let width = 0, height = 0, depth = 0, colorType = 0;
  const idat: Buffer[] = [];
  while (off < buf.length) {
    const len = buf.readUInt32BE(off);
    const type = buf.toString("ascii", off + 4, off + 8);
    const data = buf.subarray(off + 8, off + 8 + len);
    if (type === "IHDR") {
      width = data.readUInt32BE(0); height = data.readUInt32BE(4); depth = data[8]; colorType = data[9];
    } else if (type === "IDAT") idat.push(data);
    else if (type === "IEND") break;
    off += 12 + len;
  }
  expect(depth, "bit depth").toBe(8);
  expect(colorType, "colour type 6 = RGBA").toBe(6);
  const raw = inflateSync(Buffer.concat(idat));
  const bpp = 4, stride = width * bpp;
  const out = new Uint8Array(height * stride);
  for (let y = 0; y < height; y++) {
    const f = raw[y * (stride + 1)];
    for (let x = 0; x < stride; x++) {
      const v = raw[y * (stride + 1) + 1 + x];
      const a = x >= bpp ? out[y * stride + x - bpp] : 0;
      const b = y > 0 ? out[(y - 1) * stride + x] : 0;
      const c = x >= bpp && y > 0 ? out[(y - 1) * stride + x - bpp] : 0;
      let p = 0;
      if (f === 1) p = a;
      else if (f === 2) p = b;
      else if (f === 3) p = (a + b) >> 1;
      else if (f === 4) {
        const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c);
        p = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      out[y * stride + x] = (v + p) & 0xff;
    }
  }
  return { width, height, colorType, rgba: out };
};

const alphaAt = (img: Png, x: number, y: number) => img.rgba[(y * img.width + x) * 4 + 3];
const transparentShare = (img: Png) => {
  let n = 0;
  for (let i = 3; i < img.rgba.length; i += 4) if (img.rgba[i] === 0) n++;
  return n / (img.width * img.height);
};
const expectTransparentIcon = (img: Png, size: number, name: string) => {
  expect([img.width, img.height], name).toEqual([size, size]);
  const e = size - 1;
  expect([alphaAt(img, 0, 0), alphaAt(img, e, 0), alphaAt(img, 0, e), alphaAt(img, e, e)], `${name} corners`).toEqual([0, 0, 0, 0]);
  expect(transparentShare(img), `${name} share of fully transparent pixels`).toBeGreaterThan(0.4);
};

describe("row 26 · site icons are transparent and the 512 px icon is linked", () => {
  for (const [file, size] of [
    ["favicon-16x16.png", 16],
    ["favicon-32x32.png", 32],
    ["apple-touch-icon.png", 180],
    ["android-chrome-192x192.png", 192],
    ["android-chrome-512x512.png", 512],
  ] as const) {
    it(`${file}: ${size} px RGBA, alpha 0 in every corner, no plate`, () => {
      expectTransparentIcon(decodePng(readFileSync(root(`public/${file}`))), size, file);
    });
  }

  it("favicon.ico: 16, 32 and 48 px frames, each RGBA with alpha 0 in every corner", () => {
    const ico = readFileSync(root("public/favicon.ico"));
    expect(ico.readUInt16LE(2), "type 1 = icon").toBe(1);
    const count = ico.readUInt16LE(4);
    const sizes: number[] = [];
    for (let i = 0; i < count; i++) {
      const e = 6 + i * 16;
      const size = ico[e] || 256;
      const len = ico.readUInt32LE(e + 8), at = ico.readUInt32LE(e + 12);
      sizes.push(size);
      expectTransparentIcon(decodePng(ico.subarray(at, at + len)), size, `favicon.ico ${size}`);
    }
    expect(sizes.sort((a, b) => a - b)).toEqual([16, 32, 48]);
  });

  it("index.html links the 192 and 512 px icons; the manifest lists the 512 px icon", () => {
    const html = readFileSync(root("index.html"), "utf8");
    expect(html).toMatch(/<link rel="icon" type="image\/png" sizes="192x192" href="\/android-chrome-192x192\.png"/);
    expect(html).toMatch(/<link rel="icon" type="image\/png" sizes="512x512" href="\/android-chrome-512x512\.png"/);
    const manifest = JSON.parse(readFileSync(root("public/site.webmanifest"), "utf8"));
    expect(manifest.icons.map((i: { sizes: string }) => i.sizes)).toContain("512x512");
  });
});
