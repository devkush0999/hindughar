import { chromium } from "playwright-core";
import { strict as assert } from "node:assert";
import { writeFileSync } from "node:fs";
const b = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
try {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  p.setDefaultTimeout(2500);
  const open = async (path = "HinduGhar-UX.html") => {
    await p.goto(new URL(path, import.meta.url).href);
    await p.waitForSelector(".hero");
    await p.evaluate(() => document.fonts.ready);
  };
  const select = async (k) => p.getByLabel("Choose a screen").selectOption(k);
  const snap = async (file) =>
    p.locator("article").screenshot({ path: file + ".png" });
  const metrics = async () =>
    p.evaluate(() => {
      const r = document.querySelector(".body"),
        a = r.querySelectorAll("button"),
        rows = [...r.querySelectorAll(".row")],
        limit = r.getBoundingClientRect().bottom;
      return {
        width: innerWidth,
        viewportHeight: innerHeight,
        targets: Math.min(
          ...[...a, ...document.querySelectorAll("nav button")].map((x) =>
            Math.floor(
              Math.min(
                x.getBoundingClientRect().height,
                x.getBoundingClientRect().width,
              ),
            ),
          ),
        ),
        overflow: r.scrollWidth > r.clientWidth,
        visibleRows: rows.filter(
          (x) => x.getBoundingClientRect().bottom <= limit + 0.5,
        ).length,
      };
    });
  await open("baseline.html");
  const baseline = await metrics();
  await snap("before");
  await open();
  const checks = [];
  for (const [width, height] of [
    [320, 640],
    [360, 800],
    [390, 844],
    [430, 932],
    [1360, 910],
  ]) {
    await p.setViewportSize({ width, height });
    const m = await metrics();
    assert(!m.overflow);
    assert(m.targets >= 48);
    checks.push(m);
    if (width === 390) await snap("after");
  }
  console.log(baseline, checks);
  await p.setViewportSize({ width: 390, height: 844 });
  await p
    .getByRole("button", { name: /नया समय शाम 5:00 बजे। पहले शाम 6:00 बजे था/ })
    .waitFor();
  for (const [selector, id] of [
    ["header button:first-child", "D01"],
    ["header button:last-child", "N01"],
    [".location", "L01"],
    [".search", "S01"],
    [".hero", "E01"],
    [".home .link", "C01"],
    [".home .row", "E01"],
    ["nav button:nth-child(2)", "C01"],
    ["nav button:nth-child(3)", "V01"],
    ["nav button:nth-child(4)", "P01"],
  ]) {
    await p
      .locator("article " + selector)
      .first()
      .click();
    assert.equal(await p.evaluate(() => location.hash), "#" + id);
    await select("H01");
  }
  await p.locator(".scenario").selectOption("single");
  await p.locator(".empty").waitFor();
  await snap("single");
  await p.locator(".scenario").selectOption("cancelled");
  assert((await p.locator(".hero").innerText()).includes("सुबह की आरती"));
  await snap("cancelled");
  await p.locator(".cancel-banner").click();
  assert.equal(await p.evaluate(() => location.hash), "#E08");
  assert(!(await p.locator(".body").innerText()).includes("सभी आमंत्रित"));
  assert(!(await p.locator(".body").innerText()).includes("याद दिलाएँ"));
  await select("H01");
  await p.locator(".scenario").selectOption("changed");
  await p.setViewportSize({ width: 320, height: 640 });
  await p.addStyleTag({
    content:
      "article *:not(svg,svg *) {font-size: 200% !important} article{font-size:16px} article *:not(svg,svg *) {font-size: 32px !important}",
  });
  console.log("32px stress test", await metrics());
  await p.reload();
  await p.locator(".hero").waitFor();
  await p.locator(".body").evaluate((el) => (el.scrollTop = el.scrollHeight));
  const y = await p.locator(".body").evaluate((el) => el.scrollTop);
  await p.locator(".home .row").last().click();
  await p.getByRole("button", { name: "वापस" }).click();
  await p.waitForTimeout(160);
  assert(
    Math.abs((await p.locator(".body").evaluate((el) => el.scrollTop)) - y) <=
      2,
  );
  writeFileSync(
    "measurements.json",
    JSON.stringify({ baseline, checks }, null, 2),
  );
  console.log("Home checks passed");
} finally {
  await b.close();
}
