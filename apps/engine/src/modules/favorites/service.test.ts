import { beforeEach, describe, expect, it, vi } from "vitest";

const repositoryMock = vi.hoisted(() => ({ add: vi.fn(), remove: vi.fn(), listForUser: vi.fn() }));
const mediaMock = vi.hoisted(() => ({ getAsset: vi.fn(), getOwnedAssets: vi.fn(), getSharedAssets: vi.fn() }));

vi.mock("./repository", () => repositoryMock);
vi.mock("@/modules/media", () => ({ media: mediaMock }));

import * as service from "./service";

const USER = "11111111-1111-4111-8111-111111111111";
const OWNED = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const SHARED = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
const MISSING = "cccccccc-cccc-4ccc-8ccc-cccccccccccc";

const ownedAsset = {
  id: OWNED,
  kind: "image" as const,
  origin: "uploaded" as const,
  contentType: "image/png",
  sizeBytes: 10,
  width: null,
  height: null,
  durationMs: null,
  aspectRatio: null,
  status: "ready" as const,
  createdAt: "2026-12-08T09:00:00.000Z",
  url: "https://storage.test/owned",
  urlExpiresAt: null,
};

const sharedAsset = { ...ownedAsset, id: SHARED, origin: "generated" as const, url: "https://storage.test/shared" };

describe("favorites service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mediaMock.getOwnedAssets.mockResolvedValue([ownedAsset]);
    mediaMock.getSharedAssets.mockResolvedValue([sharedAsset]);
  });

  it("returns liked assets in favorite order with signed URLs", async () => {
    repositoryMock.listForUser.mockResolvedValue([
      { userId: USER, assetId: OWNED, createdAt: "2026-12-08T10:00:00.000Z" },
      { userId: USER, assetId: SHARED, createdAt: "2026-12-08T09:00:00.000Z" },
    ]);

    const page = await service.listFavorites(USER, { limit: 20, cursor: null });

    expect(repositoryMock.listForUser).toHaveBeenCalledWith(USER, 21, null);
    expect(mediaMock.getOwnedAssets).toHaveBeenCalledWith(USER, [OWNED, SHARED]);
    expect(mediaMock.getSharedAssets).toHaveBeenCalledWith([OWNED, SHARED]);
    expect(page.assets.map((asset) => asset.id)).toEqual([OWNED, SHARED]);
    expect(page.nextCursor).toBeNull();
  });

  it("skips a favorite whose asset is no longer visible", async () => {
    repositoryMock.listForUser.mockResolvedValue([
      { userId: USER, assetId: MISSING, createdAt: "2026-12-08T10:00:00.000Z" },
    ]);
    mediaMock.getOwnedAssets.mockResolvedValue([]);
    mediaMock.getSharedAssets.mockResolvedValue([]);

    const page = await service.listFavorites(USER, { limit: 20, cursor: null });

    expect(page.assets).toEqual([]);
  });

  it("likes a ready asset the user can see", async () => {
    mediaMock.getAsset.mockResolvedValue(ownedAsset);

    await service.addFavorite(USER, OWNED);

    expect(mediaMock.getAsset).toHaveBeenCalledWith(USER, OWNED);
    expect(repositoryMock.add).toHaveBeenCalledWith(USER, OWNED);
  });

  it("rejects a pending asset", async () => {
    mediaMock.getAsset.mockResolvedValue({ ...ownedAsset, status: "pending", url: null });

    await expect(service.addFavorite(USER, OWNED)).rejects.toMatchObject({ status: 422 });
    expect(repositoryMock.add).not.toHaveBeenCalled();
  });

  it("rejects an invalid asset id", async () => {
    await expect(service.removeFavorite(USER, "not-a-uuid")).rejects.toMatchObject({ status: 404 });
    expect(repositoryMock.remove).not.toHaveBeenCalled();
  });

  it("unlikes an asset", async () => {
    await service.removeFavorite(USER, OWNED);

    expect(repositoryMock.remove).toHaveBeenCalledWith(USER, OWNED);
  });
});
