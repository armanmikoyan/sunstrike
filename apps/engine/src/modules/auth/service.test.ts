import { beforeEach, describe, expect, it, vi } from "vitest";
import type { AuthSubject } from "./types";

const usersMock = vi.hoisted(() => ({
  getById: vi.fn(),
  provision: vi.fn(),
  syncEmail: vi.fn(),
  syncAvatar: vi.fn(),
}));

const supabaseMock = vi.hoisted(() => ({
  verifyAccessToken: vi.fn(),
  sendOtpCode: vi.fn(),
  signInWithGoogleIdToken: vi.fn(),
  verifyOtpCode: vi.fn(),
  refreshSession: vi.fn(),
  signOut: vi.fn(),
  startOAuth: vi.fn(),
  exchangeCode: vi.fn(),
}));

vi.mock("@/modules/users", () => ({ users: usersMock }));
vi.mock("@/infra/supabase", () => supabaseMock);
vi.mock("@/infra/logger", () => ({ logger: { warn: vi.fn(), error: vi.fn() } }));

import * as service from "./service";

const subject: AuthSubject = { authSubject: "11111111-1111-4111-8111-111111111111", email: "arman@wildscape.ai" };

describe("auth service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns the stored profile", async () => {
    usersMock.getById.mockResolvedValue({
      id: subject.authSubject,
      email: subject.email,
      avatarUrl: null,
      createdAt: "2026-11-28T09:00:00.000Z",
    });

    await expect(service.ensureUser(subject)).resolves.toEqual({
      id: subject.authSubject,
      email: subject.email,
      avatarUrl: null,
    });
    expect(usersMock.provision).not.toHaveBeenCalled();
  });

  it("treats a profile that cannot be created because the identity is gone as unauthorized", async () => {
    usersMock.getById.mockResolvedValue(null);
    usersMock.provision.mockRejectedValue(
      Object.assign(new Error('insert or update on table "users" violates foreign key constraint'), {
        code: "23503",
      }),
    );

    await expect(service.ensureUser(subject)).rejects.toMatchObject({ status: 401 });
  });

  it("passes other provisioning failures through", async () => {
    usersMock.getById.mockResolvedValue(null);
    usersMock.provision.mockRejectedValue(new Error("database unavailable"));

    await expect(service.ensureUser(subject)).rejects.toThrow("database unavailable");
  });

  it("provisions a missing profile for a live identity", async () => {
    usersMock.getById.mockResolvedValue(null);
    usersMock.provision.mockResolvedValue({
      id: subject.authSubject,
      email: subject.email,
      avatarUrl: null,
      createdAt: "2026-11-28T09:00:00.000Z",
    });

    await expect(service.ensureUser(subject)).resolves.toEqual({
      id: subject.authSubject,
      email: subject.email,
      avatarUrl: null,
    });
  });
});
