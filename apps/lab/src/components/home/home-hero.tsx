import { PromptComposer } from "@/components/prompt-composer";
import { VideoWall } from "@/components/video-wall";
import type { HomeHeroProps } from "./types";

export function HomeHero({ wallColumns = [], models }: HomeHeroProps) {
  return (
    <section className="relative h-[calc(100svh-3rem)] min-h-130 overflow-hidden">
      <VideoWall columns={wallColumns} />
      <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-4 md:pb-5">
        <PromptComposer className="mx-auto max-w-190 text-left" models={models} />
      </div>
    </section>
  );
}
