import { NOT_FOUND_STATUS } from "./constants";

export function storageError(action: string, cause: unknown): Error {
  return new Error(`Storage could not ${action}`, { cause });
}

/** S3 reports a missing object on `HeadObject` as a bodiless 404. */
export function isNotFound(error: unknown): boolean {
  if (typeof error !== "object" || error === null || !("$metadata" in error)) return false;

  const metadata = error.$metadata as { httpStatusCode?: number } | undefined;

  return metadata?.httpStatusCode === NOT_FOUND_STATUS;
}
