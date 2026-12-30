import { expect, test } from "@playwright/test";

const path = "/research/figure-notes/";

test("source strips and designs simulate together while copy preserves the redesigned colors", async ({ page }) => {
  await page.route("https://track.fantasticjoe.com/**", route => route.fulfill({ body: "" }));
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text: string) => { document.body.dataset.copied = text; } },
    });
  });
  await page.goto(path);
  const group = page.locator("#water-trio");
  await expect(page.locator("[data-note]")).toHaveCount(5);
  await expect(page.locator(".study-plot svg")).toHaveCount(10);
  await expect(page.locator("[data-reference] a[href^='https://doi.org/']")).toHaveCount(3);
  const source = group.locator("[data-reference-color]").first();
  const card = page.getByRole("article", { name: "Gauge stations" });
  await expect(source).toHaveCSS("background-color", "rgb(70, 131, 180)");
  await expect(group.locator("[data-reference] code")).toBeHidden();
  await page.getByLabel("Show HEX").check();
  await expect(group.locator("[data-reference] code")).toBeVisible();
  await page.locator("#study-mode").selectOption("grayscale");
  await expect(source).not.toHaveCSS("background-color", "rgb(70, 131, 180)");
  await expect(group.locator("[data-reference] code")).toHaveText("#4683B4, #67B3AD, #F3AF44");
  await expect(card.locator("[data-color]").first()).not.toHaveCSS("background-color", "rgb(24, 37, 83)");
  await card.getByRole("button", { name: /Copy HEX/ }).click();
  await expect(page.locator("body")).toHaveAttribute("data-copied", "#182553, #1F5E58, #AB8748");
  await page.locator("#study-use").selectOption("print");
  await expect(page.getByRole("article")).toHaveCount(2);
  await expect(page.locator("[data-reference]:visible")).toHaveCount(2);
  await page.locator("#study-use").selectOption("imaging");
  await expect(page.locator("#study-count")).toHaveText("1 palette");
  await expect(page.locator(".study-plot svg[aria-label*=Segmented]:visible")).toHaveCount(1);
});

test("on mobile the guide, Chinese guidance, detail page and library source stay connected", async ({ page }) => {
  await page.route("https://track.fantasticjoe.com/**", route => route.fulfill({ body: "" }));
  await page.setViewportSize({ width: 360, height: 784 });
  await page.goto("/research/");
  await page.getByRole("link", { name: /Figure Notes from Xiaohongshu/ }).click();
  await page.getByLabel("Show HEX").check();
  await page.locator("#water-trio summary").click();
  await expect(page.getByText(/蓝、青、黄在多个面板/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.locator("#study-use").selectOption("single-cell");
  await expect(page.locator("[data-note]:visible")).toHaveCount(2);
  await page.getByRole("link", { name: "Mint lineages" }).click();
  await page.getByRole("link", { name: "Compare with the source swatches" }).click();
  await expect(page).toHaveURL(/figure-notes\/#mint-blue$/);
  await page.getByRole("link", { name: /Filter these palettes/ }).click();
  await expect(page.getByRole("combobox", { name: "Source" })).toHaveValue("figure-notes");
  await expect(page.locator("h2[aria-live]")).toContainText("10 matching");
  await page.getByRole("combobox", { name: "Source" }).selectOption("all");
  await page.getByRole("searchbox").fill("小红书");
  await expect(page.locator("h2[aria-live]")).toContainText("10 matching");
});
