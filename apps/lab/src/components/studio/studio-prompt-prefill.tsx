"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { promptAtom, selectedModelAtom } from "./state";
import { useSharedState } from "./hooks";
import type { ModelOption } from "./types";

/**
 * Prefills the composer from `?prompt=`, so the assets empty state can hand a
 * ready-made prompt to the studio. The search param is runtime data, so the
 * reader sits behind its own boundary and never blocks the static shell.
 */
function PromptPrefill({ models }: { models: readonly ModelOption[] }) {
  const searchParams = useSearchParams();
  const prompt = searchParams.get("prompt");
  const modelSlug = searchParams.get("model");
  const [, setPrompt] = useSharedState(promptAtom);
  const [, setModel] = useSharedState(selectedModelAtom);

  useEffect(() => {
    if (prompt) setPrompt(prompt);
  }, [prompt, setPrompt]);

  useEffect(() => {
    const match = models.find((model) => model.slug === modelSlug);
    if (match) setModel(match.id);
  }, [models, modelSlug, setModel]);

  return null;
}

export function StudioPromptPrefill({ models = [] }: { models?: readonly ModelOption[] }) {
  return (
    <Suspense fallback={null}>
      <PromptPrefill models={models} />
    </Suspense>
  );
}
