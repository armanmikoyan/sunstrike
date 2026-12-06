"use client";

import { Link } from "@/components/link";
import { LogIn, TriangleAlert, Wallet } from "lucide-react";
import { Button } from "@/ui/button";
import { STUDIO_COPY } from "./constants";
import type { StudioScopedProps } from "./types";

export function StudioOutputStatus({ studio }: StudioScopedProps) {
  const { submission, resetSubmission, submit } = studio;

  if (submission.status !== "error" && submission.status !== "funds" && submission.status !== "signin") {
    return null;
  }

  const title =
    submission.status === "funds"
      ? STUDIO_COPY.queue.fundsTitle
      : submission.status === "signin"
        ? STUDIO_COPY.queue.signInTitle
        : STUDIO_COPY.queue.errorTitle;

  return (
    <div className="mt-4 rounded-xl border border-white/9 bg-surface p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/12 bg-surface-raised text-muted-foreground">
          {submission.status === "funds" ? (
            <Wallet className="size-4" />
          ) : submission.status === "signin" ? (
            <LogIn className="size-4" />
          ) : (
            <TriangleAlert className="size-4" />
          )}
        </span>
        <div className="min-w-0">
          <p className="text-sm font-medium">{title}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {submission.status === "signin" ? STUDIO_COPY.queue.signInBody : submission.message}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end gap-2">
        <Button variant="outline" className="h-8 rounded-lg border-white/10 bg-transparent" onClick={resetSubmission}>
          {STUDIO_COPY.queue.keepDirecting}
        </Button>
        {submission.status === "funds" ? (
          <Button asChild size="cta-xs">
            <Link href="/pricing">{STUDIO_COPY.queue.topUp}</Link>
          </Button>
        ) : submission.status === "signin" ? (
          <Button asChild size="cta-xs">
            <Link href="/login">{STUDIO_COPY.queue.signIn}</Link>
          </Button>
        ) : (
          <Button size="cta-xs" onClick={() => void submit()}>
            {STUDIO_COPY.queue.retry}
          </Button>
        )}
      </div>
    </div>
  );
}
