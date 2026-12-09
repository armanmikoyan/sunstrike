"use client";

import { atom, getDefaultStore, useAtomValue, useSetAtom } from "jotai";
import { useCallback } from "react";

const removedAssetsAtom = atom<ReadonlySet<string>>(new Set<string>());

export function useRemovedAssetIds(): ReadonlySet<string> {
  return useAtomValue(removedAssetsAtom);
}

export function useMarkAssetRemoved(): (assetId: string) => void {
  const setRemoved = useSetAtom(removedAssetsAtom);

  return useCallback(
    (assetId: string) => {
      setRemoved((current) => {
        if (current.has(assetId)) return current;

        const next = new Set(current);

        next.add(assetId);

        return next;
      });
    },
    [setRemoved],
  );
}

export function resetRemovedAssets(): void {
  getDefaultStore().set(removedAssetsAtom, new Set<string>());
}
