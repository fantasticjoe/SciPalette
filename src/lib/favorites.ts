/**
 * Browser-local favorites: palette ids stored in localStorage, kept in sync
 * across islands on the same page via a custom event (and across tabs via the
 * native storage event). Shared collections are encoded in a URL parameter.
 */

const STORAGE_KEY = "scipalette:favorites";
const CHANGE_EVENT = "scipalette:favorites-changed";
const ID_PATTERN = /^sp-[0-9a-z]+$/;

function hasStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function getFavoriteIds(): string[] {
  if (!hasStorage()) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string" && ID_PATTERN.test(id)) : [];
  } catch {
    return [];
  }
}

function writeFavoriteIds(ids: string[]): void {
  if (!hasStorage()) {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
  } catch {
    // Storage full or blocked (private mode) — favorites silently unavailable.
  }
}

export function isFavorite(id: string): boolean {
  return getFavoriteIds().includes(id);
}

/** Toggles a palette and returns whether it is a favorite afterwards. */
export function toggleFavorite(id: string): boolean {
  const ids = getFavoriteIds();
  const index = ids.indexOf(id);
  if (index >= 0) {
    ids.splice(index, 1);
    writeFavoriteIds(ids);
    return false;
  }
  ids.push(id);
  writeFavoriteIds(ids);
  return true;
}

export function addFavorites(newIds: string[]): void {
  const ids = getFavoriteIds();
  const merged = [...ids, ...newIds.filter((id) => ID_PATTERN.test(id) && !ids.includes(id))];
  writeFavoriteIds(merged);
}

/** Subscribe to favorite changes from this tab or another; returns an unsubscriber. */
export function subscribeFavorites(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

/** Serialize ids for a shareable /favorites/?ids=... link. */
export function encodeShareIds(ids: string[]): string {
  return ids
    .filter((id) => ID_PATTERN.test(id))
    .map((id) => id.replace(/^sp-/, ""))
    .join(".");
}

export function decodeShareIds(param: string | null): string[] {
  if (!param) {
    return [];
  }
  const seen = new Set<string>();
  const ids: string[] = [];
  for (const token of param.split(".")) {
    const id = `sp-${token}`;
    if (token && ID_PATTERN.test(id) && !seen.has(id)) {
      seen.add(id);
      ids.push(id);
    }
  }
  return ids;
}
