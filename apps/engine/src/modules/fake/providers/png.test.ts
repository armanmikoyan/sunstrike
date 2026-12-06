import { describe, expect, it } from "vitest";
import { renderSolidPng } from "./png";

describe("renderSolidPng", () => {
  it("writes the requested size into a valid RGB header", () => {
    const png = renderSolidPng(4, 3, [10, 20, 30]);

    expect(png.subarray(0, 8)).toEqual(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    expect(png.readUInt32BE(16)).toBe(4);
    expect(png.readUInt32BE(20)).toBe(3);
    expect(png[24]).toBe(8);
    expect(png[25]).toBe(2);
    expect(png.subarray(png.length - 8, png.length - 4).toString("latin1")).toBe("IEND");
  });
});
