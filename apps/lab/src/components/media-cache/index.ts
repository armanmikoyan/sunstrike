"use client";

import { useCallback } from "react";
import { atom, getDefaultStore, useAtomValue, useSetAtom, type Atom } from "jotai";

/** Assets whose media has decoded once this session, keyed by asset id. */
const loadedIdsAtom = atom<ReadonlySet<string>>(new Set<string>());

const EMPTY_ID = "";
const loadedAtoms = new Map<string, Atom<boolean>>();

function loadedAtomFor(id: string): Atom<boolean> {
  let entry = loadedAtoms.get(id);

  if (!entry) {
    entry = atom((get) => id !== EMPTY_ID && get(loadedIdsAtom).has(id));
    loadedAtoms.set(id, entry);
  }

  return entry;
}

const markLoadedAtom = atom(null, (get, set, id: string) => {
  if (!id) return;

  const current = get(loadedIdsAtom);
  if (current.has(id)) return;

  const next = new Set(current);
  next.add(id);
  set(loadedIdsAtom, next);
});

/** Whether an asset's media is already decoded, so a remount can skip its skeleton. */
export function useMediaLoaded(id?: string): boolean {
  return useAtomValue(loadedAtomFor(id ?? EMPTY_ID));
}

/** Clear the default store's readiness; tests use this between renders. */
export function resetMediaCache(): void {
  getDefaultStore().set(loadedIdsAtom, new Set<string>());
}

/** Remember an asset's media as decoded for the rest of the session. */
export function useMarkMediaLoaded(): (id?: string) => void {
  const mark = useSetAtom(markLoadedAtom);

  return useCallback(
    (id?: string) => {
      if (id) mark(id);
    },
    [mark],
  );
}
