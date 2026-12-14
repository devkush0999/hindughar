import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  args: ["--disable-background-networking"],
});
try {
  const p = await browser.newPage({ viewport: { width: 1190, height: 900 } });
  p.setDefaultTimeout(3000);
  p.on("pageerror", (e) => {
    throw e;
  });
  await p.goto(new URL("HinduGhar.html", import.meta.url).href);
  const el = (s) => p.getByText(s, { exact: true }).first(),
    click = (s) =>
      p
        .getByRole("button", { name: new RegExp("^" + s, "i") })
        .first()
        .click(),
    shot = async (s) => {
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({ path: s + ".png" });
    };
  await p.waitForSelector(".hero");
  await shot("Desktop");
  await click("EN");
  await p.locator(".hero").click();
  await click("Remind me");
  await click("Save reminder");
  await click("Family host");
  await click("Create invitation");
  await click("Get code");
  await p.locator("input").fill("246810");
  await click("Continue");
  await p.locator("input").first().fill("Family Prayer");
  await p.locator("input").last().fill("HG123");
  await click("Continue");
  await click("Review card");
  await shot("Invitation");
  await click("Send for review");
  await click("Review as committee");
  assert(
    !(await p
      .locator("body")
      .innerText()
      .then((t) => t.includes("Family Prayer"))),
  );
  await click("Confirm venue");
  await click("Open as guest");
  assert(
    !(await p
      .locator("body")
      .innerText()
      .then((t) => t.includes("Family Prayer"))),
  );
  await click("Request as Seema");
  await click("Switch to host");
  await click("Approve guest");
  await click("Open as guest");
  await click("I will attend");
  await click("Family host");
  await click("Revoke access");
  await click("Confirm revocation");
  await click("Open as guest");
  await el("Invitation unavailable.").waitFor();
  await click("Mandir samiti");
  await p.locator(".row").filter({ hasText: "Bhajan Sandhya" }).first().click();
  await click("Change time");
  await p.locator("input").fill("16:30");
  await click("Preview");
  await click("Publish");
  await click("Public view");
  await el("5:00 pm").waitFor();
  await click("Mandir samiti");
  await p.locator(".row").filter({ hasText: "Bhajan Sandhya" }).first().click();
  await click("Cancel event");
  await click("Confirm cancellation");
  await click("Public view");
  await click("Saved");
  await el("No reminders yet").waitFor();
  await p.reload();
  await p.setViewportSize({ width: 390, height: 844 });
  await p.waitForSelector(".hero");
  await shot("Mobile");
  for (const width of [320, 360, 390, 430]) {
    await p.setViewportSize({ width, height: 740 });
    assert(
      await p.locator(".body").evaluate((e) => e.scrollWidth <= e.clientWidth),
    );
  }
  await p.locator(".mobile").click();
  await click("ayodhyawale.com");
  await el("अयोध्या में इस हफ़्ते").waitFor();
  await shot("Ayodhya");
  await click("फूल बाग");
  await p.locator(".lang").count();
  await p.locator(".primary").click();
  await p.locator(".option").last().click();
  await p.locator(".primary").click();
  await el("बिना सूचना के जुड़ें").waitFor();
  await p.locator(".mobile").click();
  await click("hindughar.com");
  await p.locator(".lang").click();
  await p.locator(".mobile").click();
  await click("Mandir samiti");
  await click("New notice");
  await p.locator("input").first().fill("Sangeet");
  await click("Preview");
  await click("Publish");
  await click("Public view");
  await el("Sangeet").waitFor();
  console.log("Flows passed");
} finally {
  await browser.close();
}
