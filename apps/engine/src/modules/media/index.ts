import { SHARED_DOWNLOAD_URL_TTL_SECONDS } from "./constants";
import * as service from "./service";

/** Media assets: signed uploads checked on completion, and signed reads scoped to the owner. */
export const media = {
  deleteOwnedAsset: service.deleteOwnedAsset,
  getAsset: service.getAsset,
  getOwnedAssets: service.getOwnedAssets,
  getSharedAsset: service.getSharedAsset,
  getSharedAssets: service.getSharedAssets,
  getVisibleAsset: service.getVisibleAsset,
  getVisibleAssets: service.getVisibleAssets,
  registerOutput: service.registerOutput,
  runUploadSweeper: service.runUploadSweeper,
  sharedUrlTtlSeconds: SHARED_DOWNLOAD_URL_TTL_SECONDS,
};

export type { AspectRatio, AssetOrigin, AssetStatus, AssetView, MediaKind, OutputFile } from "./types";
