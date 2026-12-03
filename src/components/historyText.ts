import { STORY_DATA } from '../data/storyGraph';
import type { HistoryEntry } from '../types/story';

const flagNames: Record<string, string> = {
  LAB_INFO: 'DEUS Calculation Ledger',
  BOX_EVIDENCE: 'Magic Box Trial Record',
  ALICE_SUPPORT: "Alice's Cooperation",
  BELL_EVIDENCE: 'CHSH Quantum Violation Log',
  EINSTEIN_TRUST: "Einstein's trust",
  ALICE_TRUST: "Alice's trust",
};

export function historyText(entry: HistoryEntry): string {
  if (entry.kind === 'block' && entry.blockType === 'thought') {
    const thoughts = STORY_DATA.nodes[entry.nodeId]?.blocks.filter(block => block.type === 'thought');
    if (thoughts?.length === 1) return thoughts[0].text;
  }

  return entry.text
    .replace(/\s*\((?:LAB_INFO|BOX_EVIDENCE|ALICE_SUPPORT|BELL_EVIDENCE|EINSTEIN_TRUST|ALICE_TRUST)\)/g, '')
    .replace(/\b(?:LAB_INFO|BOX_EVIDENCE|ALICE_SUPPORT|BELL_EVIDENCE|EINSTEIN_TRUST|ALICE_TRUST)\b/g,
      flag => flagNames[flag]);
}
