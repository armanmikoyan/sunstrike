"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useStore, type WritableAtom } from "jotai";
import type { GenerationMode, ModelOption, Quote, QuoteRequest, QuoteResponse, StudioTake, Template } from "./types";
import { ASPECT_RATIOS, QUOTE_URL } from "./constants";
import {
  aspectRatiosFor,
  durationsFor,
  formatDuration,
  microsToUSD,
  modelsForMode,
  quoteQuery,
  resolutionsFor,
} from "./utils";
import {
  aspectRatioAtom,
  attachmentAtom,
  audioAtom,
  durationAtom,
  modeAtom,
  promptAtom,
  resolutionAtom,
  selectedModelAtom,
  templateIdAtom,
} from "./state";

async function fetchQuoteTotal(query: string, signal: AbortSignal): Promise<number | null> {
  const response = await fetch(`${QUOTE_URL}?${query}`, { cache: "no-store", signal });

  if (!response.ok) return null;

  const body = (await response.json()) as QuoteResponse;

  return microsToUSD(body.quote.totalMicros);
}

export function useSharedState<Value, Args extends unknown[], Result>(atom: WritableAtom<Value, Args, Result>) {
  const store = useStore();
  const [, resync] = useReducer((version: number) => version + 1, 0);

  useEffect(() => {
    resync();
    return store.sub(atom, resync);
  }, [store, atom]);

  const setValue = useCallback((...args: Args) => store.set(atom, ...args), [store, atom]);

  return [store.get(atom), setValue] as const;
}

export function useQuote(request: QuoteRequest | null): Quote {
  const query = request ? quoteQuery(request) : null;
  const [result, setResult] = useState<{ query: string | null; total: number | null }>({ query: null, total: null });

  useEffect(() => {
    if (!query) return;

    const controller = new AbortController();

    async function requestQuote(search: string) {
      const total = await fetchQuoteTotal(search, controller.signal).catch(() => null);

      if (!controller.signal.aborted) setResult({ query: search, total });
    }

    void requestQuote(query);

    return () => controller.abort();
  }, [query]);

  if (!query) return { total: null, pending: false };

  return { total: result.total, pending: result.query !== query };
}

export function useSelectedModel(mode: GenerationMode, catalog: readonly ModelOption[]) {
  const models = useMemo(() => modelsForMode(catalog, mode), [catalog, mode]);
  const [modelId, setModelId] = useSharedState(selectedModelAtom);
  const [aspect, setAspect] = useSharedState(aspectRatioAtom);
  const [duration, setDuration] = useSharedState(durationAtom);
  const [resolution, setResolution] = useSharedState(resolutionAtom);
  const [audio, setAudio] = useSharedState(audioAtom);

  const selectedModel = models.find((item) => item.id === modelId) ?? models[0] ?? null;

  useEffect(() => {
    if (!selectedModel) return;

    const caps = selectedModel.capabilities;
    if (!caps.aspectRatios.includes(aspect)) {
      setAspect(caps.aspectRatios[0]);
    }
    if (caps.durationsSeconds.length > 0 && !caps.durationsSeconds.includes(duration)) {
      setDuration(caps.durationsSeconds[0]);
    }
    if (!caps.resolutions.includes(resolution)) {
      setResolution(caps.resolutions[0]);
    }
    if (!caps.audio && audio) {
      setAudio(false);
    }
  }, [selectedModel, aspect, duration, resolution, audio, setAspect, setDuration, setResolution, setAudio]);

  return { activeModels: models, selectedModel, setModel: setModelId };
}

export function useGenerationCost(mode: GenerationMode, model: ModelOption | null) {
  const [aspect] = useSharedState(aspectRatioAtom);
  const [duration] = useSharedState(durationAtom);
  const [resolution] = useSharedState(resolutionAtom);
  const [audio] = useSharedState(audioAtom);

  return useQuote(
    model
      ? {
          modelId: model.id,
          mode,
          resolution,
          aspectRatio: aspect,
          durationSeconds: mode === "image" ? null : duration,
          audio,
        }
      : null,
  );
}

export function useStudio(
  initialMode: GenerationMode,
  activeModels: ModelOption[],
  selectedModel: ModelOption,
  takes: StudioTake[] = [],
  templates: Template[] = [],
  credits = 0,
  referencePoster: string | null = null,
) {
  const [, setMode] = useSharedState(modeAtom);
  const [prompt, setPrompt] = useSharedState(promptAtom);
  const [, setModel] = useSharedState(selectedModelAtom);
  const [aspect, setAspect] = useSharedState(aspectRatioAtom);
  const [duration, setDuration] = useSharedState(durationAtom);
  const [resolution, setResolution] = useSharedState(resolutionAtom);
  const [audio, setAudio] = useSharedState(audioAtom);
  const [templateId, setTemplateId] = useSharedState(templateIdAtom);
  const [attachment, setAttachment] = useSharedState(attachmentAtom);
  const [queued, setQueued] = useState(false);
  const [activeId, setActiveId] = useState(takes[0]?.id ?? "");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, setMode]);

  const cost = useGenerationCost(initialMode, selectedModel);
  const active = takes.find((item) => item.id === activeId) ?? takes[0] ?? null;
  const isVideo = initialMode === "video";
  const isAudio = initialMode === "audio";
  const vertical = aspect === "9:16" || aspect === "3:4";
  const cinema = aspect === "21:9";
  const cssAspect = aspect.replace(":", " / ");

  return {
    prompt,
    setPrompt,
    setModel,
    aspect,
    setAspect,
    duration,
    durationLabel: formatDuration(duration),
    setDuration,
    resolution,
    setResolution,
    audio,
    setAudio,
    templateId,
    setTemplateId,
    templates,
    template: templateId ? templates.find((item) => item.id === templateId) : undefined,
    attachment,
    setAttachment,
    referencePoster,
    credits,
    queued,
    setQueued,
    activeId,
    setActiveId,
    fileInputRef,
    activeModels,
    selectedModel,
    aspectOptions: aspectRatiosFor(selectedModel),
    durationOptions: durationsFor(selectedModel),
    resolutionOptions: resolutionsFor(selectedModel),
    cost,
    takes,
    active,
    mode: initialMode,
    isVideo,
    isAudio,
    vertical,
    cinema,
    cssAspect,
    aspectLabel: ASPECT_RATIOS.find((ratio) => ratio.value === aspect)?.label,
  };
}
