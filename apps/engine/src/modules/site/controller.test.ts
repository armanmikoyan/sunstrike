import type { Request, Response } from "express";
import { beforeEach, describe, expect, it, vi } from "vitest";

const serviceMock = vi.hoisted(() => ({
  getEntries: vi.fn(),
  getEntry: vi.fn(),
}));

vi.mock("./service", () => serviceMock);

import { getEntries, getEntry } from "./controller";

function createResponse() {
  const json = vi.fn();
  const status = vi.fn(() => ({ json }));

  return { response: { status } as unknown as Response, status, json };
}

describe("site controller", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("passes parsed keys (or null when omitted) and returns 200", async () => {
    const payload = { entries: { nav: {} }, assets: {}, urlsExpireAt: null };
    serviceMock.getEntries.mockResolvedValue(payload);
    const all = createResponse();
    const filtered = createResponse();

    await getEntries({ query: {} } as unknown as Request, all.response);
    await getEntries({ query: { keys: "nav,footer" } } as unknown as Request, filtered.response);

    expect(serviceMock.getEntries).toHaveBeenNthCalledWith(1, null);
    expect(serviceMock.getEntries).toHaveBeenNthCalledWith(2, ["nav", "footer"]);
    expect(filtered.status).toHaveBeenCalledWith(200);
    expect(filtered.json).toHaveBeenCalledWith(payload);
  });

  it("rejects malformed keys with 400", async () => {
    await expect(
      getEntries({ query: { keys: "bad key" } } as unknown as Request, createResponse().response),
    ).rejects.toMatchObject({ status: 400 });
    expect(serviceMock.getEntries).not.toHaveBeenCalled();
  });

  it("returns one entry by key", async () => {
    const payload = { key: "nav", data: {}, updatedAt: "2026-12-01T00:00:00.000Z", assets: {}, urlsExpireAt: null };
    serviceMock.getEntry.mockResolvedValue(payload);
    const { response, status, json } = createResponse();

    await getEntry({ params: { key: "nav" } } as unknown as Request<{ key: string }>, response);

    expect(serviceMock.getEntry).toHaveBeenCalledWith("nav");
    expect(status).toHaveBeenCalledWith(200);
    expect(json).toHaveBeenCalledWith(payload);
  });
});
