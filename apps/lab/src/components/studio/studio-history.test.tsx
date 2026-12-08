import { Provider } from "jotai";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { testModels } from "@/test/fixtures";
import { TooltipProvider } from "@/ui/tooltip";
import { Studio } from ".";
import type { EngineAssetView, EngineGenerationView, StudioRender } from "./types";
import { generationToRender } from "./utils";

const getGeneratedMediaMock = vi.hoisted(() => vi.fn());

vi.mock("./actions", () => ({
  submitGeneration: vi.fn(),
  getActiveGenerations: vi.fn(),
  getGeneratedMedia: getGeneratedMediaMock,
  getGeneration: vi.fn(),
}));

const OriginalObserver = globalThis.IntersectionObserver;

class InViewObserver {
  constructor(callback: IntersectionObserverCallback) {
    callback([{ isIntersecting: true } as IntersectionObserverEntry], this as unknown as IntersectionObserver);
  }

  observe() {}
  disconnect() {}
  unobserve() {}
  takeRecords() {
    return [];
  }
}

function generation(id: string, prompt: string): EngineGenerationView {
  return {
    id,
    status: "succeeded",
    prompt,
    modelId: testModels[0]?.id ?? "model",
    settings: {
      mode: "video",
      resolution: "720p",
      aspectRatio: "16:9",
      durationSeconds: 5,
      audio: false,
      task: "text_to_video",
    },
    inputs: [],
    priceMicros: 430_000,
    currency: "USD",
    outputAssetId: `asset-${id}`,
    output: {
      id: `asset-${id}`,
      kind: "video",
      origin: "generated",
      contentType: "video/mp4",
      sizeBytes: 1024,
      width: 1280,
      height: 720,
      durationMs: 5000,
      aspectRatio: "16:9",
      createdAt: "2026-11-26T09:00:00.000Z",
      url: "https://example.com/out.mp4",
      urlExpiresAt: null,
      status: "ready",
    },
    failureCode: null,
    createdAt: "2026-11-26T09:00:00.000Z",
    completedAt: "2026-11-26T09:01:00.000Z",
  };
}

function asset(id: string): EngineAssetView {
  return {
    id,
    kind: "video",
    origin: "generated",
    contentType: "video/mp4",
    sizeBytes: 1024,
    width: 1280,
    height: 720,
    durationMs: 5000,
    aspectRatio: "16:9",
    createdAt: "2026-11-26T09:00:00.000Z",
    url: "https://example.com/out.mp4",
    urlExpiresAt: null,
    status: "ready",
  };
}

function renderStudio(initialGenerations: StudioRender[], cursor: string | null) {
  return render(
    <Provider>
      <TooltipProvider>
        <Studio
          initialMode="video"
          models={testModels}
          initialGenerations={initialGenerations}
          initialGenerationsCursor={cursor}
        />
      </TooltipProvider>
    </Provider>,
  );
}

describe("studio generation history", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    getGeneratedMediaMock.mockReset();
    globalThis.IntersectionObserver = InViewObserver as never;
  });

  afterEach(() => {
    globalThis.IntersectionObserver = OriginalObserver;
  });

  it("shows the loaded assets and loads the next page in view", async () => {
    const first = generationToRender(generation("11111111-1111-4111-8111-111111111111", "first prompt"), "Motion");
    const second = asset("22222222-2222-4222-8222-222222222222");
    getGeneratedMediaMock.mockResolvedValue({ ok: true, assets: [second], nextCursor: null });

    renderStudio([first], "cursor-1");

    await userEvent.click(screen.getByRole("tab", { name: /My generations/ }));

    expect(screen.getByText("All generations")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "first prompt" })).toBeInTheDocument();
    expect(await screen.findByRole("button", { name: "Untitled take" })).toBeInTheDocument();
    expect(getGeneratedMediaMock).toHaveBeenCalledWith("video", "cursor-1");
  });

  it("does not restore stored successes the server no longer returns", async () => {
    const first = generation("11111111-1111-4111-8111-111111111111", "first prompt");
    const stale = generationToRender(generation("33333333-3333-4333-8333-333333333333", "stale prompt"), "Motion");

    window.sessionStorage.setItem(
      "studio:renders:v2:video",
      JSON.stringify({ renders: [stale], activeRenderId: stale.id }),
    );

    renderStudio([generationToRender(first, "Motion")], null);

    await userEvent.click(screen.getByRole("tab", { name: /My generations/ }));

    expect(await screen.findByRole("button", { name: "first prompt" })).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByRole("button", { name: "stale prompt" })).not.toBeInTheDocument());
  });
});
