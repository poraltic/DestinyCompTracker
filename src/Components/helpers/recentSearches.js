// Remembers the last few Bungie IDs that matched a real account, so returning
// users can pick them from the search box instead of retyping name#1234.

export const RECENT_SEARCHES_KEY = "dct.recentBungieIds";
export const MAX_RECENT_SEARCHES = 5;

/** Newest first, no duplicates (Bungie names are case-insensitive), capped. */
export function addRecentSearch(list, bungieId, max = MAX_RECENT_SEARCHES) {
  const id = bungieId.trim();
  if (!id) {
    return list;
  }
  const rest = list.filter((item) => item.toLowerCase() !== id.toLowerCase());
  return [id, ...rest].slice(0, max);
}

/** Reads the saved list, ignoring storage that is blocked or holds bad data. */
export function loadRecentSearches(storage = globalThis.localStorage) {
  try {
    const parsed = JSON.parse(storage?.getItem(RECENT_SEARCHES_KEY) ?? "[]");
    return Array.isArray(parsed)
      ? parsed.filter((item) => typeof item === "string").slice(0, MAX_RECENT_SEARCHES)
      : [];
  } catch {
    return [];
  }
}

export function saveRecentSearches(list, storage = globalThis.localStorage) {
  try {
    storage?.setItem(RECENT_SEARCHES_KEY, JSON.stringify(list));
  } catch {
    // Private browsing or a full quota: the feature just stays off.
  }
}
