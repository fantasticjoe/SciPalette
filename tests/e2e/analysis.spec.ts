import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("https://track.fantasticjoe.com/**", route => route.fulfill({ body: "" }));
});

test("preference estimates, intervals and explanatory counts update together", async ({ page }) => {
  await page.goto("/analysis/");
  const study = page.locator("#choices");
  const first = study.locator("[data-row]").first();
  await expect(first).toContainText("54.2%");
  await expect(first).toContainText("12,142 of 22,415");
  await study.getByLabel("Set size").selectOption("10");
  await expect(study.locator("[data-summary]")).toHaveText("1,703 choices · 346 sessions");
  await expect(first).toContainText("905 of 1,703");
  await expect(study.locator("[data-cross]")).toContainText("649 comparisons");
  await expect(study.locator("[data-matched]")).toContainText("673 comparisons");
  await study.getByLabel("Weighting").selectOption("sessions");
  await expect(first).toContainText("55.4%");
  await expect(first).toContainText("95% interval");
  const whisker = first.locator(".ruler span");
  expect((await whisker.boundingBox())!.width).toBeGreaterThan(5);
  await study.getByLabel("Set size").selectOption("all");
  await expect(first).toContainText("53.8%");
  await expect(study.locator("[data-note]")).toContainText("Each session");
  await study.getByLabel("Weighting").selectOption("choices");
  await expect(first).toContainText("12,142 of 22,415");
  expect((await whisker.boundingBox())!.width).toBe(0);
});

test("cluster highlights and library filters agree with the published profiles", async ({ page }) => {
  await page.goto("/analysis/#clusters");
  const profiles: { id: string; cluster: string; status: string }[] = await (await page.request.get("/analysis/profiles.json")).json();
  const wide = profiles.filter(p => p.cluster === "wide");
  const map = page.locator("#clusters");
  await map.getByRole("button", {name: "Wide tonal range"}).click();
  await expect(map.locator("[data-group].dimmed")).toHaveCount(2);
  await expect(map.locator("[data-group]:not(.dimmed) [data-point]")).toHaveCount(wide.length);
  await expect(map.locator("[data-map-caption]")).toContainText(`${wide.length} highlighted`);
  await map.getByRole("button", { name: "All", exact: true }).click();
  await expect(map.locator(".dimmed")).toHaveCount(0);
  await map.locator('a[href*="profile=wide"]').click();
  await expect(page.getByLabel("Color profile")).toHaveValue("wide");
  await expect(page.locator("h2[aria-live]")).toContainText(`${wide.length} matching`);
  await page.getByLabel("All figure checks met").check();
  await page.reload();
  const clear = wide.filter(p => p.status === "clear");
  await expect(page.locator("h2[aria-live]")).toContainText(`${clear.length} matching`);
  await page.getByRole("article").first().getByRole("link", { name: "View Details" }).click();
  expect(clear.some(item => page.url().endsWith("/" + item.id + "/"))).toBeTruthy();
  await expect(page.locator("#quality")).toContainText("checks met");
});

test("the checker preserves repeats, applies the intended scale and keeps input private", async ({ page }) => {
  const errors: string[] = [];
  const leaked: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("request", request => {
    if (/FFDE8C/i.test(request.url() + request.postData())) leaked.push(request.url());
  });
  await page.goto("/checker/");
  await expect(page.locator("astro-island[component-url*=PaletteChecker]")).not.toHaveAttribute("ssr", "");
  const paste = page.getByLabel("Paste colors");
  const report = page.locator("#quality");
  await paste.fill("#FFDE8C, #88E0FF, #ffde8c");
  await expect(report).toContainText("2 of 3");
  await expect(report).toContainText("A color occurs more than once");
  await report.getByText("Color profile", {exact: false}).click();
  await expect(report.getByText("Chroma SD", {exact: true})).toBeVisible();
  const profileLink = report.locator('a[href*="/palettes/?profile="]');
  await expect(profileLink).toHaveCount(1);
  await paste.fill("#FFDE8C, #88E0FF");
  await expect(report).toContainText("lowest contrast on #FFFFFF");
  await page.getByLabel("Figure background").selectOption("dark");
  await expect(report).not.toContainText("lowest contrast");
  await paste.fill("#00000080 #FFDE8C");
  await expect(page.getByText("Transparent colors are blended", {exact: false})).toContainText("#171717");
  await expect(page.getByRole("img", {name: "#0B0B0B"})).toBeVisible();
  await paste.fill("#ABC ".repeat(41));
  await expect(page.getByText(/Only the first 40 colors/)).toBeVisible();
  await paste.fill("#FFDE8C, #88E0FF");
  await page.getByLabel("Scale type").selectOption("diverging");
  await expect(page.getByText(/at least three hex colors/)).toBeVisible();
  await paste.fill("#023355 #88CCDD #F8F8F8 #FFBB66 #8A1704");
  await expect(report.getByRole("img")).toBeVisible();
  await expect(report).toContainText("Wing balance");
  await expect(report).toContainText("Lightness range");
  await page.getByLabel("Scale type").selectOption("sequential");
  await expect(report).toContainText("Keep lightness moving one way");
  await expect(report).not.toContainText("Wing balance");
  await expect(page.getByText("Similar sequential palettes by color distance.")).toBeVisible();
  await page.getByRole("button", {name: "Clear", exact: true}).click();
  await expect(report).toHaveCount(0);
  expect(errors).toEqual([]);
  expect(leaked).toEqual([]);
});

test("mobile checker keeps populated results, profile details and alternatives inside the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/checker/");
  await expect(page.locator("astro-island[component-url*=PaletteChecker]")).not.toHaveAttribute("ssr", "");
  await page.getByRole("button", {name: "Try a sample"}).click();
  await expect(page.getByText("Similar categorical palettes by color distance.")).toBeVisible();
  const quality = page.locator("#quality");
  await quality.locator("summary").click();
  await expect(quality.getByText("Chroma SD", {exact: true})).toBeVisible();
  for (const width of [390, 320, 360, 768]) {
    await page.setViewportSize({ width, height: 844 });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({ width: 320, height: 780 });
  await page.getByLabel("Scale type").selectOption("sequential");
  await expect(quality.getByRole("img")).toBeVisible();
  await expect(page.getByText("Similar sequential palettes by color distance.")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
