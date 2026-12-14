import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";
const b = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
try {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  p.setDefaultTimeout(2000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(String(e)));
  const pick = (k) =>
      p
        .locator('.toolbar select[aria-label="Choose a screen"]')
        .selectOption(k),
    tap = (s) => p.getByText(s, { exact: true }).first().click(),
    route = async (k) => {
      assert.equal(await p.evaluate(() => location.hash), "#" + k);
    };
  const snap = async (k) => {
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: "view-" + k + ".png" });
  };
  await p.goto(new URL("HinduGhar-UX.html", import.meta.url).href);
  const ids = Object.keys(
    JSON.parse(
      fs.readFileSync("routes.ts", "utf8").split("=")[1].split(" as const")[0],
    ),
  );
  for (let width of [320, 390, 1360]) {
    await p.setViewportSize({ width, height: width > 500 ? 910 : 844 });
    for (let k of ids) {
      await pick(k);
      let ok = await p
        .locator(".body")
        .evaluate(
          (el) =>
            el.innerText.length > 10 && el.scrollWidth <= el.clientWidth + 1,
        );
      if (!ok) errors.push([k, width]);
      if (
        (width === 390 &&
          [
            "H01",
            "D01",
            "L02",
            "C01",
            "E02",
            "F04",
            "M02",
            "G01",
            "M03",
          ].includes(k)) ||
        (width === 1360 && ["W02", "W04", "W09", "H01"].includes(k))
      )
        await snap(k + width);
    }
  }
  console.log("Viewports", errors);
  await pick("H01");
  await p.locator(".hero").click();
  await route("E01");
  await tap("याद दिलाएँ");
  await route("E02");
  await tap("रिमाइंडर सेव करें");
  await route("E03");
  await pick("V01");
  await p.locator(".row").first().click();
  await route("E03");
  await pick("H01");
  await p.locator(".location").click();
  await tap("मोहल्ला चुनें");
  await tap("फूल बाग");
  await tap("लागू करें");
  await route("H01");
  assert((await p.locator(".hero").innerText()).includes("फूल बाग"));
  await p.locator(".search").click();
  await p.locator("input").fill("anand");
  assert.equal(await p.locator(".thumb").count(), 2);
  await pick("F01");
  await tap("निमंत्रण बनाएँ");
  await p.locator("input").fill("9876543210");
  await tap("कोड पाएँ");
  await p.locator("input").fill("246810");
  await tap("जारी रखें");
  await tap("आगे बढ़ें");
  await tap("जाँचें");
  await tap("समिति को भेजें");
  await tap("समिति की तरह जाँचें");
  assert(!(await p.locator(".body").innerText()).includes("सुंदरकांड"));
  await tap("पुष्टि करें");
  await tap("हाँ");
  await tap("मेहमान की तरह खोलें");
  assert(!(await p.locator(".body").innerText()).includes("सुंदरकांड"));
  await tap("सीमा के रूप में अनुमति माँगें");
  await tap("आयोजक की तरह जाँचें");
  await tap("अनुमति दें");
  await tap("मेहमान की तरह खोलें");
  await tap("मैं आऊँगी");
  await pick("F06");
  await tap("लिंक बंद करें");
  await p.locator(".btn").first().click();
  await route("G03");
  await pick("M06");
  await tap("समय बदलें");
  await p.locator("input").first().fill("16:30");
  await tap("नया समय जारी करें");
  await route("M06");
  await tap("कार्यक्रम रद्द करें");
  await tap("रद्द करें");
  await tap("हाँ");
  await route("E08");
  await pick("W04");
  await p.getByRole("switch").click();
  await tap("Approve notice publisher");
  await tap("Review committee workspace");
  await route("M02");
  await pick("W05");
  await p.locator("input").fill("Test");
  await tap("Freeze publishing");
  await pick("M02");
  assert((await p.locator(".body").innerText()).includes("प्रकाशन रोका गया"));
  await p.reload();
  await pick("H01");
  await p.locator(".hero").click();
  await tap("याद दिलाएँ");
  assert.equal(await p.locator(".option:disabled").count(), 1);
  await p.locator(".option").nth(1).click();
  await tap("रिमाइंडर सेव करें");
  await pick("M07");
  await p.locator("input").first().fill("13:00");
  await tap("नया समय जारी करें");
  await pick("V01");
  assert((await p.locator(".body").innerText()).includes("सूचना बंद"));
  await pick("H01");
  await p.getByRole("button", { name: "मेन्यू" }).click();
  await route("D01");
  await p.getByRole("button", { name: "बंद करें" }).click();
  await route("H01");
  await tap("सभी देखें");
  await route("C01");
  await p.getByRole("button", { name: "फ़िल्टर" }).click();
  await route("C02");
  await p.locator(".option").nth(2).click();
  await tap("परिणाम देखें");
  await route("C01");
  assert.equal(await p.locator(".row").count(), 1);
  await pick("F02");
  await tap("आगे बढ़ें");
  await p.locator(".option").nth(2).click();
  await tap("जाँचें");
  await tap("सार्वजनिक करने की सहमति दें");
  await tap("समिति की तरह जाँचें");
  await tap("पुष्टि करें");
  await tap("हाँ");
  await pick("H01");
  assert((await p.locator(".body").innerText()).includes("सुंदरकांड"));
  await pick("W08");
  await p.locator("input").fill("Callback");
  assert.equal(await p.locator(".row").count(), 1);
  assert.equal(errors.length, 0);
  console.log("OK");
} finally {
  await b.close();
}
