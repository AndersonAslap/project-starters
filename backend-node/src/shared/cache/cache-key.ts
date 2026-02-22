export const CacheKeys = {
  EXAMPLE_DATA: "EXAMPLE_DATA"
} as const;

export type CacheKey = typeof CacheKeys[keyof typeof CacheKeys];