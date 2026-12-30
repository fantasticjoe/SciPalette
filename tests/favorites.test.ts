import assert from "node:assert/strict";
import test from "node:test";
import { addFavorites, getFavoriteIds, toggleFavorite } from "../src/lib/favorites";

test("blocked local storage cannot crash the gallery or report a successful save", t => {
  Object.defineProperty(globalThis, "window", {
    value: { get localStorage() { throw new Error("Storage disabled"); } },
    configurable: true,
  });
  t.after(() => { Reflect.deleteProperty(globalThis, "window"); });
  assert.deepEqual(getFavoriteIds(), []);
  assert.equal(toggleFavorite("sp-one"), false);
});

test("shared imports remove invalid IDs and duplicates, even in a single batch", t => {
  let raw = "[]";
  const win = new EventTarget();
  Object.assign(win, { localStorage: {
    getItem: () => raw,
    setItem: (_key: string, value: string) => { raw = value; },
  } });
  Object.defineProperty(globalThis, "window", { value: win, configurable: true });
  t.after(() => { Reflect.deleteProperty(globalThis, "window"); });
  addFavorites(["sp-one", "bad", "sp-one", "sp-two"]);
  assert.deepEqual(getFavoriteIds(), ["sp-one", "sp-two"]);
  assert.equal(toggleFavorite("sp-one"), false);
  assert.deepEqual(getFavoriteIds(), ["sp-two"]);
});
