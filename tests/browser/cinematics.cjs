/* Run against `npm run dev -- --port 5174` with Playwright available.
   NODE_PATH may point to a preinstalled Playwright package directory. */
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const fs = require('node:fs');
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:5174';
const key = 'ccst9077-deus-1955-v2:progress';

(async () => {
  fs.mkdirSync('artifacts', { recursive: true });
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome' });
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    // Observe real audio objects without replacing browser decoding or playback.
    await context.addInitScript(() => {
      const NativeAudio = window.Audio;
      window.__audio = [];
      window.Audio = class extends NativeAudio {
        constructor(...args) { super(...args); window.__audio.push(this); }
      };
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(base);
    // Real engine traversal produces compatible saves, including every reward.
    const fixtures = await page.evaluate(async () => {
      const { STORY_DATA } = await import('/src/data/storyGraph.ts');
      const { StoryEngine } = await import('/src/engine/storyEngine.ts');
      const e = new StoryEngine(STORY_DATA);
      const snapshots = {};
      const rewards = [];
      const chapters = [];
      const endings = [];
      const selections = ['choice-1b', 'choice-2b', 'choice-3', 'choice-4', 'choice-5b', 'choice-6b'];
      for (let step = 0; step < 40; step++) {
        const node = e.getCurrentNode();
        snapshots[node.id] = e.createSnapshot();
        while (!e.isAtLastBlock()) {
          const next = node.blocks[e.getState().currentBlockIndex + 1];
          if (next.type === 'system' && next.itemAcquired) {
            rewards.push({ item: next.itemAcquired, name: STORY_DATA.items[next.itemAcquired].name, save: e.createSnapshot(), start: snapshots[node.id] });
          }
          e.advanceBlock();
        }
        snapshots[node.id + ':end'] = e.createSnapshot();
        if (node.id === 'ch-final-genesis') break;
        const before = e.createSnapshot();
        if (node.minigame) e.completeMinigame({ passed: true, summary: 'Browser test completed puzzle' });
        else if (node.autoNext) e.advanceAutoNext();
        else e.choose(selections.find(id => e.getEvaluatedChoices().some(c => c.choice.id === id && c.available)));
        const next = e.getCurrentNode();
        if (next.transition === 'chapter-curtain') chapters.push({ save: before, title: next.chapterTitle, chapter: next.chapter });
      }
      for (const id of ['end-1-reality', 'end-2-genius', 'end-3-perfect', 'end-4-zero']) {
        const save = e.createSnapshot();
        save.state.currentNodeId = id;
        save.state.currentBlockIndex = STORY_DATA.nodes[id].blocks.length - 1;
        endings.push({ id, save });
      }
      return { snapshots, rewards, chapters, endings };
    });
    async function load(save) {
      await page.evaluate(({ key, save }) => localStorage.setItem(key, JSON.stringify(save)), { key, save });
      await page.reload();
      await page.getByRole('button', { name: 'Continue Saved Session', exact: true }).click();
    }
    async function dismiss() {
      await page.waitForTimeout(500);
      await page.keyboard.press('x');
    }
    const getIndex = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)).state.currentBlockIndex, key);
    await page.getByRole('button', { name: 'Start New Game', exact: true }).click();
    const tutorial = page.getByRole('dialog', { name: 'New Player Guide' });
    await tutorial.waitFor();
    assert.ok(await tutorial.getByText('Read the story').isVisible());
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'game-guide-title');
    await page.keyboard.press('Shift+Tab');
    assert.equal(await tutorial.getByRole('button', { name: 'Next Step →' }).evaluate(el => el === document.activeElement), true);
    await tutorial.getByRole('button', { name: 'Try Next →' }).click();
    assert.ok(await tutorial.getByText('I should find out what it does.').isVisible());
    await tutorial.getByRole('button', { name: 'Next Step →' }).click();
    await tutorial.getByRole('button', { name: 'Investigate the room' }).click();
    assert.ok(await tutorial.getByText(/This example does not affect your game/).isVisible());
    await tutorial.getByRole('button', { name: 'Next Step →' }).click();
    assert.ok(await tutorial.getByText(/four key items/).isVisible());
    await tutorial.getByRole('button', { name: 'Example item' }).click();
    assert.ok(await tutorial.getByText(/inspecting an acquired item/).isVisible());
    await tutorial.getByRole('button', { name: 'Next Step →' }).click();
    assert.ok(await tutorial.getByText('Code lock').isVisible());
    await tutorial.getByRole('button', { name: 'Next Step →' }).click();
    assert.ok(await tutorial.getByText('Session Only').isVisible());
    assert.ok(await tutorial.getByText(/Continue Saved Session/).first().isVisible());
    await tutorial.getByRole('button', { name: 'Start Adventure →' }).click();
    await page.waitForTimeout(2100);
    assert.equal(await page.locator('dialog[open]').count(), 1, 'chapter must not auto-dismiss');
    await page.keyboard.down('q');
    await page.keyboard.up('q');
    assert.equal(await page.locator('dialog[open]').count(), 0, 'arbitrary key dismisses chapter');
    assert.equal(await getIndex(), 0, 'dismissal must not advance story');
    await page.waitForTimeout(500);
    const audio = await page.evaluate(() => {
      const a = window.__audio.at(-1);
      return { loop: a.loop, paused: a.paused, time: a.currentTime, duration: a.duration, error: a.error?.code };
    });
    assert.equal(audio.loop, true);
    assert.equal(audio.paused, false);
    assert.ok(audio.time > 0 && audio.duration > 10, 'real MP3 must decode and play');
    await page.evaluate(() => { const a = window.__audio.at(-1); a.currentTime = a.duration - 0.2; });
    await page.waitForTimeout(800);
    assert.ok(await page.evaluate(() => window.__audio.at(-1).currentTime < 5), 'track loops at its end');
    await page.getByRole('button', { name: 'Sound: On', exact: true }).click();
    assert.equal(await page.evaluate(() => window.__audio.at(-1).muted), true);
    await page.getByLabel('Background music volume').fill('0.65');
    assert.equal(await page.evaluate(() => window.__audio.at(-1).volume), 0.65);
    console.log('PASS: chapter pacing, arbitrary input, real music playback/loop/mute/volume');

    for (const [i, chapter] of fixtures.chapters.entries()) {
      await load(chapter.save);
      await page.locator('.choice-panel button').last().click();
      await page.locator('dialog[open]').waitFor();
      await page.waitForTimeout(650);
      assert.equal(await page.locator('#chapter-transition-title').textContent(), chapter.title);
      await page.screenshot({ path: `artifacts/chapter-${i + 1}.png` });
      await dismiss();
      assert.equal(await getIndex(), 0);
    }
    console.log('PASS: all five chapter illustrations');

    for (const reward of fixtures.rewards) {
      await load(reward.save);
      await page.getByRole('button', { name: 'Next →', exact: true }).click();
      await page.locator('.reward-cinematic[open]').waitFor();
      await page.waitForTimeout(650);
      assert.equal(await page.locator('#item-acquired-title').textContent(), reward.name);
      const index = await getIndex();
      await page.screenshot({ path: `artifacts/item-${reward.item}.png` });
      await page.keyboard.down('Enter');
      await page.keyboard.down('Enter');
      await page.keyboard.down('Enter');
      await page.keyboard.up('Enter');
      assert.equal(await getIndex(), index, 'Enter dismissal must not advance underlying block');
      assert.equal(await page.locator('dialog[open]').count(), 0);
      await page.waitForTimeout(550);
      assert.equal(await page.locator('dialog[open]').count(), 0, 'reward must not reopen');
      // Skip must still present each reward it passes over.
      await load(reward.start);
      await page.getByRole('button', { name: 'Skip Scene Text', exact: true }).click();
      await page.locator('.reward-cinematic[open]').waitFor();
      assert.equal(await page.locator('#item-acquired-title').textContent(), reward.name);
      await page.waitForTimeout(500);
      const skippedIndex = await getIndex();
      await page.keyboard.down('Enter');
      await page.keyboard.down('Enter');
      await page.keyboard.down('Enter');
      assert.equal(await getIndex(), skippedIndex, 'held Enter must not leak into the story');
      await page.keyboard.up('Enter');
    }
    console.log('PASS: all four rewards, normal advance and skip');

    for (const node of ['ch1-magic-boxes', 'ch2-no-signaling', 'ch3-gods-dice']) {
      await load(fixtures.snapshots[node]);
      await page.getByRole('button', { name: /^Science Note:/ }).click();
      await page.locator('.science-cinematic[open]').waitFor();
      await page.waitForTimeout(650);
      assert.equal(await page.locator('.science-artwork').count(), 1);
      const before = await getIndex();
      await page.screenshot({ path: `artifacts/science-${node}.png` });
      await page.keyboard.press('k');
      assert.equal(await getIndex(), before);
    }
    await load(fixtures.snapshots['ch2-no-signaling:end']);
    await page.locator('.science-cinematic[open]').waitFor();
    await dismiss();
    await page.reload();
    await page.getByRole('button', { name: 'Continue Saved Session', exact: true }).click();
    await page.waitForTimeout(650);
    assert.equal(await page.locator('dialog[open]').count(), 0, 'acknowledged science persists');
    console.log('PASS: three science illustrations and automatic popup persistence');

    for (const ending of fixtures.endings) {
      await load(ending.save);
      const art = page.locator('.ending-panel .ending-art > svg');
      assert.equal(await art.count(), 1);
      assert.ok(await art.isVisible());
      assert.ok((await page.locator('.ending-panel figcaption').innerText()).length > 20);
      await art.screenshot({ path: `artifacts/${ending.id}.png` });
    }
    console.log('PASS: four ending illustrations and closing lines');

    await page.setViewportSize({ width: 390, height: 844 });
    await load(fixtures.chapters[0].save);
    await page.locator('.choice-panel button').last().click();
    await page.locator('dialog[open]').waitFor();
    await page.waitForTimeout(650);
    const rect = await page.locator('dialog').boundingBox();
    assert.ok(rect.x >= 0 && rect.x + rect.width <= 390 && rect.height <= 844);
    await page.screenshot({ path: 'artifacts/mobile-chapter.png' });
    await dismiss();
    await page.getByRole('button', { name: /^Science Note:/ }).click();
    await page.locator('.science-cinematic[open]').waitFor();
    await page.waitForTimeout(550);
    assert.ok(await page.locator('.science-artwork').isVisible());
    const artRect = await page.locator('.science-artwork').boundingBox();
    const continueRect = await page.locator('.cinematic-continue').boundingBox();
    assert.ok(artRect.y >= 0 && continueRect.y + continueRect.height <= 844, 'science art and continue stay onscreen');
    await page.screenshot({ path: 'artifacts/mobile-science.png' });
    await page.locator('.cinematic-continue').click();
    assert.equal(await page.locator('dialog[open]').count(), 0);
    console.log('PASS: mobile chapter/science layouts and touch-style dismissal');

    const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mobilePage = await mobileContext.newPage();
    await mobilePage.goto(base);
    await mobilePage.getByRole('button', { name: 'Start New Game', exact: true }).click();
    const mobileGuide = mobilePage.getByRole('dialog', { name: 'New Player Guide' });
    for (let step = 0; step < 5; step++) {
      const box = await mobileGuide.locator('.guide-modal').boundingBox();
      assert.ok(box.x >= 0 && box.x + box.width <= 390 && box.y + box.height <= 844);
      assert.equal(await mobilePage.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      if (step < 4) await mobileGuide.getByRole('button', { name: 'Next Step →' }).click();
    }
    assert.ok(await mobileGuide.getByText('Session Only').isVisible());
    await mobileGuide.getByRole('button', { name: 'Back to Title' }).click();
    await mobilePage.getByRole('button', { name: 'Open Tutorial →' }).click();
    for (let step = 0; step < 4; step++) {
      await mobileGuide.getByRole('button', { name: 'Next Step →' }).click();
    }
    await mobileGuide.getByRole('button', { name: 'Done' }).click();
    await mobilePage.getByRole('button', { name: 'Start New Game', exact: true }).click();
    await mobilePage.locator('.chapter-cinematic[open]').waitFor();
    await mobileContext.close();
    const skipContext = await browser.newContext();
    const skipPage = await skipContext.newPage();
    await skipPage.goto(base);
    await skipPage.getByRole('button', { name: 'Start New Game', exact: true }).click();
    await skipPage.getByRole('button', { name: 'Skip & Start' }).click();
    await skipPage.locator('.chapter-cinematic[open]').waitFor();
    await skipContext.close();
    console.log('PASS: mobile tutorial, review before starting, return to title, and skip');

    const offline = await context.newPage();
    await offline.goto(pathToFileURL(path.resolve('dist-offline/index.html')).href);
    await context.setOffline(true);
    await offline.getByRole('button', { name: 'Start New Game', exact: true }).click();
    await offline.getByRole('button', { name: 'Skip & Start' }).click();
    await offline.waitForTimeout(2000);
    assert.equal(await offline.locator('.chapter-cinematic[open]').count(), 1);
    assert.ok(await offline.evaluate(() => window.__audio.at(-1).currentTime > 0), 'embedded music plays offline');
    assert.deepEqual(errors, []);
    console.log('PASS: offline single HTML includes artwork and playable audio; no runtime errors');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
