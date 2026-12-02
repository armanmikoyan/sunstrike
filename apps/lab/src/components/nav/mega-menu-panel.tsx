"use client";

import { cn } from "cn";
import { MegaMenuAudioPreviews } from "./mega-menu-audio-previews";
import { MegaMenuFeatures } from "./mega-menu-features";
import { MegaMenuFooter } from "./mega-menu-footer";
import { MegaMenuPreviews } from "./mega-menu-previews";
import type { MegaMenu, MegaMenuPanelProps } from "./types";

function MegaMenuContent({ menu, active, onClose }: { menu: MegaMenu; active: boolean; onClose: () => void }) {
  return (
    <>
      {menu.key === "audio" ? (
        <MegaMenuAudioPreviews features={menu.features} onClose={onClose} />
      ) : (
        <MegaMenuPreviews previews={menu.previews} features={menu.features} active={active} onClose={onClose} />
      )}
      <MegaMenuFeatures features={menu.features} onClose={onClose} />
      <MegaMenuFooter onClose={onClose} />
    </>
  );
}

/* Every menu is already in the panel, stacked; the active one sits in flow and
   the rest are laid over it at opacity 0. Switching fades one out and the next
   in at the same size and position, so nothing on screen drifts. Moving the
   layers as they cross-fade left two offset copies of the same layout visible
   at once, which read as jitter. Transitions, not keyframes, let a switch that
   lands mid-fade retarget from the current opacity instead of restarting. */
export function MegaMenuPanel({ menus, menu, onClose, left, width }: MegaMenuPanelProps) {
  return (
    <div className="absolute top-12 z-50 pt-2" style={{ left, width }}>
      <div className="glass-menu mega-menu-panel menu-enter relative overflow-hidden rounded-3xl border border-white/10 shadow-[0_1rem_2.5rem_rgba(0,0,0,0.4),inset_0_0_0_0.0625rem_rgba(255,255,255,0.05)]">
        {menus.map((item) => {
          const active = item.key === menu.key;

          return (
            <div
              key={item.key}
              aria-hidden={!active}
              inert={!active}
              className={cn(
                "mega-layer",
                active ? "relative opacity-100" : "pointer-events-none absolute inset-0 opacity-0",
              )}
            >
              <MegaMenuContent menu={item} active={active} onClose={onClose} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
