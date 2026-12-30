import assert from "node:assert/strict";
import { parse } from "parse5";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(`dist/${path}`, "utf8");

test("shared styles use neutral surfaces and local fonts", () => {
  const css = readdirSync("dist/_astro")
    .filter(file => file.endsWith(".css"))
    .map(file => read(`_astro/${file}`))
    .join("");
  assert.ok(css.length > 0);
  assert.ok(/#4f6d5f/i.test(css), "preserve the cypress accent");
  assert.ok(!/fonts\.googleapis|Cormorant Garamond/i.test(css), "unexpected external font");
  assert.ok(!/#(?:f8f5ec|fbf9f2|dadcd6)\b/i.test(css), "legacy interface color");
});

test("the home page renders palette links without hydrating React or shipping full reports", () => {
  const home = read("index.html");
  assert.ok(home.includes('href="/palettes/sp-'));
  assert.ok(!home.includes("colorblindReport"));
  assert.ok(!home.includes("<astro-island"));
  assert.ok(Buffer.byteLength(home) < 150_000);
});

function indexElements(node, tags = new Map()) {
  if (node.tagName) {
    const elements = tags.get(node.tagName) ?? [];
    elements.push(node);
    tags.set(node.tagName, elements);
  }
  for (const child of node.childNodes ?? []) indexElements(child, tags);
  return tags;
}

function attr(element, name) {
  return element?.attrs.find(a => a.name === name)?.value;
}

test("every static page has a canonical URL, unique metadata and semantic landmarks", () => {
  const site = JSON.parse(readFileSync("package.json", "utf8")).homepage;
  const pages = readdirSync("dist", { recursive: true }).filter(file => file.endsWith("index.html"));
  const titles = new Set();
  const descriptions = new Set();
  const targets = new Set();
  for (const page of pages) {
    const tags = indexElements(parse(read(page)));
    for (const tag of ["a", "link", "img", "script"]) {
      for (const node of tags.get(tag) ?? []) {
        const href = attr(node, "href") ?? attr(node, "src");
        if (href?.startsWith("/")) targets.add(new URL(href, site).pathname);
      }
    }
    const link = tags.get("link")?.find(node => attr(node, "rel") === "canonical");
    const url = new URL(page.slice(0, -"index.html".length), site).href;
    assert.equal(attr(link, "href"), url, page);
    const meta = name => attr(tags.get("meta").find(n => (attr(n, "property") || attr(n, "name")) === name), "content");
    const title = tags.get("title")[0].childNodes[0].value;
    assert.equal(meta("og:url"), url, page);
    assert.equal(meta("og:title"), title, page);
    assert.equal(meta("og:description"), meta("description"), page);
    assert.ok(meta("description") && !descriptions.has(meta("description")), page);
    assert.ok(title && !titles.has(title), page);
    titles.add(title);
    descriptions.add(meta("description"));
    assert.equal(tags.get("h1")?.length, 1, page);
    assert.equal(tags.get("main")?.length, 1, page);
    const json = tags.get("script")?.find(n => attr(n, "type") === "application/ld+json");
    assert.equal(JSON.parse(json.childNodes[0].value).url, url, page);
    assert.equal(meta("twitter:card"), "summary_large_image");
    assert.ok(meta("og:image").startsWith(site) && existsSync("dist" + new URL(meta("og:image")).pathname));
    assert.equal(meta("robots")?.includes("noindex") ?? false, page === "favorites/index.html");
  }
  const missing = [...targets].filter(path => !existsSync(`dist${path}${path.endsWith("/") ? "index.html" : ""}`));
  assert.deepEqual(missing, [], "broken internal links and assets");
});

test("robots points at a sitemap listing every public page and palette exactly once", () => {
  const site = JSON.parse(readFileSync("package.json", "utf8")).homepage;
  assert.ok(existsSync("dist/sitemap.xml"));
  assert.ok(read("robots.txt").includes(`Sitemap: ${site}sitemap.xml`));
  const urls = Array.from(read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);
  const pages = readdirSync("dist", { recursive: true })
    .filter(file => file.endsWith("index.html") && file !== "favorites/index.html")
    .map(file => new URL(file.slice(0, -"index.html".length), site).href);
  assert.deepEqual(urls.sort(), pages.sort());
  const { palettes } = JSON.parse(read("palettes/catalog.json"));
  const published = new Set(urls);
  for (const palette of palettes) assert.ok(published.has(new URL(palette.url, site).href), palette.name);
});

test("palette library paginates its initial markup and includes a usable research filter", () => {
  const markup = read("palettes/index.html");
  assert.ok(Buffer.byteLength(markup) < 225_000);
  assert.match(markup, /Research use/);
  assert.match(markup, /Journal styles/);
  assert.match(markup, /All figure checks met/);
  assert.match(markup, /Show more palettes/);
});

test("analysis works without React and publishes aggregate results plus reproducible catalog measurements", () => {
  const html = read("analysis/index.html");
  const study = JSON.parse(read("analysis/study.json"));
  const catalog = JSON.parse(read("palettes/catalog.json")).palettes;
  const profiles = JSON.parse(read("analysis/profiles.json"));
  assert.ok(!html.includes("<astro-island"));
  assert.ok(Buffer.byteLength(html) < 180_000, "render a compact static plot");
  assert.match(html, /22,415/);
  assert.match(html, /54.2%/);
  assert.match(html, /0.215/);
  assert.match(html, /yougov\.com/);
  assert.equal(study.all.choices, 22415);
  assert.ok(!/bySession|"c1"|"c2"|"id":/.test(JSON.stringify(study)));
  assert.equal(profiles.length, catalog.length);
  assert.deepEqual(profiles.map(p => p.id).sort(), catalog.map(p => p.id).sort());
  assert.ok(profiles.every(p => p.cluster && p.features && Array.isArray(p.flags)));
  assert.equal(profiles.filter(p => p.status === "repeat").length, 5);
  assert.equal((html.match(/data-point=/g) ?? []).length, catalog.length);
  for (const category of ["categorical", "sequential", "diverging", "heatmap"]) {
    const detail = read(catalog.find(p => p.category === category).url.slice(1) + "index.html");
    assert.match(detail, /Figure quality checks/);
    assert.match(detail, /Chroma SD/);
    assert.ok(detail.includes(`href="/palettes/?profile=${profiles.find(p => p.category === category).cluster}"`));
    assert.match(detail, /href="\/analysis\/#quality"/);
    assert.equal(detail.includes("Lightness from first to last color"), category !== "categorical");
  }
});

test("the static research guide groups the new palettes and links directly to each one", () => {
  const page = read("research/index.html");
  const tags = indexElements(parse(page));
  const links = tags.get("a").map(el => attr(el, "href"));
  const cases = links.filter(href => href?.startsWith("/palettes/?scenario="));
  assert.equal(new Set(cases).size, 10);
  assert.ok(!page.includes("<astro-island"));
  const { palettes } = JSON.parse(read("palettes/catalog.json"));
  for (const p of palettes.filter(p => p.tags.some(t => ["journal-inspired", "scientific-colour-maps", "petroff", "cmocean", "figure-studies"].includes(t)))) {
    assert.equal(links.filter(url => url === p.url).length, 1, p.name);
  }
});

test("collected references link to their sources and export the same ordered HEX sets", () => {
  const path = "research/figure-notes/collection/";
  const page = read(path + "index.html");
  const rows = JSON.parse(read(path + "palettes.json"));
  const csv = read(path + "palettes.csv").trim().split(/\r?\n/);
  const articles = indexElements(parse(page)).get("article");
  const svg = read(path + "swatches.svg");
  const colors = Array.from(svg.matchAll(/<rect [^>]*fill="(#[0-9A-F]{6})"/g), m => m[1]);
  assert.deepEqual(colors, rows.flatMap(p => p.colors));
  assert.ok(rows.every(p => svg.includes(p.source.author) && svg.includes(p.source.url)));
  assert.ok(!/xsec_token|xsec_source|share_id|xhscdn|<script\b|<image\b/i.test(svg));
  assert.equal(articles.length, 150);
  for (const batch of [1, 2, 3]) {
    const expected = rows.filter(p => p.batch === batch);
    assert.equal(expected.length, 50);
    const folder = path + "batch-" + batch + "/";
    assert.deepEqual(JSON.parse(read(folder + "palettes.json")), expected);
    const sheet = read(folder + "swatches.svg");
    assert.deepEqual(Array.from(sheet.matchAll(/<rect [^>]*fill="(#[0-9A-F]{6})"/g), m => m[1]), expected.flatMap(p => p.colors));
    assert.ok(sheet.includes("?batch=" + batch));
    const lines = read(folder + "palettes.csv").trim().split(/\r?\n/);
    assert.equal(lines.length, expected.length + 1);
    assert.ok(expected.every((p, i) => lines[i + 1].includes(p.colors.join(",")) && lines[i + 1].includes(p.source.url)));
  }
  assert.equal(rows.length, articles.length);
  assert.equal(csv.length, rows.length + 1);
  assert.ok(!page.includes("<astro-island"));
  assert.ok(!/xsec_token|xsec_source|share_id|xhscdn/i.test(page + csv + JSON.stringify(rows)));
  for (const [i, item] of rows.entries()) {
    assert.equal(attr(articles[i], "id"), item.id);
    assert.equal(attr(articles[i], "data-batch"), String(item.batch));
    assert.equal(attr(articles[i], "data-origin"), item.origin);
    const tags = indexElements(articles[i]);
    assert.deepEqual(tags.get("span").map(s => attr(s, "data-color")).filter(Boolean), item.colors);
    assert.ok(tags.get("a").some(a => attr(a, "href") === item.source.url));
    if (item.origin === "paper") {
      const pdf = `https://pmc-oa-opendata.s3.amazonaws.com/${item.source.pmcid}.1/${item.source.pmcid}.1.pdf#page=${item.page}`;
      assert.ok(tags.get("a").some(a => attr(a, "href") === pdf));
      assert.ok(read("credits/index.html").includes(item.source.url));
      assert.equal(attr(articles[i], "data-umap") === "true", item.umap);
      assert.ok(csv[i + 1].endsWith([item.page, item.umap, item.quality, item.flags.join("|")].join(",")));
    }
    assert.ok(csv[i + 1].includes(item.colors.join(",")) && csv[i + 1].includes(item.source.url));
  }
  for (const parent of ["research/", "research/figure-notes/", "credits/"]) {
    assert.ok(read(parent + "index.html").includes('href="/' + path + '"'));
  }
});

test("Figure Notes links credited references to two new palettes each without exporting source swatches", () => {
  const path = "research/figure-notes/";
  const html = read(path + "index.html");
  const groups = indexElements(parse(html)).get("section").filter(s => attr(s, "data-note"));
  assert.equal(groups.length, 5);
  const contrast = tags => tags.get("span").map(el => attr(el, "data-contrast")).filter(Boolean);
  assert.deepEqual(contrast(indexElements(groups[0])), ["1.90", "3.34"]);
  assert.deepEqual(contrast(indexElements(groups.find(s => attr(s, "id") === "mint-blue"))), ["1.77", "3.32", "3.38"]);
  assert.ok(!html.includes("<astro-island"));
  assert.ok(!/xsec_token|xsec_source|share_id|xhscdn/i.test(html));
  const rows = JSON.parse(read(path + "palettes.json"));
  const csv = read(path + "palettes.csv").trim().split(/\r?\n/);
  const catalog = JSON.parse(read("palettes/catalog.json")).palettes.filter(p => p.tags.includes("figure-notes"));
  assert.equal(catalog.length, 10);
  assert.equal(csv.length, 11);
  assert.equal(rows.length, 10);
  assert.equal(new Set(rows.map(r => r.reference.url)).size, 5);
  const tags = indexElements(parse(html));
  assert.deepEqual(tags.get("article").map(node => attr(node, "data-study")), rows.map(p => p.id));
  const sheet = indexElements(parse(read(path + "swatches.svg")));
  assert.deepEqual(sheet.get("rect").slice(1).map(el => attr(el, "fill")), rows.flatMap(p => p.colors));
  for (const group of groups) {
    const elements = indexElements(group);
    const links = elements.get("a").map(el => attr(el, "href"));
    const references = elements.get("span").map(s => attr(s, "data-reference-color")).filter(Boolean);
    assert.ok(references.length >= 3);
    assert.equal(elements.get("article").length, 2);
    for (const node of elements.get("article")) {
      const id = attr(node, "data-study");
      const palette = catalog.find(p => p.id === id);
      const index = rows.findIndex(row => row.id === id);
      const row = rows[index];
      assert.deepEqual(row.colors, palette.colors);
      assert.ok(row.colors.every(color => !references.includes(color)));
      assert.ok(palette.tags.includes(row.scenario));
      assert.equal(attr(node, "data-scenario"), row.scenario);
      assert.ok(csv[index + 1].includes(row.colors.join(",")));
      assert.match(row.reference.url, /^https:\/\/www\.xiaohongshu\.com\/explore\/[0-9a-f]{24}$/);
      assert.ok(links.includes(row.reference.url) && csv[index + 1].includes(row.reference.url));
      assert.ok(palette.source.includes(row.reference.author));
      if (row.reference.doi) assert.ok(links.includes("https://doi.org/" + row.reference.doi));
      assert.ok(links.includes(palette.url));
      const detail = read(palette.url.slice(1) + "index.html");
      assert.ok(detail.includes('href="/research/figure-notes/#' + attr(group, "id") + '"'));
    }
  }
});

for (const collection of ["figure-studies", "muted-journals"]) {
  test(`${collection} renders all 30 originals and exports their unmodified colors`, () => {
    const path = "research/" + collection + "/";
    const html = read(path + "index.html");
    const tags = indexElements(parse(html));
    const links = tags.get("a").map(el => attr(el, "href"));
    const rows = JSON.parse(read(path + "palettes.json"));
    const csv = read(path + "palettes.csv").trim().split(/\r?\n/);
    const catalog = JSON.parse(read("palettes/catalog.json")).palettes.filter(p => p.tags.includes(collection));
    assert.ok(!html.includes("<astro-island"));
    assert.ok(!html.includes("colorblindReport"));
    assert.equal(catalog.length, 30);
    assert.equal(rows.length, 30);
    assert.equal(csv.length, rows.length + 1);
    assert.equal(new Set(rows.map(p => p.scenario)).size, 10);
    assert.deepEqual(tags.get("article").map(node => attr(node, "data-study")), rows.map(p => p.id));
    for (const palette of catalog) {
      const index = rows.findIndex(p => p.id === palette.id);
      const row = rows[index];
      assert.deepEqual(row.colors, palette.colors, palette.name);
      assert.ok(palette.tags.includes(row.scenario));
      assert.equal(row.background, palette.background);
      assert.equal(row.print, palette.tags.includes("print"));
      assert.ok(csv[index + 1].includes(palette.colors.join(",")), palette.name);
      assert.ok(links.includes(palette.url), palette.name);
    }
    for (const file of ["palettes.csv", "palettes.json", "swatches.svg"]) assert.ok(links.includes("/" + path + file));
    const sheet = indexElements(parse(read(path + "swatches.svg")));
    assert.deepEqual(sheet.get("rect").slice(1).map(el => attr(el, "fill")), rows.flatMap(p => p.colors));
    assert.ok(links.includes("/palettes/?source=" + collection));
  });
}

test("survival previews have stepped lines, and trial arm previews include a box plot", () => {
  const { palettes } = JSON.parse(read("palettes/catalog.json"));
  const survival = palettes.filter(p => p.tags.includes("survival"));
  assert.ok(survival.length >= 2);
  for (const p of survival) {
    const html = read(p.url.slice(1) + "index.html");
    assert.match(html, /Survival probability/);
    assert.ok(html.includes("stroke-dasharray"), p.name);
    assert.ok(html.includes(">Group A<") && html.includes(">Group B<"), p.name);
  }
  const trial = palettes.find(p => p.name.endsWith("Trial arms"));
  assert.match(read(trial.url.slice(1) + "index.html"), /Box plot/);
});

test("offline catalogs match the published palette IDs, swatches and metadata", () => {
  const catalog = JSON.parse(read("palettes/catalog.json"));
  const legacyNames = JSON.parse(readFileSync("scripts/legacy-palette-names.json", "utf8"));
  const { palettes } = catalog;
  assert.equal(catalog.count, palettes.length);
  const ids = new Set(palettes.map(p => p.id));
  assert.ok(Object.keys(legacyNames).every(id => ids.has(id)), "unknown legacy ID");
  const rNotices = readFileSync("packages/r/inst/COPYRIGHTS", "utf8");
  for (const name of ["ScientificColourMaps.txt", "cmocean.txt"]) {
    const license = read("licenses/" + name);
    for (const dir of ["packages/python/src/scipalette/data", "skills/scipalette/data"]) {
      assert.equal(readFileSync(dir + "/" + name, "utf8"), license, dir);
    }
    assert.ok(rNotices.includes(license.trim()), name);
  }
  for (const file of [
    "packages/python/src/scipalette/data/palettes.json",
    "packages/r/inst/extdata/palettes.json",
    "skills/scipalette/data/palettes.json",
  ]) {
    const bundle = JSON.parse(readFileSync(file, "utf8"));
    assert.equal(bundle.count, catalog.count, file);
    assert.equal(bundle.palettes.length, palettes.length, file);
    assert.equal(bundle.generatedAt, catalog.generatedAt, file);
    for (const [i, expected] of palettes.entries()) {
      const record = { ...expected, name: legacyNames[expected.id] ?? expected.name };
      if (file.startsWith("skills/")) delete record.url;
      assert.deepEqual(bundle.palettes[i], record, file + " " + expected.id);
    }
  }
});
