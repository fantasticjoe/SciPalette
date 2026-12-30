import { expect, test } from "@playwright/test";

const path = "/research/figure-studies/";
const muted = "/research/muted-journals/";

test.describe("static gallery", () => {
  test.use({ javaScriptEnabled: false });
  test("all colors and exports are usable without JavaScript", async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("#study-controls")).toBeHidden();
    await expect(page.locator("[data-copy]:visible")).toHaveCount(0);
    await expect(page.locator("[data-study] code:visible")).toHaveCount(30);
    await expect(page.locator("[data-study] code").first()).toHaveText("#411A5B, #A67418");
    await expect(page.getByRole("link", { name: "CSV", exact: true })).toBeVisible();
    await expect(page.locator(".study-plot svg:visible")).toHaveCount(30);
  });
});

test.beforeEach(async ({ page }) => {
  await page.route("https://track.fantasticjoe.com/**", route => route.fulfill({ body: "" }));
});

test("the strip and plot switch together, and copying keeps the original group order", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text: string) => { document.body.dataset.copied = text; } },
    });
  });
  await page.goto(path);
  const mode = page.getByRole("combobox", { name: "Preview" });
  const use = page.getByRole("combobox", { name: "Research use" });
  const card = page.getByRole("article", { name: "Mulberry & jade" });
  const chip = card.locator("[data-color]").first();
  await expect(card.locator("code")).toBeHidden();
  const stroke = card.locator(".study-plot path[stroke]").first();
  await use.selectOption("survival");
  await expect(page.getByRole("article")).toHaveCount(3);
  await expect(chip).toHaveCSS("background-color", "rgb(82, 4, 33)");
  for (const value of ["protanopia", "deuteranopia", "tritanopia", "grayscale"]) {
    await mode.selectOption(value);
    const color = await chip.evaluate(el => getComputedStyle(el).backgroundColor);
    expect(color).not.toBe("rgb(82, 4, 33)");
    await expect(stroke).toHaveCSS("stroke", color);
    if (value === "grayscale") expect(new Set(color.match(/\d+/g)).size).toBe(1);
  }
  await card.getByRole("button", { name: /Copy HEX/ }).click();
  await expect(card.getByRole("status")).toHaveText("Copied");
  await expect(page.locator("body")).toHaveAttribute("data-copied", "#520421, #009495");
  await mode.selectOption("normal");
  await expect(stroke).toHaveCSS("stroke", "rgb(82, 4, 33)");
  await use.selectOption("print");
  await expect(page.getByRole("article")).toHaveCount(6);
  await expect(page.locator("#study-count")).toHaveText("6 palettes");
  await page.getByLabel("Show plots").uncheck();
  await expect(page.locator(".study-plot:visible")).toHaveCount(0);
  await expect(chip).toBeVisible();
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Swatch sheet" }).click();
  expect((await download).suggestedFilename()).toBe("SciPalette-Figure-Studies.svg");
});

for (const gallery of [path, muted]) {
  test(`${gallery} renders every swatch and uses task-specific marks`, async ({ page }) => {
    await page.goto(gallery);
    const plots = page.locator(".study-plot svg");
    await expect(plots).toHaveCount(30);
    const missing = await page.locator("[data-study]").evaluateAll(cards => cards.flatMap(card => {
      const chart = card.querySelector(".study-plot")!.innerHTML;
      return [...card.querySelectorAll("[data-color]")].flatMap((_, i) =>
        chart.includes(`var(--swatch-${i})`) ? [] : [card.id + " " + card.querySelector("h3")?.textContent + " " + i]);
    }));
    expect(missing).toEqual([]);
    await expect(page.locator("#spatial .study-plot svg[aria-label*=Spatial]")).toHaveCount(2);
    await expect(page.locator("#imaging .study-plot svg[aria-label*=Segmented]")).toHaveCount(2);
    await expect(page.locator("#association .study-plot svg[aria-label*=Estimates]")).toHaveCount(1);
    // The first line of each time series is solid.
    await expect(page.locator("#time-series .study-plot path[stroke-dasharray]")).toHaveCount(6);
    const clusters = await page.locator("#single-cell [data-color]").count();
    await expect(page.locator("#single-cell .study-plot [data-cluster-label]")).toHaveCount(clusters);
    await expect(page.locator("#differential .study-plot [data-cutoffs]")).toHaveCount(2);
  });
}

test("Muted Journals keeps original HEX values in grayscale and links to the matching library source", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto(muted);
  await expect(page.getByRole("heading", { name: "Muted Journals", exact: true })).toBeVisible();
  await expect(page.locator("#study-count")).toHaveText("30 palettes");
  await page.locator("#study-use").selectOption("print");
  await expect(page.getByRole("article")).toHaveCount(8);
  await page.getByLabel("Show HEX").check();
  await page.getByLabel("Show plots").uncheck();
  await page.locator("#study-mode").selectOption("grayscale");
  const card = page.getByRole("article", { name: "Slate & clay" });
  await expect(card.locator("[data-color]").first()).not.toHaveCSS("background-color", "rgb(50, 64, 91)");
  await expect(card.locator("code")).toBeVisible();
  await expect(card.locator("code")).toHaveText("#32405B, #9D7368");
  await page.locator("#study-use").selectOption("all");
  await expect(page.locator("[data-study] code:visible")).toHaveCount(30);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Swatch sheet" }).click();
  expect((await download).suggestedFilename()).toBe("SciPalette-Muted-Journals.svg");
  await page.getByRole("link", { name: /Filter these palettes/ }).click();
  await expect(page.getByRole("combobox", { name: "Source" })).toHaveValue("muted-journals");
  await expect(page.locator("h2[aria-live]")).toContainText("30 matching");
});

test("small screens offer a manual clipboard fallback and a persistent source filter", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: undefined });
  });
  await page.goto(path);
  await page.getByRole("combobox", { name: "Research use" }).selectOption("single-cell");
  const card = page.getByRole("article", { name: "Cell labels on charcoal" });
  await card.getByRole("button", { name: /Copy HEX/ }).click();
  await expect(card.locator("code")).toBeVisible();
  await expect(card.locator("code")).toContainText("#00D7FF, #C64F6F");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.getByRole("link", { name: /Filter these palettes/ }).click();
  const source = page.getByRole("combobox", { name: "Source" });
  await expect(source).toHaveValue("figure-studies");
  await expect(page.locator("h2[aria-live]")).toContainText("30 matching");
  await page.getByLabel("Journal styles").check();
  await page.reload();
  await expect(source).toHaveValue("figure-studies");
  await expect(page.locator("h2[aria-live]")).toContainText("12 matching");
  await source.selectOption("all");
  expect(new URL(page.url()).searchParams.has("source")).toBe(false);
  await expect(page.locator("h2[aria-live]")).toContainText("110 matching");
});
