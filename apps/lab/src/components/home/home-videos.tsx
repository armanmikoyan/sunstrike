import { SectionHeader } from "@/components/section-header";
import { SectionMore } from "@/components/section-more";
import { HOME_COPY, VIDEO_GRID_CELLS } from "./constants";
import { HomeMediaTile } from "./home-media-tile";
import type { HomeSectionProps } from "./types";

export function HomeVideos({ items = [] }: HomeSectionProps) {
  const cells = items.slice(0, VIDEO_GRID_CELLS.length);

  return (
    <section className="border-t border-border/70">
      <div className="w-full px-5 pt-16">
        <SectionHeader
          title={
            <>
              {HOME_COPY.videos.titleBefore}
              {HOME_COPY.videos.titleAccent}
              {HOME_COPY.videos.titleAfter}
            </>
          }
          size="display"
          description={HOME_COPY.videos.description}
          className="mb-6"
        />

        <div className="relative">
          <div className="overflow-hidden lg:aspect-16/9 lg:max-h-[60rem] lg:w-full">
            <div className="grid grid-cols-2 auto-rows-[9rem] gap-2 lg:h-[190.909%] lg:auto-rows-auto lg:grid-cols-8 lg:grid-rows-21">
              {cells.map((item, index) => (
                <HomeMediaTile
                  key={`${item.id}-${index}`}
                  item={item}
                  ratio={null}
                  compact
                  className={`h-full ${VIDEO_GRID_CELLS[index]}`}
                />
              ))}
            </div>
          </div>
          <SectionMore href="/explore" label={HOME_COPY.videos.action} />
        </div>
      </div>
    </section>
  );
}
