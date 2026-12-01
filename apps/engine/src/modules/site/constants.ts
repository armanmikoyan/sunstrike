export const SITE_KEY_PATTERN = /^[a-z0-9]+(?:[._-][a-z0-9]+)*$/;

export const MAX_SITE_KEY_LENGTH = 80;

export const SITE_ERRORS = {
  notFound: "Site entry not found.",
  invalidKeys: "keys must be a comma-separated list of valid entry keys.",
} as const;
