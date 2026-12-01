import * as service from "./service";

/** Seeded static site configuration (nav, sidebar, footer, media grids) with hydrated shared assets. */
export const site = {
  getEntries: service.getEntries,
  getEntry: service.getEntry,
};

export type { SiteAsset, SiteEntriesResponse, SiteEntry, SiteEntryResponse } from "./types";
