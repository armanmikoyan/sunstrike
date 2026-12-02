"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { promptAtom } from "./state";
import { useSharedState } from "./hooks";

/**
 * Prefills the composer from `?prompt=`, so the assets empty state can hand a
 * ready-made prompt to the studio. The search param is runtime data, so the
 * reader sits behind its own boundary and never blocks the static shell.
 */
function PromptPrefill() {
  const searchParams = useSearchParams();
  const prompt = searchParams.get("prompt");
  const [, setPrompt] = useSharedState(promptAtom);

  useEffect(() => {
    if (prompt) setPrompt(prompt);
  }, [prompt, setPrompt]);

  return null;
}

export function StudioPromptPrefill() {
  return (
    <Suspense fallback={null}>
      <PromptPrefill />
    </Suspense>
  );
}
