import { inflateSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { renderGradientPng } from "./png";

describe("renderGradientPng", () => {
  it("writes the requested size into a valid RGB header", () => {
    const png = renderGradientPng(4, 3, [
      [10, 20, 30],
      [200, 150, 100],
    ]);

    expect(png.subarray(0, 8)).toEqual(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    expect(png.readUInt32BE(16)).toBe(4);
    expect(png.readUInt32BE(20)).toBe(3);
    expect(png[24]).toBe(8);
    expect(png[25]).toBe(2);
    expect(png.subarray(png.length - 8, png.length - 4).toString("latin1")).toBe("IEND");
  });

  it("interpolates the gradient across the image", () => {
    const png = renderGradientPng(4, 3, [
      [10, 20, 30],
      [200, 150, 100],
    ]);
    const idat: Buffer[] = [];
    let offset = 8;

    while (offset < png.length) {
      const length = png.readUInt32BE(offset);
      const type = png.subarray(offset + 4, offset + 8).toString("latin1");

      if (type === "IDAT") idat.push(png.subarray(offset + 8, offset + 8 + length));
      offset += length + 12;
    }

    const raw = inflateSync(Buffer.concat(idat));
    const last = 2 * (1 + 4 * 3) + 1 + 3 * 3;

    expect([raw[1], raw[2], raw[3]]).toEqual([10, 20, 30]);
    expect([raw[last], raw[last + 1], raw[last + 2]]).toEqual([200, 150, 100]);
  });
});
