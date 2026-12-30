import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

test.beforeEach(async ({ page }) => {
  await page.route("https://track.fantasticjoe.com/**", route => route.fulfill({ body: "" }));
});

test("the home page shuffles swatches and links without loading React", async ({ page }) => {
  await page.goto("/");
  const specimen = page.locator("#specimen");
  const link = specimen.getByRole("link").first();
  const before = await link.getAttribute("href");
  await specimen.getByRole("button", { name: "Shuffle" }).click();
  await expect(link).not.toHaveAttribute("href", before!);
  const next = await link.innerText();
  await expect(page.locator("astro-island")).toHaveCount(0);
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(page.locator("body")).toHaveCSS("color", "rgb(23, 23, 23)");
  await expect(page.getByRole("link", { name: "Explore Palettes" })).toHaveCSS("background-color", "rgb(47, 83, 68)");
  await link.click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(next);
});

test("a survival recommendation exports the original swatches after simulation", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text: string) => { document.body.dataset.copied = text; } },
    });
  });
  await page.goto("/recommend/");
  await page.getByRole("button", { name: "Survival curves" }).click();
  await expect(page.getByLabel("Research use")).toHaveValue("survival");
  await expect(page.getByLabel("Journal styles only")).toBeChecked();
  await expect(page.getByRole("article")).toHaveCount(3);
  await expect(page.getByRole("article").filter({ hasText: "Four survival curves" })).toBeVisible();
  await expect(page.getByRole("article").filter({ hasText: "Ink & lichen" })).toBeVisible();
  await page.getByLabel("Research intent").fill("NEJM survival curves");
  await page.getByRole("article").filter({ hasText: "NEJM" }).getByRole("link").click();
  const preview = page.getByRole("button", { name: "Protanopia", exact: true });
  await preview.scrollIntoViewIfNeeded();
  await expect(page.locator("astro-island[component-url*=ColorVisionPreview]")).not.toHaveAttribute("ssr", "");
  await preview.click();
  await expect(preview).toHaveAttribute("aria-pressed", "true");
  const code = page.locator("astro-island[component-url*=CodeExport]");
  const python = code.getByRole("button", { name: "Python", exact: true });
  await python.scrollIntoViewIfNeeded();
  await expect(code).not.toHaveAttribute("ssr", "");
  await python.click();
  await code.getByRole("button", { name: "Copy", exact: true }).click();
  await expect(page.locator("body")).toHaveAttribute("data-copied", /palette = \["#003C69", "#D56937"\]/);
  const pending = page.waitForEvent("download");
  await code.getByRole("button", { name: "Download ASE" }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe("nejm-style-survival-curves.ase");
  const ase = await readFile(await download.path());
  expect(ase.subarray(0, 4).toString()).toBe("ASEF");
  expect(ase.readUInt32BE(8)).toBe(4);
});

test("research filters survive reload and clear without losing unrelated parameters", async ({ page }) => {
  await page.goto("/palettes/?journal=1&ref=home");
  const journal = page.getByLabel("Journal styles");
  await expect(journal).toBeChecked();
  await page.getByLabel("Research use").selectOption("survival");
  await page.getByLabel("Colorblind-safe only").check();
  await expect(page.getByRole("article").filter({ hasText: "NEJM" })).toHaveCount(1);
  await page.reload();
  await expect(page.getByLabel("Research use")).toHaveValue("survival");
  await expect(page.getByLabel("Colorblind-safe only")).toBeChecked();
  await page.getByRole("button", { name: "Clear", exact: true }).click();
  await expect(page).toHaveURL(/\/palettes\/\?ref=home$/);
  await expect(journal).not.toBeChecked();
  const initial = await page.getByRole("article").count();
  await page.getByRole("button", { name: "Show more palettes" }).click();
  await expect(page.getByRole("article")).toHaveCount(initial * 2);
  await page.getByRole("searchbox").fill("no matching palette 978510");
  await expect(page.getByText("No matching palettes", { exact: true })).toBeVisible();
});

test("favorites persist across pages and denied clipboard access is reported", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: () => Promise.reject(new Error("Access denied")) },
    });
  });
  await page.goto("/palettes/?scenario=survival");
  const card = page.getByRole("article").filter({ hasText: "NEJM" });
  await card.getByRole("button", { name: "Copy", exact: true }).click();
  await expect(card.getByText("Copy failed")).toBeVisible();
  await card.getByRole("button", { name: "Add to favorites" }).click();
  await card.getByRole("link", { name: "View Details" }).click();
  await expect(page.getByRole("button", { name: "Saved", exact: true })).toHaveAttribute("aria-pressed", "true");
  const mode = page.getByRole("button", { name: "Deuteranopia" });
  await mode.scrollIntoViewIfNeeded();
  await expect(page.locator("astro-island[component-url*=ColorVisionPreview]")).not.toHaveAttribute("ssr", "");
  await mode.click();
  await expect(mode).toHaveAttribute("aria-pressed", "true");
  await page.goto("/favorites/");
  await expect(page.getByRole("article")).toHaveCount(1);
  await page.getByRole("button", { name: "Remove from favorites" }).click();
  await expect(page.getByText("No favorites yet")).toBeVisible();
});

test("navigation, tool pages and a long palette name fit narrow screens", async ({ page }) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");
  const menu = page.getByLabel("Mobile navigation");
  await menu.click();
  await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Palettes", exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  const desktop = page.getByLabel("Resources menu");
  for (const width of [768, 899, 900, 1024]) {
    await page.setViewportSize({ width, height: 780 });
    await expect(menu).toBeVisible({ visible: width < 900 });
    await expect(desktop).toBeVisible({ visible: width >= 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({ width: 360, height: 780 });
  const routes = await page.locator("footer nav a").evaluateAll(links => links.map(a => a.getAttribute("href")!));
  const catalog = await (await page.request.get("/palettes/catalog.json")).json();
  const longest = catalog.palettes.sort((a: {name:string}, b: {name:string}) => b.name.length - a.name.length)[0];
  const overflow: { path: string; elements: string[] }[] = [];
  for (const path of ["/", ...routes, longest.url]) {
    await page.goto(path);
    await expect(page.locator("main h1")).toBeVisible();
    const elements = await page.evaluate(() => {
      if (document.documentElement.scrollWidth <= innerWidth + 1) return [];
      return [...document.querySelectorAll("body *")]
        .filter(el => el.getBoundingClientRect().right > innerWidth + 1)
        .map(el => el.outerHTML.slice(0, 100)).slice(0, 4);
    });
    if (elements.length) overflow.push({ path, elements });
  }
  expect(overflow).toEqual([]);
});
