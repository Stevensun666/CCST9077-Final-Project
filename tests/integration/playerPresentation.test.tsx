import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { EndingPanel } from '../../src/components/EndingPanel';
import { EndingGalleryModal, StartScreen } from '../../src/components/StartScreen';
import { GameGuide } from '../../src/components/GameGuide';
import { historyText } from '../../src/components/historyText';
import { STORY_DATA } from '../../src/data/storyGraph';
import { ENDING_IDS, FLAG_KEYS, SAVE_SCHEMA_VERSION } from '../../src/types/story';
import type { HistoryEntry } from '../../src/types/story';

describe('player-facing presentation', () => {
  it('gives each ending a distinct illustration and closing line, including in the unlocked gallery', () => {
    const artwork = ENDING_IDS.map(id => {
      const markup = renderToStaticMarkup(<EndingPanel endingMeta={STORY_DATA.endingsMeta[id]}
        onPlayAgain={() => {}} onReturnTitle={() => {}} />);
      expect(markup).toContain('<svg');
      expect(markup).toMatch(/<figcaption>.+<\/figcaption>/);
      return markup.match(/<svg[\s\S]*?<\/svg>/)?.[0];
    });
    expect(new Set(artwork).size).toBe(4);
    const gallery = renderToStaticMarkup(<EndingGalleryModal open endingsMeta={STORY_DATA.endingsMeta}
      gallery={{ schemaVersion: SAVE_SCHEMA_VERSION, unlocked: {
        'end-1-reality': { count: 1, firstUnlockedAt: 1, lastUnlockedAt: 1 },
      } }} onClose={() => {}} />);
    expect(gallery.match(/class="ending-art"/g)).toHaveLength(1);
    expect(gallery).toContain('Reality remains uncertain');
  });

  it('keeps thoughts in first-person or inner-monologue voice and internal flag names out of story text', () => {
    const allThoughts: string[] = [];
    for (const node of Object.values(STORY_DATA.nodes)) {
      const thoughts = node.blocks.filter(block => block.type === 'thought');
      expect(thoughts.length).toBeLessThanOrEqual(1);
      for (const block of node.blocks) {
        for (const flag of FLAG_KEYS) expect(block.text).not.toContain(flag);
        expect(block.text).not.toMatch(/[\u200B-\u200D\uFEFF]/);
        if (block.type === 'thought') {
          allThoughts.push(block.text);
          expect(block.text.trim().length).toBeGreaterThan(0);
          expect(block.text).not.toMatch(/\b(you|your|yours|yourself)\b/i);
          expect(block.text).not.toMatch(/^["“].*["”]$/);
        }
      }
      for (const choice of node.choices) {
        for (const flag of FLAG_KEYS) {
          expect(choice.text).not.toContain(flag);
          expect(choice.subtitle ?? '').not.toContain(flag);
          expect(choice.lockedReason ?? '').not.toContain(flag);
        }
      }
    }
    expect(allThoughts.length).toBeGreaterThan(0);
    expect(allThoughts.some(text => /\b(I|me|my|mine|myself|we|us|our)\b/.test(text))).toBe(true);
  });

  it('updates legacy backlog thoughts and hides saved internal flag names', () => {
    const entry: HistoryEntry = {
      id: 'old', nodeId: 'prologue-princeton', chapter: 'Prologue',
      sceneTitle: 'Old scene', kind: 'block', blockType: 'thought',
      text: 'You have, at most, a few days, and a quantum mechanics course behind you.',
      timestamp: 0,
    };
    const node = Object.values(STORY_DATA.nodes).find(n =>
      n.blocks.some(block => block.type === 'thought' && block.text.startsWith('I have, at most')));
    expect(node).toBeDefined();
    expect(historyText({ ...entry, nodeId: node!.id })).toMatch(/^I have/);
    expect(historyText({ ...entry, blockType: 'system', text: 'Acquired [Ledger] (LAB_INFO). LAB_INFO helps.' }))
      .toBe('Acquired [Ledger]. DEUS Calculation Ledger helps.');
  });

  it('makes the interactive guide visible on the title screen', () => {
    const guide = renderToStaticMarkup(<GameGuide onFinish={() => {}} onClose={() => {}} />);
    expect(guide).toContain('Tutorial step 1 of 5');
    expect(guide).toContain('Try Next');
    const start = renderToStaticMarkup(<StartScreen subtitle="Story" hasSavedGame={false}
      endingsMeta={STORY_DATA.endingsMeta} gallery={{ schemaVersion: SAVE_SCHEMA_VERSION, unlocked: {} }}
      onStartNew={() => {}} onImportSaveJson={() => {}} />);
    expect(start).toContain('FIRST TIME HERE?');
    expect(start).toContain('Open Tutorial');
  });
});
