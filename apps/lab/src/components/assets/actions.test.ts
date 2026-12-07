import { beforeEach, describe, expect, it, vi } from "vitest";
import type { EngineAsset } from "@/components/media-card/types";

const engineSendMock = vi.hoisted(() => vi.fn());
const revalidatePathMock = vi.hoisted(() => vi.fn());

vi.mock("@/lib/engine/data", () => ({ engineSend: engineSendMock }));
vi.mock("next/cache", () => ({ revalidatePath: revalidatePathMock }));

import { completeAssetUpload, requestAssetUpload } from "./actions";

const asset: EngineAsset = {
  id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
  kind: "image",
  origin: "uploaded",
  contentType: "image/png",
  width: 1024,
  height: 1024,
  durationMs: null,
  aspectRatio: "1:1",
  createdAt: "2026-12-08T12:00:00.000Z",
  url: "https://r2.test/uploads/a.png",
};

const ticket = {
  asset,
  upload: { url: "https://r2.test/upload?sig=1", method: "PUT" as const, headers: { "content-type": "image/png" } },
};

describe("asset upload actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("requests a signed upload for the file type and size", async () => {
    engineSendMock.mockResolvedValue({ ok: true, data: ticket });

    await expect(requestAssetUpload("image/png", 1024)).resolves.toEqual({ ok: true, ticket });
    expect(engineSendMock).toHaveBeenCalledWith("/api/v1/media/uploads", {
      method: "POST",
      body: { contentType: "image/png", sizeBytes: 1024 },
    });
  });

  it("passes a signed upload failure through", async () => {
    engineSendMock.mockResolvedValue({ ok: false, status: 415, message: "Unsupported file." });

    await expect(requestAssetUpload("text/plain", 10)).resolves.toEqual({
      ok: false,
      message: "Unsupported file.",
    });
  });

  it("completes an upload and revalidates the pages that show assets", async () => {
    engineSendMock.mockResolvedValue({ ok: true, data: { asset } });

    await expect(completeAssetUpload(asset.id)).resolves.toEqual({ ok: true, asset });
    expect(engineSendMock).toHaveBeenCalledWith(`/api/v1/media/${asset.id}/complete`, { method: "POST" });
    expect(revalidatePathMock.mock.calls).toEqual([
      ["/assets"],
      ["/favorites"],
      ["/create/video"],
      ["/create/image"],
      ["/create/audio"],
    ]);
  });

  it("does not revalidate when the upload cannot be completed", async () => {
    engineSendMock.mockResolvedValue({ ok: false, status: 409, message: "Not uploaded." });

    await expect(completeAssetUpload(asset.id)).resolves.toEqual({ ok: false, message: "Not uploaded." });
    expect(revalidatePathMock).not.toHaveBeenCalled();
  });
});
