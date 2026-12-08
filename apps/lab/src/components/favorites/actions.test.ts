import { beforeEach, describe, expect, it, vi } from "vitest";

const engineSendMock = vi.hoisted(() => vi.fn());
const revalidatePathMock = vi.hoisted(() => vi.fn());

vi.mock("@/lib/engine/data", () => ({ engineSend: engineSendMock }));
vi.mock("next/cache", () => ({ revalidatePath: revalidatePathMock }));

import { setFavorite } from "./actions";

const ASSET = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";

describe("favorite actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    engineSendMock.mockResolvedValue({ ok: true, data: undefined });
  });

  it("likes an asset and refreshes the pages that read favorites", async () => {
    await expect(setFavorite(ASSET, true)).resolves.toEqual({ ok: true });

    expect(engineSendMock).toHaveBeenCalledWith(`/api/v1/media/${ASSET}/favorite`, { method: "PUT" });
    expect(revalidatePathMock).toHaveBeenCalledWith("/assets");
    expect(revalidatePathMock).toHaveBeenCalledWith("/favorites");
    expect(revalidatePathMock).toHaveBeenCalledWith("/create/video");
  });

  it("unlikes an asset", async () => {
    await setFavorite(ASSET, false);

    expect(engineSendMock).toHaveBeenCalledWith(`/api/v1/media/${ASSET}/favorite`, { method: "DELETE" });
  });

  it("returns the engine message when the toggle fails", async () => {
    engineSendMock.mockResolvedValue({ ok: false, status: 404, message: "Asset not found." });

    await expect(setFavorite(ASSET, true)).resolves.toEqual({ ok: false, message: "Asset not found." });
    expect(revalidatePathMock).not.toHaveBeenCalled();
  });
});
