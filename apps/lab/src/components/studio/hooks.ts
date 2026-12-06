"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useStore, type WritableAtom } from "jotai";
import type { MediaItem } from "@/components/media-card/types";
import type {
  GenerationInputRef,
  GenerationMode,
  GenerationTask,
  ModelOption,
  Quote,
  QuoteRequest,
  QuoteResponse,
  StudioPreviewTab,
  StudioSubmission,
  StudioTake,
  StudioValidation,
  SubmitGenerationInput,
} from "./types";
import { ASPECT_RATIOS, DEFAULT_TASK, QUOTE_URL, STUDIO_COPY, STUDIO_TASKS, TASK_FIELDS } from "./constants";
import { submitGeneration } from "./actions";
import {
  aspectRatiosFor,
  durationsFor,
  formatDuration,
  inputSlotsForTask,
  microsToUSD,
  modelsForMode,
  quoteQuery,
  resolutionsFor,
  resolveGenerationTask,
  supportsModelTask,
} from "./utils";
import {
  aspectRatioAtom,
  audioAtom,
  consentAtom,
  durationAtom,
  inputsAtom,
  modeAtom,
  promptAtom,
  resolutionAtom,
  selectedModelAtom,
  taskAtom,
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
  assets: MediaItem[] = [],
  credits = 0,
) {
  const [, setMode] = useSharedState(modeAtom);
  const [task, setTaskValue] = useSharedState(taskAtom);
  const [prompt, setPrompt] = useSharedState(promptAtom);
  const [, setModel] = useSharedState(selectedModelAtom);
  const [aspect, setAspect] = useSharedState(aspectRatioAtom);
  const [duration, setDuration] = useSharedState(durationAtom);
  const [resolution, setResolution] = useSharedState(resolutionAtom);
  const [audio, setAudio] = useSharedState(audioAtom);
  const [inputRefs, setInputs] = useSharedState(inputsAtom);
  const [consent, setConsent] = useSharedState(consentAtom);
  const [submission, setSubmission] = useState<StudioSubmission>({ status: "idle" });
  const [validation, setValidation] = useState<StudioValidation>({
    prompt: false,
    consent: false,
    inputs: [],
    version: 0,
  });
  const idempotencyKey = useRef<string | null>(null);
  const [activeId, setActiveId] = useState("");
  const [previewTab, setPreviewTab] = useState<StudioPreviewTab>("guide");

  useEffect(() => {
    setMode(initialMode);
    setInputs([]);
    setConsent(false);
  }, [initialMode, setMode, setInputs, setConsent]);

  useEffect(() => {
    const allowed = STUDIO_TASKS[initialMode];
    const fallback = DEFAULT_TASK[initialMode];

    if (!allowed.some((tab) => tab.task === task) && task !== fallback) setTaskValue(fallback);
  }, [initialMode, task, setTaskValue]);

  const setTask = useCallback(
    (next: GenerationTask | null) => {
      setTaskValue(next);
      setInputs([]);
      setConsent(false);
      setValidation((current) => ({ ...current, prompt: false, consent: false, inputs: [] }));
      setActiveId("");
      setPreviewTab("guide");

      if (!next) return;

      const model = activeModels.find((item) => supportsModelTask(item, next));

      if (model && !supportsModelTask(selectedModel, next)) setModel(model.id);
    },
    [activeModels, selectedModel, setConsent, setInputs, setModel, setTaskValue],
  );

  const taskTabs = useMemo(
    () =>
      STUDIO_TASKS[initialMode].map((tab) => ({
        ...tab,
        enabled: supportsModelTask(selectedModel, tab.task),
      })),
    [initialMode, selectedModel],
  );

  const resolvedTask = useMemo(() => {
    const preferred =
      task && STUDIO_TASKS[initialMode].some((tab) => tab.task === task) ? task : DEFAULT_TASK[initialMode];

    if (preferred && supportsModelTask(selectedModel, preferred)) return preferred;

    return STUDIO_TASKS[initialMode].find((tab) => supportsModelTask(selectedModel, tab.task))?.task ?? preferred;
  }, [initialMode, selectedModel, task]);

  const taskSlots = useMemo(() => {
    if (!resolvedTask) return [];

    const slots = inputSlotsForTask(selectedModel, resolvedTask);

    if (resolvedTask === "text_to_video" && !supportsModelTask(selectedModel, "reference_image")) {
      return slots.filter((slot) => slot.role !== "reference_image");
    }

    return slots;
  }, [selectedModel, resolvedTask]);

  const inputs = useMemo(
    () => inputRefs.filter((input) => taskSlots.some((slot) => slot.role === input.role)),
    [inputRefs, taskSlots],
  );

  const taskFields = useMemo(
    () =>
      resolvedTask
        ? TASK_FIELDS[resolvedTask]
        : {
            prompt: true,
            inputs: false,
            aspect: initialMode !== "audio",
            duration: true,
            resolution: true,
            audio: false,
            consent: false,
          },
    [resolvedTask, initialMode],
  );

  const addInput = useCallback(
    (assetId: string, role: GenerationInputRef["role"]) => {
      setInputs((current) => {
        const slot = taskSlots.find((item) => item.role === role);

        if (!slot) return current;
        if (current.some((input) => input.assetId === assetId)) return current;

        const count = current.filter((input) => input.role === role).length;

        if (count >= slot.max) return current;

        return [...current, { assetId, role }];
      });
    },
    [setInputs, taskSlots],
  );

  const removeInput = useCallback(
    (assetId: string) => setInputs((current) => current.filter((input) => input.assetId !== assetId)),
    [setInputs],
  );

  const resetSubmission = useCallback(() => setSubmission({ status: "idle" }), []);

  const selectTake = useCallback((id: string) => {
    setActiveId(id);
    setPreviewTab("output");
  }, []);

  const submit = useCallback(async () => {
    if (submission.status === "submitting") return;

    const text = prompt.trim();
    const missingInputs = taskSlots
      .filter((slot) => inputs.filter((input) => input.role === slot.role).length < slot.min)
      .map((slot) => slot.role);
    const promptMissing = taskFields.prompt && !text && inputs.length === 0;
    const consentMissing = taskFields.consent && !consent;

    if (promptMissing || missingInputs.length > 0 || consentMissing) {
      setValidation((current) => ({
        prompt: promptMissing,
        consent: consentMissing,
        inputs: missingInputs,
        version: current.version + 1,
      }));
      return;
    }

    setValidation((current) => ({ ...current, prompt: false, consent: false, inputs: [] }));
    setActiveId("");
    setPreviewTab("output");

    if (initialMode === "audio") {
      setSubmission({ status: "error", message: STUDIO_COPY.queue.audioUnsupported });
      return;
    }

    const key = idempotencyKey.current ?? crypto.randomUUID();
    idempotencyKey.current = key;
    setSubmission({ status: "submitting" });

    const input: SubmitGenerationInput = {
      idempotencyKey: key,
      prompt: text,
      modelId: selectedModel.id,
      settings: {
        mode: initialMode,
        resolution,
        aspectRatio: aspect,
        durationSeconds: initialMode === "image" ? null : duration,
        audio,
        task: resolveGenerationTask(resolvedTask ?? "text_to_video", inputs),
      },
      inputs,
    };

    try {
      const result = await submitGeneration(input);

      if (result.ok) {
        idempotencyKey.current = null;
        setSubmission({ status: "accepted", generation: result.generation });
        return;
      }

      if (result.status === 401) {
        idempotencyKey.current = null;
        setSubmission({ status: "signin" });
        return;
      }

      if (result.status === 402) {
        idempotencyKey.current = null;
        setSubmission({ status: "funds", message: result.message });
        return;
      }

      if (result.status === 400 || result.status === 422) idempotencyKey.current = null;

      const message = /is not supported by/i.test(result.message) ? STUDIO_COPY.queue.errorBody : result.message;

      setSubmission({ status: "error", message });
    } catch (error) {
      setSubmission({ status: "error", message: error instanceof Error ? error.message : String(error) });
    }
  }, [
    submission.status,
    prompt,
    initialMode,
    selectedModel,
    resolution,
    aspect,
    duration,
    audio,
    resolvedTask,
    taskSlots,
    taskFields,
    inputs,
    consent,
  ]);

  const cost = useGenerationCost(initialMode, selectedModel);
  const active = takes.find((item) => item.id === activeId) ?? null;
  const isVideo = initialMode === "video";
  const isAudio = initialMode === "audio";
  const vertical = aspect === "9:16" || aspect === "3:4";
  const cinema = aspect === "21:9";
  const cssAspect = aspect.replace(":", " / ");

  return {
    prompt,
    setPrompt,
    setModel,
    task: resolvedTask,
    setTask,
    taskTabs,
    taskSlots,
    taskFields,
    taskLabel: STUDIO_TASKS[initialMode].find((tab) => tab.task === resolvedTask)?.label,
    inputs,
    assets,
    addInput,
    removeInput,
    consent,
    setConsent,
    aspect,
    setAspect,
    duration,
    durationLabel: formatDuration(duration),
    setDuration,
    resolution,
    setResolution,
    resolutionLabel:
      resolvedTask === "motion_control"
        ? STUDIO_COPY.controls.quality
        : isAudio
          ? STUDIO_COPY.controls.format
          : STUDIO_COPY.controls.resolution,
    audio,
    setAudio,
    credits,
    submission,
    validation,
    submit,
    resetSubmission,
    activeId,
    setActiveId,
    selectTake,
    previewTab,
    setPreviewTab,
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
