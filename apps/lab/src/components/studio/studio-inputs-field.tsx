"use client";

import { useEffect, useState } from "react";
import { Link } from "@/components/link";
import { MediaPoster } from "@/components/media-poster";
import { Check, Layers3, Plus, Search, X } from "lucide-react";
import { Button } from "@/ui/button";
import { cn } from "cn";
import { AssetsSourceFilter } from "@/components/assets/assets-source-filter";
import { countSources, filterAssets } from "@/components/assets/utils";
import type { MediaSourceFilter } from "@/components/media-card/types";
import { STUDIO_COPY } from "./constants";
import { slotHint, slotLabel } from "./utils";
import type { MediaItem } from "@/components/media-card/types";
import type { InputRole, InputSlot, StudioScopedProps } from "./types";

function AssetThumb({ asset, index, onRemove }: { asset: MediaItem; index: number; onRemove: () => void }) {
  return (
    <div className="group relative size-17.5 overflow-hidden rounded-xl border border-white/15 bg-surface-raised">
      <MediaPoster item={asset} alt={asset.title} sizes="70px" />
      <span className="absolute left-1 top-1 grid size-4.5 place-items-center rounded-full bg-black/70 font-mono text-[0.625rem] text-white/85">
        {index}
      </span>
      <button
        type="button"
        onClick={onRemove}
        className="absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-black/70 text-white/85 transition-colors hover:bg-black/90 hover:text-white"
        aria-label={`${STUDIO_COPY.controls.remove} ${asset.title}`}
      >
        <X className="size-3" />
      </button>
    </div>
  );
}

function InputSlotRow({
  studio,
  slot,
  open,
  onOpen,
  onClose,
}: StudioScopedProps & { slot: InputSlot; open: boolean; onOpen: () => void; onClose: () => void }) {
  const task = studio.task;
  const selected = studio.inputs.flatMap((input, index) => {
    if (input.role !== slot.role) return [];
    const asset = studio.assets.find((item) => item.id === input.assetId);
    return asset ? [{ asset, index: index + 1 }] : [];
  });
  const full = selected.length >= slot.max;
  const missing = slot.min > 0 && selected.length < slot.min && studio.validation.inputs.includes(slot.role);

  if (!task) return null;

  return (
    <div key={`${slot.role}-${studio.validation.version}`} className={cn("mt-4 first:mt-3", missing && "field-shake")}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-foreground/80">{slotLabel(task, slot.role)}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">{slotHint(task, slot.role)}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="font-mono text-[0.6875rem] text-muted-foreground">
            {selected.length}/{slot.max}
          </span>
          <span
            className={cn(
              "rounded border px-1.5 py-0.5 text-[0.6875rem]",
              missing
                ? "border-white/12 text-destructive"
                : slot.min > 0
                  ? "border-white/12 text-foreground/70"
                  : "border-white/7 text-muted-foreground",
            )}
          >
            {slot.min > 0 ? STUDIO_COPY.controls.required : STUDIO_COPY.controls.optional}
          </span>
        </div>
      </div>
      <div className="relative mt-2 flex flex-wrap gap-2">
        <button
          type="button"
          data-studio-input-add
          onClick={onOpen}
          disabled={full}
          aria-label={`${STUDIO_COPY.controls.addReference}: ${slotLabel(task, slot.role)}`}
          className="flex size-17.5 flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/12 bg-surface text-muted-foreground transition-colors hover:border-white/25 hover:bg-surface-hover hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-white/12 disabled:hover:bg-surface disabled:hover:text-muted-foreground"
        >
          <Plus className="size-3.5" />
          <span className="text-xs">{STUDIO_COPY.controls.add}</span>
        </button>
        {selected.map(({ asset, index }) => (
          <AssetThumb key={asset.id} asset={asset} index={index} onRemove={() => studio.removeInput(asset.id)} />
        ))}
        {open ? (
          <div
            data-studio-picker
            className="absolute inset-x-0 top-[4.875rem] z-20 overflow-hidden rounded-xl border border-white/10 bg-surface shadow-2xl"
          >
            <AssetPickerContent studio={studio} slot={slot} onClose={onClose} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

function AssetPickerContent({ studio, slot, onClose }: StudioScopedProps & { slot: InputSlot; onClose: () => void }) {
  const [source, setSource] = useState<MediaSourceFilter>("all");
  const [query, setQuery] = useState("");
  const task = studio.task;
  if (!task) return null;

  const selectedIds = new Set(studio.inputs.filter((input) => input.role === slot.role).map((input) => input.assetId));
  const inputNumbers = new Map(studio.inputs.map((input, index) => [input.assetId, index + 1]));
  const matchingKind = studio.assets.filter((asset) => asset.kind === slot.kind);
  const counts = countSources(matchingKind);
  const needle = query.trim().toLowerCase();
  const options = filterAssets(matchingKind, source).filter(
    (asset) =>
      !needle ||
      asset.title.toLowerCase().includes(needle) ||
      asset.prompt.toLowerCase().includes(needle) ||
      asset.model.toLowerCase().includes(needle),
  );
  const full = selectedIds.size >= slot.max;
  const hasFilters = source !== "all" || needle.length > 0;

  return (
    <div role="region" aria-label={slotLabel(task, slot.role)} className="flex min-h-0 flex-col">
      <div className="flex items-start justify-between gap-3 border-b border-white/7 px-4 py-3.5">
        <div>
          <p className="text-sm font-medium">{slotLabel(task, slot.role)}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
            {slotHint(task, slot.role)} Choose up to {slot.max} from your assets.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="grid size-6 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
        >
          <X className="size-3.5" />
        </button>
      </div>

      <div className="border-b border-white/7 px-4 py-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={STUDIO_COPY.controls.search}
            aria-label={STUDIO_COPY.controls.search}
            className="h-8 w-full rounded-lg border border-white/10 bg-surface pl-8 pr-3 text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-white/25"
          />
        </div>
        <div className="mt-2.5">
          <AssetsSourceFilter source={source} counts={counts} onSourceChange={setSource} />
        </div>
      </div>

      {options.length > 0 ? (
        <div className="grid min-h-0 max-h-[min(52vh,26rem)] auto-rows-max grid-cols-3 content-start gap-2 overflow-y-auto p-4 sm:grid-cols-5">
          {options.map((asset) => {
            const selected = selectedIds.has(asset.id);
            const index = selected ? (inputNumbers.get(asset.id) ?? null) : null;
            const disabled = !selected && full;

            return (
              <button
                key={asset.id}
                type="button"
                aria-label={asset.title}
                aria-pressed={selected}
                disabled={disabled}
                onClick={() => {
                  if (selected) {
                    studio.removeInput(asset.id);
                    return;
                  }

                  studio.addInput(asset.id, slot.role);
                  if (slot.max === 1) onClose();
                }}
                className={cn(
                  "group relative aspect-square overflow-hidden rounded-lg border bg-surface-raised transition-all",
                  selected ? "border-white/45 ring-2 ring-white/25" : "border-white/8 hover:border-white/25",
                  disabled && "cursor-not-allowed opacity-35 hover:border-white/8",
                )}
              >
                <MediaPoster item={asset} alt={asset.title} sizes="120px" />
                {index ? (
                  <span className="absolute left-1.5 top-1.5 grid size-4.5 place-items-center rounded-full bg-black/70 font-mono text-[0.625rem] text-white/85">
                    {index}
                  </span>
                ) : null}
                {selected ? (
                  <span className="absolute right-1.5 top-1.5 grid size-4.5 place-items-center rounded-full bg-foreground text-background">
                    <Check className="size-2.5" />
                  </span>
                ) : null}
                <span className="absolute inset-x-0 bottom-0 truncate bg-linear-to-t from-black/75 to-transparent px-1.5 pb-1 pt-4 text-left text-[0.6875rem] text-white/80">
                  {asset.title}
                </span>
              </button>
            );
          })}
        </div>
      ) : hasFilters ? (
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-4 py-10 text-center">
          <p className="text-xs text-muted-foreground">{STUDIO_COPY.controls.noMatches}</p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-3 border-white/10"
            onClick={() => {
              setSource("all");
              setQuery("");
            }}
          >
            {STUDIO_COPY.controls.showAll}
          </Button>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-4 py-10 text-center">
          <p className="text-xs text-muted-foreground">{STUDIO_COPY.controls.noAssets}</p>
          <Button asChild variant="outline" size="sm" className="mt-3 border-white/10">
            <Link href="/assets">{STUDIO_COPY.controls.openAssets}</Link>
          </Button>
        </div>
      )}

      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-white/7 bg-surface px-4 py-3">
        <span className="text-xs text-muted-foreground">
          {selectedIds.size} {STUDIO_COPY.controls.selected}
        </span>
        <Button size="sm" className="h-7 px-3 text-xs" onClick={onClose}>
          {STUDIO_COPY.controls.done}
        </Button>
      </div>
    </div>
  );
}

export function StudioInputsField({ studio }: StudioScopedProps) {
  const [openRole, setOpenRole] = useState<InputRole | null>(null);

  useEffect(() => {
    if (!openRole) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Element | null;

      if (!target || target.closest("[data-studio-picker]") || target.closest("[data-studio-input-add]")) return;

      setOpenRole(null);
    };

    document.addEventListener("pointerdown", onPointerDown);

    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openRole]);

  if (!studio.taskFields.inputs || studio.taskSlots.length === 0) return null;

  return (
    <div className="relative mt-5">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-muted-foreground">{STUDIO_COPY.controls.library}</p>
        <Link
          href="/assets"
          className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <Layers3 className="size-2.5" />
          {STUDIO_COPY.controls.openAssets}
        </Link>
      </div>
      <p className="mt-1 text-[0.6875rem] leading-relaxed text-muted-foreground">
        {STUDIO_COPY.controls.referenceOrder}
      </p>
      {studio.taskSlots.map((slot) => (
        <InputSlotRow
          key={slot.role}
          studio={studio}
          slot={slot}
          open={openRole === slot.role}
          onOpen={() => setOpenRole((current) => (current === slot.role ? null : slot.role))}
          onClose={() => setOpenRole(null)}
        />
      ))}
    </div>
  );
}
