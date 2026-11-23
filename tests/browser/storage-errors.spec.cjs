const { test, expect } = require("@playwright/test");
const { pathToFileURL } = require("node:url");
const path = require("node:path");
const url = pathToFileURL(path.resolve(__dirname, "../../index.html")).href;

test("a write quota failure reports the problem while the story continues", async ({ page, context }) => {
  await context.addInitScript(() => { Storage.prototype.setItem = function () { throw new DOMException("Full", "QuotaExceededError"); }; });
  await context.setOffline(true); await page.goto(url);
  await page.locator("#start-new").click();
  await expect(page.locator("#status-message")).toContainText("Automatic saving is unavailable");
  await page.locator('[data-choice-id="decision-b"]').click();
  await expect(page.locator("#scene-title")).toHaveText("Branch B");
  await expect(page.locator("#export-save")).toBeEnabled();
  await page.locator("#home").click(); await page.locator("#continue").click();
  await expect(page.locator("#scene-title")).toHaveText("Branch B");
});

test("tampered import, malformed JSON and oversized files preserve the active game", async ({ page, context }) => {
  await context.setOffline(true); await page.goto(url); await page.locator("#start-new").click();
  await page.locator('[data-choice-id="decision-a"]').click();
  const save = await page.evaluate(() => JSON.parse(localStorage.getItem("ccst9077.story.ccst9077-placeholder")));
  save.state.counterA = 99;
  await page.locator("#import-file").setInputFiles({ name: "tampered.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(save)) });
  await expect(page.locator("#status-message")).toContainText("not a valid save");
  await expect(page.locator("#scene-title")).toHaveText("Branch A");
  await page.locator("#import-file").setInputFiles({ name: "syntax.json", mimeType: "application/json", buffer: Buffer.from("{broken") });
  await expect(page.locator("#status-message")).toContainText("not a valid save");
  await page.locator("#import-file").setInputFiles({ name: "large.json", mimeType: "application/json", buffer: Buffer.alloc(1024 * 1024 + 1, " ") });
  await expect(page.locator("#status-message")).toContainText("too large");
  await expect(page.locator("#scene-title")).toHaveText("Branch A");
});
