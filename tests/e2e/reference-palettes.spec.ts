import { expect, test } from "@playwright/test";

const path = "/research/figure-notes/collection/";

test("mobile visitors can narrow the collection and copy the source colors in a simulated view", async ({ page }) => {
  await page.route("https://track.fantasticjoe.com/**", route => route.fulfill({ body: "" }));
  await page.setViewportSize({ width: 360, height: 780 });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text: string) => { document.body.dataset.copied = text; } },
    });
  });
  await page.goto("/research/figure-notes/");
  await page.locator(`main a[href="${path}"]`).first().click();
  await expect(page).toHaveURL(new RegExp(path + "$"));
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(150);
  await page.getByLabel("Collection batch").selectOption("1");
  await expect(cards).toHaveCount(50);
  await page.getByLabel("Color intensity").selectOption("low");
  await expect(cards).toHaveCount(17);
  await page.getByLabel("Color intensity").selectOption("muted");
  await expect(cards).toHaveCount(3);
  await expect(cards.filter({ hasText: "Wisteria" })).toHaveCount(1);
  await page.getByRole("button", { name: "Reset filters" }).click();
  await page.getByLabel("Research use").selectOption("clinical");
  await page.getByLabel("Scale type").selectOption("categorical");
  await page.getByLabel("Color count").selectOption("2");
  await page.getByRole("searchbox").fill("0f91c0");
  await expect(cards).toHaveCount(1);
  await page.getByLabel("Preview").selectOption("grayscale");
  await expect(cards.locator("[data-color]").first()).not.toHaveCSS("background-color", "rgb(15, 145, 192)");
  await cards.getByRole("button", { name: /Copy HEX/ }).click();
  await expect(page.locator("body")).toHaveAttribute("data-copied", "#0F91C0, #E17425");
  await cards.locator("summary").click();
  await expect(cards.getByRole("link", { name: /Nature原刊/ })).toHaveAttribute("href", /\/explore\/6adc31050000000033030467$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.getByRole("searchbox").fill("missing swatches");
  await expect(cards).toHaveCount(0);
  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(cards).toHaveCount(150);
  await expect(page.getByLabel("Collection batch")).toHaveValue("all");
  await expect(page).toHaveURL(new RegExp(path + "$"));
});

test("a shared batch link scopes filters and the three downloads", async ({ page }) => {
  await page.goto(path + "?batch=2");
  const cards = page.getByRole("article");
  const batch = page.getByLabel("Collection batch");
  await expect(batch).toHaveValue("2");
  await expect(cards).toHaveCount(50);
  for (const file of ["palettes.json", "palettes.csv", "swatches.svg"]) {
    await expect(page.locator(`a[download][href="${path}batch-2/${file}"]`)).toHaveCount(1);
  }
  const source = page.getByLabel("Source type");
  const intensity = page.getByLabel("Color intensity");
  await intensity.selectOption("low");
  await expect(cards).toHaveCount(47);
  await intensity.selectOption("muted");
  await expect(cards).toHaveCount(16);
  await intensity.selectOption("all");
  await source.selectOption("design");
  await expect(cards).toHaveCount(40);
  await source.selectOption("research");
  await expect(cards).toHaveCount(10);
  await page.getByRole("searchbox").fill("研数有方");
  await expect(cards).toHaveCount(2);
  await expect(page.locator("#export-count")).toContainText("50 palettes");
  await page.getByRole("searchbox").clear();
  await batch.selectOption("1");
  await expect(page).toHaveURL(/\?batch=1$/);
  await expect(page.getByRole("link", { name: "CSV" })).toHaveAttribute("href", path + "batch-1/palettes.csv");
  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(cards).toHaveCount(150);
  await expect(page.getByRole("link", { name: "CSV" })).toHaveAttribute("href", path + "palettes.csv");
});

test("printed values and note links remain available without scripts", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto(path);
  const card = page.locator("#lake-and-copper");
  await expect(card.locator("code")).toBeVisible();
  await card.locator("summary").click();
  await expect(card.locator("a[href^='https://www.xiaohongshu.com/explore/']")).toBeVisible();
  const paper = page.locator("#endometrial-cell-states");
  await expect(paper.locator("code")).toContainText("#196C95");
  await expect(paper.locator("[data-clusters]")).toBeHidden();
  await paper.locator("[data-checks] summary").click();
  await expect(paper.getByRole("link", { name: /Open PDF/ })).toHaveAttribute("href", /#page=3$/);
  await page.close();
});

test("paper figures support large UMAP searches, numbered point previews and original HEX copies", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text: string) => { document.body.dataset.copied = text; } },
    });
  });
  await page.goto(path + "?batch=3");
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(50);
  await expect(page.getByRole("link", { name: "CSV" })).toHaveAttribute("href", path + "batch-3/palettes.csv");
  await page.getByLabel("UMAP only").check();
  await expect(cards).toHaveCount(27);
  await page.getByLabel("Color count").selectOption("20+");
  await expect(cards).toHaveCount(4);
  await expect(page).toHaveURL(/batch=3&umap=1&min=20$/);
  await page.reload();
  await expect(cards).toHaveCount(4);
  await page.getByLabel("Color count").selectOption("30+");
  await expect(cards).toHaveCount(2);
  await page.getByRole("searchbox").fill("10.1038/s41588-024-01873-w");
  await expect(cards).toHaveCount(1);
  await expect(cards.locator("[data-color]")).toHaveCount(36);
  await cards.getByText("Preview 36 groups").click();
  const canvas = cards.locator("canvas");
  await expect(canvas).toBeVisible();
  const bitmap = async () => canvas.evaluate((c: HTMLCanvasElement) => c.toDataURL());
  const original = await bitmap();
  await page.getByLabel("Preview", { exact: true }).selectOption("grayscale");
  expect(await bitmap()).not.toEqual(original);
  await cards.getByRole("button", { name: /Copy HEX/ }).click();
  await expect(page.locator("body")).toHaveAttribute("data-copied", (await cards.locator("code").textContent())!);
  await cards.locator("[data-checks] summary").click();
  await expect(cards.getByText("Closest pair")).toBeVisible();
  await expect(cards.getByText(/#D1D3D4 and #DCDDDE/).first()).toBeVisible();
  await expect(cards.getByRole("link", { name: /Open PDF/ })).toHaveAttribute("href", /PMC11387200\.1\.pdf#page=3$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(page).toHaveURL(new RegExp(path + "$"));
  await expect(cards).toHaveCount(150);
  await page.getByLabel("Source type").selectOption("paper");
  await expect(cards).toHaveCount(50);
});
