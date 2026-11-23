const { test, expect } = require("@playwright/test");
const { pathToFileURL } = require("node:url");
const path = require("node:path");
const url = pathToFileURL(path.resolve(__dirname, "../../index.html")).href;
const key = "ccst9077.story.ccst9077-placeholder";
const choice = (page, id) => page.locator(`[data-choice-id="${id}"]`);
async function open(page, context) {
  await context.setOffline(true);
  await page.goto(url);
  await expect(page.locator("#start-screen")).toBeVisible();
}
async function start(page) { await page.locator("#start-new").click(); await expect(page.locator("#scene-title")).toHaveText("Scene 01"); }
async function routeA(page) { await choice(page, "decision-a").click(); await choice(page, "continue-a").click(); }
async function confirm(page) { await page.locator('#confirm-dialog button[value="confirm"]').click(); }
async function noOverflow(page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
}
test("offline file launch, every choice, conditions, endings, restart, and responsive layout", async ({ page, context }, testInfo) => {
  const errors = [], remote = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("request", request => { if (/^https?:/.test(request.url())) remote.push(request.url()); });
  await open(page, context);
  expect(page.url()).toMatch(/^file:/);
  await expect(page.locator("#continue")).toBeDisabled();
  await noOverflow(page);
  await page.screenshot({ path: `artifacts/${testInfo.project.name}-start.png`, fullPage: true, animations: "disabled" });
  await page.locator(".how-panel summary").click();
  await expect(page.locator(".how-panel p")).toBeVisible();
  await start(page); await choice(page, "decision-a").click();
  await expect(page.locator("#scene-title")).toHaveText("Branch A");
  await expect(page.locator("#state-list")).toContainText("Enabled");
  await expect(page.locator("#state-list")).toContainText("2");
  await choice(page, "continue-a").click();
  await expect(page.locator(".choice-button")).toHaveCount(3);
  await expect(choice(page, "finish-a")).toBeVisible();
  await expect(page.locator("#history-list li")).toHaveCount(2);
  await noOverflow(page);
  await page.screenshot({ path: `artifacts/${testInfo.project.name}-scene.png`, fullPage: true, animations: "disabled" });
  await page.locator("#session-log summary").click();
  await expect(page.locator(".log-content")).toBeHidden();
  await page.locator("#session-log summary").click();
  await choice(page, "adjust").click();
  await expect(choice(page, "finish-a")).toHaveCount(0);
  await choice(page, "adjust").click();
  await expect(choice(page, "adjust")).toBeDisabled();
  await page.locator("#restart").click();
  await page.locator('#confirm-dialog button[value="cancel"]').click();
  await expect(page.locator("#scene-title")).toHaveText("Scene 02");
  await page.locator("#restart").click(); await confirm(page);
  await expect(page.locator("#scene-title")).toHaveText("Scene 01");
  await expect(page.locator("#state-list")).toContainText("Disabled");
  await expect(page.locator("#state-list")).toContainText("0");
  await expect(page.locator("#history-list li")).toHaveCount(0);
  await choice(page, "decision-b").click();
  await expect(page.locator("#scene-title")).toHaveText("Branch B");
  await choice(page, "continue-b").click();
  await expect(choice(page, "finish-a")).toHaveCount(0);
  await choice(page, "finish-b").click();
  await expect(page.locator("#scene-title")).toHaveText("Ending B");
  await expect(page.locator("#ending-label")).toHaveText("Ending ID: ending-b");
  await expect(page.locator(".choice-button")).toHaveCount(0);
  await page.locator("#play-again").click(); await confirm(page);
  await routeA(page); await choice(page, "finish-a").click();
  await expect(page.locator("#scene-title")).toHaveText("Ending A");
  await noOverflow(page);
  await page.screenshot({ path: `artifacts/${testInfo.project.name}-ending.png`, fullPage: true, animations: "disabled" });
  expect(errors).toEqual([]); expect(remote).toEqual([]);
});
test("autosave survives refresh and reopening, clear and JSON import/export work", async ({ page, context }) => {
  await open(page, context); await start(page); await routeA(page);
  const saved = await page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
  expect(saved.currentNodeId).toBe("scene-02");
  await page.reload(); await page.locator("#continue").click();
  await expect(page.locator("#scene-title")).toHaveText("Scene 02");
  const downloadEvent = page.waitForEvent("download"); await page.locator("#export-save").click();
  const download = await downloadEvent;
  expect(download.suggestedFilename()).toBe("ccst9077-save.json");
  const chunks = []; for await (const chunk of await download.createReadStream()) chunks.push(chunk);
  const exported = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  expect(exported).toEqual(saved);
  const reopened = await context.newPage(); await reopened.goto(url);
  await reopened.locator("#continue").click();
  await expect(reopened.locator("#scene-title")).toHaveText("Scene 02"); await reopened.close();
  await page.locator("#clear-save").click(); await confirm(page);
  expect(await page.evaluate(key => localStorage.getItem(key), key)).toBeNull();
  await page.reload(); await expect(page.locator("#continue")).toBeDisabled();
  await page.locator("#import-file").setInputFiles({ name: "progress.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(exported)) });
  await expect(page.locator("#scene-title")).toHaveText("Scene 02");
  await expect(choice(page, "finish-a")).toBeVisible();
  await page.locator("#import-file").setInputFiles({ name: "bad.json", mimeType: "application/json", buffer: Buffer.from('{"not":"a save"}') });
  await expect(page.locator("#status-message")).toContainText("different story or version");
  await expect(page.locator("#scene-title")).toHaveText("Scene 02");
});
test("storage denial preserves playable branches and export/import fallback", async ({ page, context }) => {
  await context.addInitScript(() => Object.defineProperty(window, "localStorage", { configurable: true, get() { throw new DOMException("Blocked", "SecurityError"); } }));
  await open(page, context);
  await expect(page.locator("#status-message")).toContainText("Automatic saving is unavailable");
  await start(page); await routeA(page); await choice(page, "finish-a").click();
  await expect(page.locator("#scene-title")).toHaveText("Ending A");
  await expect(page.locator("#export-save")).toBeEnabled();
  const downloadEvent = page.waitForEvent("download"); await page.locator("#export-save").click();
  const download = await downloadEvent;
  const chunks = []; for await (const chunk of await download.createReadStream()) chunks.push(chunk);
  await page.reload();
  await page.locator("#import-file").setInputFiles({ name: "save.json", mimeType: "application/json", buffer: Buffer.concat(chunks) });
  await expect(page.locator("#scene-title")).toHaveText("Ending A");
  await expect(page.locator("#status-message")).toContainText("Automatic saving is unavailable");
});
test("invalid and incompatible saves give safe reset prompts", async ({ page, context }) => {
  await context.addInitScript(({ key }) => { if (localStorage.getItem(key) === null) localStorage.setItem(key, "{invalid"); }, { key });
  await open(page, context);
  await expect(page.locator("#status-message")).toContainText("damaged");
  await expect(page.locator("#continue")).toBeDisabled();
  expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe("{invalid");
  await page.locator("#start-new").click(); await confirm(page);
  await expect(page.locator("#scene-title")).toHaveText("Scene 01");
  await page.evaluate(key => localStorage.setItem(key, JSON.stringify({ saveVersion: 999 })), key);
  await page.reload();
  await expect(page.locator("#status-message")).toContainText("different story or version");
  await expect(page.locator("#continue")).toBeDisabled();
  expect(JSON.parse(await page.evaluate(key => localStorage.getItem(key), key)).saveVersion).toBe(999);
  await page.locator("#clear-save").click(); await confirm(page);
  await expect(page.locator("#status-message")).toContainText("Saved progress cleared");
});
test("invalid story produces a visible diagnostic rather than a silent crash", async ({ page, context }) => {
  await context.addInitScript(() => {
    Object.defineProperty(window, "QuantumStoryData", {
      configurable: true,
      set(story) { story.nodes[0].choices[0].targetNodeId = "missing-scene"; this.__testStory = story; },
      get() { return this.__testStory; }
    });
  });
  await context.setOffline(true); await page.goto(url);
  await expect(page.locator("#error-screen")).toBeVisible();
  await expect(page.locator("#validation-errors")).toContainText('target "missing-scene" does not exist');
  await expect(page.locator("#save-controls")).toBeHidden();
});
test("keyboard operation, reduced motion, and narrow view remain usable", async ({ page, context }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, context); await page.locator("#start-new").focus(); await page.keyboard.press("Enter");
  await expect(page.locator("#scene-title")).toBeFocused();
  await page.keyboard.press("Tab"); await expect(choice(page, "decision-a")).toBeFocused();
  await page.keyboard.press("Enter"); await expect(page.locator("#scene-title")).toHaveText("Branch A");
  expect(await page.locator("#scene-card").evaluate(element => getComputedStyle(element).animationName)).toBe("none");
  await page.setViewportSize({ width: 320, height: 700 }); await noOverflow(page);
});
