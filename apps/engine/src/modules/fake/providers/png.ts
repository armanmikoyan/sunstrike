import { deflateSync } from "node:zlib";
import type { Gradient } from "./types";

const SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

let crcTable: Uint32Array | null = null;

function table(): Uint32Array {
  if (crcTable) return crcTable;

  crcTable = new Uint32Array(256);

  for (let n = 0; n < 256; n += 1) {
    let c = n;

    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crcTable[n] = c >>> 0;
  }

  return crcTable;
}

function crc32(data: Buffer): number {
  const lookup = table();
  let c = 0xffffffff;

  for (const byte of data) c = lookup[(c ^ byte) & 0xff]! ^ (c >>> 8);

  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type: string, data: Buffer): Buffer {
  const head = Buffer.alloc(8);
  head.writeUInt32BE(data.length, 0);
  head.write(type, 4, "latin1");

  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), data])), 0);

  return Buffer.concat([head, data, crc]);
}

export function renderGradientPng(width: number, height: number, [from, to]: Gradient): Buffer {
  const stride = 1 + width * 3;
  const raw = Buffer.alloc(height * stride);
  const span = Math.max(1, width - 1 + (height - 1));

  for (let y = 0; y < height; y += 1) {
    const row = y * stride;

    for (let x = 0; x < width; x += 1) {
      const t = (x + y) / span;
      const pixel = row + 1 + x * 3;
      raw[pixel] = Math.round(from[0] + (to[0] - from[0]) * t);
      raw[pixel + 1] = Math.round(from[1] + (to[1] - from[1]) * t);
      raw[pixel + 2] = Math.round(from[2] + (to[2] - from[2]) * t);
    }
  }

  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 2;
  header[10] = 0;
  header[11] = 0;
  header[12] = 0;

  return Buffer.concat([
    SIGNATURE,
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(raw, { level: 6 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}
