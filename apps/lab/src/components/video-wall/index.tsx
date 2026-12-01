"use client";

import { wallColumnDuration } from "./utils";
import { useWallLive } from "./hooks";
import type { VideoWallProps } from "./types";
import { VideoWallTile } from "./video-wall-tile";

export function VideoWall({ columns = [] }: VideoWallProps) {
  const live = useWallLive();

  return (
    // Decorative: every clip appears twice for the seamless loop, and the
    // gallery below lists the same work with real links.
    <div aria-hidden className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0 flex justify-center">
        <div className="flex w-full min-w-180 gap-2 px-2">
          {columns.map((column, columnIndex) => (
            // `self-start` keeps the column at its content height: the loop
            // slides it exactly one repeat, and a stretched column would make
            // `-50%` shorter than the repeat and jump at the seam.
            <div
              key={columnIndex}
              className="wall-column flex w-1/5 flex-col self-start"
              style={{
                animationDuration: `${wallColumnDuration(columnIndex, columns.length)}s`,
              }}
            >
              {[0, 1].map((repeat) => (
                <div key={repeat} className="wall-column-group">
                  {column.map((item, index) => (
                    <VideoWallTile
                      key={`${repeat}-${item.id}-${index}`}
                      item={item}
                      live={live}
                      preload={columnIndex === 0 && index === 0 ? "auto" : "none"}
                      priority={repeat === 0 && index === 0}
                    />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(19,21,23,0.45)_0%,rgba(19,21,23,0)_14%,rgba(19,21,23,0)_74%,rgba(19,21,23,0.55)_92%,#131517_100%)]" />
    </div>
  );
}
