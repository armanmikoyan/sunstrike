import type { MediaItem } from "@/components/media-card/types";
import type { ModelOption } from "@/components/studio/types";

export type HomeMediaTileProps = {
  item: MediaItem;
  label?: string;
  className?: string;
  showCost?: boolean;
  /** Stream the lighter wall encode, which the hero has cached. */
  compact?: boolean;
  /** Force one ratio so every tile in a section keeps the rows aligned. `null` lets the grid row set the height. */
  ratio?: string | null;
  /** Show the ratio and medium labels over the tile. */
  showBadges?: boolean;
};

export type HomeSectionProps = {
  items?: MediaItem[];
};

export type HomePricingProps = {
  items?: MediaItem[];
  pricingPoints?: string[];
};

export type HomeHeroProps = {
  wallColumns?: MediaItem[][];
  models?: ModelOption[];
};

export type HomeProps = {
  wallColumns?: MediaItem[][];
  imageItems?: MediaItem[];
  videoItems?: MediaItem[];
  pricingItems?: MediaItem[];
  pricingPoints?: string[];
  models?: ModelOption[];
};
