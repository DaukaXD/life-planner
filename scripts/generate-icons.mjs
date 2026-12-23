import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const outDir = path.resolve('public/icons');
fs.mkdirSync(outDir, { recursive: true });

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  const combined = Buffer.concat([typeBuf, data]);
  crcBuf.writeUInt32BE(crc32(combined), 0);
  return Buffer.concat([len, combined, crcBuf]);
}

function lerp(a, b, t) {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

function renderIconPng(size) {
  const raw = Buffer.alloc(size * (1 + size * 4));
  const cx = size / 2;
  const cy = size / 2;
  const outerR = size * 0.31;
  const innerR = size * 0.23;

  for (let y = 0; y < size; y++) {
    const rowStart = y * (1 + size * 4);
    raw[rowStart] = 0;
    for (let x = 0; x < size; x++) {
      const px = rowStart + 1 + x * 4;
      const nx = x / size;
      const ny = y / size;

      let r = lerp(10, 26, (nx + ny) * 0.5);
      let g = lerp(16, 22, (nx + ny) * 0.5);
      let b = lerp(34, 62, (nx + ny) * 0.5);

      const dGlow1 = Math.hypot(nx - 0.25, ny - 0.22);
      const glow1 = Math.max(0, 1 - dGlow1 * 1.8);
      r += glow1 * 18;
      g += glow1 * 65;
      b += glow1 * 95;

      const dGlow2 = Math.hypot(nx - 0.78, ny - 0.78);
      const glow2 = Math.max(0, 1 - dGlow2 * 1.7);
      r += glow2 * 85;
      g += glow2 * 25;
      b += glow2 * 115;

      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy);

      if (dist >= innerR && dist <= outerR) {
        const angle = (Math.atan2(dy, dx) + Math.PI * 2.5) % (Math.PI * 2);
        const progressEnd = Math.PI * 1.55;
        const edgeAA = Math.min(1, Math.min(dist - innerR, outerR - dist) * 0.9);
        if (angle <= progressEnd) {
          const t = angle / progressEnd;
          const rr = lerp(56, 217, t);
          const gg = lerp(189, 70, t);
          const bb = lerp(248, 239, t);
          r = lerp(r, rr, 0.95 * edgeAA);
          g = lerp(g, gg, 0.95 * edgeAA);
          b = lerp(b, bb, 0.95 * edgeAA);
        } else {
          r = lerp(r, 255, 0.08 * edgeAA);
          g = lerp(g, 255, 0.08 * edgeAA);
          b = lerp(b, 255, 0.08 * edgeAA);
        }
      }

      if (dist <= size * 0.075) {
        const coreAA = Math.min(1, (size * 0.075 - dist) * 0.9);
        r = lerp(r, 248, coreAA);
        g = lerp(g, 250, coreAA);
        b = lerp(b, 252, coreAA);
      }

      raw[px] = Math.max(0, Math.min(255, Math.round(r)));
      raw[px + 1] = Math.max(0, Math.min(255, Math.round(g)));
      raw[px + 2] = Math.max(0, Math.min(255, Math.round(b)));
      raw[px + 3] = 255;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    sig,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', idat),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

fs.writeFileSync(path.join(outDir, 'apple-touch-icon.png'), renderIconPng(180));
fs.writeFileSync(path.join(outDir, 'icon-192.png'), renderIconPng(192));
fs.writeFileSync(path.join(outDir, 'icon-512.png'), renderIconPng(512));
console.log('PWA PNG icons generated in public/icons/');