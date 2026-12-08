import { describe, expect, it } from "vitest";
import type { EngineAsset } from "./types";
import { shortDate, toMediaItem } from "./utils";

const asset: EngineAsset = {
  id: "ast_1",
  kind: "video",
  origin: "uploaded",
  contentType: "video/mp4",
  width: 1920,
  height: 1080,
  durationMs: 5000,
  aspectRatio: null,
  createdAt: "2026-03-14T12:00:00.000Z",
  url: "https://media.test/ast_1.mp4",
};

describe("shortDate", () => {
  it("formats an ISO timestamp as month and day", () => {
    expect(shortDate("2026-03-14T12:00:00.000Z")).toBe("Mar 14");
  });
});

describe("toMediaItem", () => {
  it("maps an uploaded asset to a card", () => {
    expect(toMediaItem(asset)).toMatchObject({
      id: "ast_1",
      title: "Video upload",
      prompt: "video/mp4",
      kind: "video",
      src: "/api/media/ast_1",
      aspect: "1920 / 1080",
      model: "Upload",
      cost: 0,
      createdAt: "Mar 14",
    });
  });

  it("uses a stable app URL for the asset and its image poster", () => {
    expect(toMediaItem({ ...asset, kind: "image" })).toMatchObject({
      src: "/api/media/ast_1",
      poster: "/api/media/ast_1",
    });
  });

  it("skips an asset without a URL", () => {
    expect(toMediaItem({ ...asset, url: null })).toBeNull();
  });
});
