export const RECENTLY_VIEWED_KEY = "velore:recently-viewed:v1";
export const RECENTLY_VIEWED_LIMIT = 6;

/** Moves `id` to the front of the list, removing duplicates and capping the length. */
export function pushRecentlyViewed(current: string[], id: string): string[] {
  return [id, ...current.filter((existing) => existing !== id)].slice(0, RECENTLY_VIEWED_LIMIT);
}
