import { useEffect, useState, useSyncExternalStore } from "react";
import { WALL_COLUMN_QUERIES, WALL_IDLE_FALLBACK_MS, WALL_IDLE_TIMEOUT_MS, WALL_NARROW_COLUMNS } from "./constants";

/**
 * The wall paints posters first and only mounts its players once the browser
 * is idle, so the first frame and the largest paint never wait on video.
 */
export function useWallLive() {
  const [live, setLive] = useState(false);

  useEffect(() => {
    let idle: number | null = null;
    let timer: number | null = null;

    const start = () => setLive(true);

    if (typeof window.requestIdleCallback === "function") {
      idle = window.requestIdleCallback(start, { timeout: WALL_IDLE_TIMEOUT_MS });
    } else {
      timer = window.setTimeout(start, WALL_IDLE_FALLBACK_MS);
    }

    return () => {
      if (idle !== null) window.cancelIdleCallback(idle);
      if (timer !== null) window.clearTimeout(timer);
    };
  }, []);

  return live;
}

/**
 * How many columns fit the viewport. On phones that is two, on tablets four,
 * and five from `lg` up.
 */
function readWallColumnCount(available: number) {
  if (typeof window.matchMedia !== "function") return available;

  const match = WALL_COLUMN_QUERIES.find((entry) => window.matchMedia(entry.query).matches);

  return Math.min(match?.count ?? WALL_NARROW_COLUMNS, available);
}

function subscribeToWallColumnCount(onChange: () => void) {
  const queries = WALL_COLUMN_QUERIES.map((entry) => window.matchMedia(entry.query));

  for (const query of queries) query.addEventListener("change", onChange);

  return () => {
    for (const query of queries) query.removeEventListener("change", onChange);
  };
}

/**
 * Only the columns that fit are mounted: a phone renders two instead of five,
 * so the three that would sit off-screen never fetch a poster or a clip. The
 * server snapshot is the full set so hydration matches the server markup; the
 * real count takes over immediately after.
 */
export function useWallColumnCount(available: number) {
  return useSyncExternalStore(
    subscribeToWallColumnCount,
    () => readWallColumnCount(available),
    () => available,
  );
}
