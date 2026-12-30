/**
 * Browser-local favorites: palette ids stored in localStorage, kept in sync
 * across islands on the same page via a custom event (and across tabs via the
 * native storage event). Shared collections are encoded in a URL parameter.
 */

const STORAGE_KEY = "scipalette:favorites";
const CHANGE_EVENT = "scipalette:favorites-changed";
const ID_PATTERN = /^sp-[0-9a-z]+$/;

function validIds(values: unknown[]): string[] {
  return [...new Set(values.filter((id): id is string => typeof id === "string" && ID_PATTERN.test(id)))];
}

export function getFavoriteIds(): string[] {
  try {
    if (typeof window === "undefined") return [];
    // Even reading the localStorage property can throw when persistence is blocked.
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? validIds(parsed) : [];
  } catch {
    return [];
  }
}

function writeFavoriteIds(ids: string[]): boolean {
  try {
    if (typeof window === "undefined") return false;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
    return true;
  } catch {
    return false;
  }
}

export function isFavorite(id: string): boolean {
  return getFavoriteIds().includes(id);
}

/** Returns the persisted state, even when storage rejects the write. */
export function toggleFavorite(id: string): boolean {
  if (!ID_PATTERN.test(id)) return false;
  const ids = getFavoriteIds();
  const active = ids.includes(id);
  const next = active ? ids.filter(item => item !== id) : [...ids, id];
  return writeFavoriteIds(next) ? !active : active;
}

export function addFavorites(newIds: string[]): void {
  writeFavoriteIds(validIds([...getFavoriteIds(), ...newIds]));
}

export function clearFavorites(): void {
  writeFavoriteIds([]);
}

/** Subscribe to favorite changes from this tab or another; returns an unsubscriber. */
export function subscribeFavorites(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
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
