import { describe, expect, it } from "vitest";
import type { EngineAsset } from "@/components/media-card/types";
import type { EngineGeneration } from "./types";
import { formatSeconds, toGenerationItem } from "./utils";

const output: EngineAsset = {
  id: "ast_1",
  kind: "video",
  contentType: "video/mp4",
  width: 1920,
  height: 1080,
  durationMs: 8000,
  aspectRatio: null,
  createdAt: "2026-03-14T12:00:00.000Z",
  url: "https://media.test/ast_1.mp4",
};

const generation: EngineGeneration = {
  id: "gen_1",
  status: "succeeded",
  prompt: "A lighthouse in a storm",
  modelId: "motion-2",
  settings: { aspectRatio: "9:16", durationSeconds: 75 },
  priceMicros: 1_250_000,
  outputAssetId: "ast_1",
  createdAt: "2026-03-15T12:00:00.000Z",
};

describe("formatSeconds", () => {
  it("formats seconds as minutes and padded seconds", () => {
    expect(formatSeconds(75)).toBe("1:15");
    expect(formatSeconds(5)).toBe("0:05");
  });
});

describe("toGenerationItem", () => {
  it("shapes the card from what the generation asked for", () => {
    expect(toGenerationItem(generation, output)).toMatchObject({
      id: "gen_1",
      title: "A lighthouse in a storm",
      prompt: "A lighthouse in a storm",
      src: output.url,
      aspect: "9 / 16",
      model: "motion-2",
      cost: 1.25,
      duration: "1:15",
      createdAt: "Mar 15",
    });
  });

  it("falls back to the output's shape and a placeholder title", () => {
    const item = toGenerationItem({ ...generation, prompt: null, settings: {} }, output);

    expect(item).toMatchObject({ title: "Untitled generation", prompt: "", aspect: "1920 / 1080" });
    expect(item?.duration).toBeUndefined();
  });

  it("skips an output without a URL", () => {
    expect(toGenerationItem(generation, { ...output, url: null })).toBeNull();
  });
});
