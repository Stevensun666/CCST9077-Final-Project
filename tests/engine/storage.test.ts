import { describe, expect, it } from 'vitest';
import { SAVE_SCHEMA_VERSION, type SaveSnapshot } from '../../src/types/story.ts';
import {
  ENDING_GALLERY_STORAGE_KEY,
  MAX_SNAPSHOT_IMPORT_BYTES,
  PROGRESS_STORAGE_KEY,
  clearEndingGallery,
  clearProgress,
  exportSnapshotJson,
  loadEndingGallery,
  loadProgress,
  parseImportedSnapshotJson,
  recordEndingUnlock,
  saveProgress,
  type StorageLike,
} from '../../src/engine/storage.ts';

function createMemoryStorage(): StorageLike {
  const store = new Map<string, string>();
  return {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => {
      store.set(key, value);
    },
    removeItem: (key) => {
      store.delete(key);
    },
  };
}

function createSampleSnapshot(): SaveSnapshot {
  return {
    schemaVersion: SAVE_SCHEMA_VERSION,
    savedAt: 1_700_000_000_000,
    state: {
      storyId: 'deus-1955',
      storyVersion: '2.0.0',
      currentNodeId: 'ch1-lab',
      currentBlockIndex: 1,
      flags: {
        LAB_INFO: true,
        BOX_EVIDENCE: false,
        ALICE_SUPPORT: false,
        BELL_EVIDENCE: false,
        EINSTEIN_TRUST: false,
        ALICE_TRUST: false,
      },
      visitedNodeIds: ['prologue', 'ch1-lab'],
      unlockedEndings: ['end-1-reality'],
      history: [
        {
          id: 'hist-1',
          nodeId: 'prologue',
          chapter: 'Prologue',
          sceneTitle: 'Lecture Hall',
          kind: 'block',
          blockType: 'narration',
          text: 'Opening scene.',
          timestamp: 1_700_000_000_000,
        },
      ],
      completedMinigameNodeIds: [],
      seenScienceNoteIds: ['magic-box-superposition'],
      startedAt: 1_699_999_900_000,
      updatedAt: 1_700_000_000_000,
    },
  };
}

describe('storage progress & ending gallery persistence', () => {
  it('saves, loads, and clears progress cleanly', () => {
    const storage = createMemoryStorage();
    const snapshot = createSampleSnapshot();

    expect(loadProgress(storage)).toBeNull();
    expect(saveProgress(snapshot, storage)).toBe(true);

    const loaded = loadProgress(storage);
    expect(loaded).toEqual(snapshot);
    expect(loaded).not.toBe(snapshot);

    expect(clearProgress(storage)).toBe(true);
    expect(loadProgress(storage)).toBeNull();
  });

  it('returns null when stored progress JSON is corrupted or invalid schema', () => {
    const storage = createMemoryStorage();
    storage.setItem(PROGRESS_STORAGE_KEY, '{not-valid-json');
    expect(loadProgress(storage)).toBeNull();

    storage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({ ...createSampleSnapshot(), schemaVersion: 999 }),
    );
    expect(loadProgress(storage)).toBeNull();
  });

  it('handles storage exceptions (QuotaExceededError / SecurityError) and missing global localStorage safely', () => {
    const throwingStorage: StorageLike = {
      getItem: () => {
        throw new Error('SecurityError');
      },
      setItem: () => {
        throw new Error('QuotaExceededError');
      },
      removeItem: () => {
        throw new Error('SecurityError');
      },
    };

    const snapshot = createSampleSnapshot();
    expect(saveProgress(snapshot, throwingStorage)).toBe(false);
    expect(loadProgress(throwingStorage)).toBeNull();
    expect(clearProgress(throwingStorage)).toBe(false);
    expect(loadEndingGallery(throwingStorage)).toEqual({
      schemaVersion: SAVE_SCHEMA_VERSION,
      unlocked: {},
    });
    expect(clearEndingGallery(throwingStorage)).toBe(false);

    // Without custom storage in Node environment, all operations must stay exception-safe
    expect(loadProgress()).toBeNull();
    expect(saveProgress(snapshot)).toBe(false);
    expect(clearProgress()).toBe(false);
    expect(loadEndingGallery().unlocked).toEqual({});
  });

  it('records ending unlocks, preserves first unlockedAt, increments count, and sanitizes corrupt gallery data', () => {
    const storage = createMemoryStorage();

    const first = recordEndingUnlock('end-1-reality', storage);
    expect(first.unlocked['end-1-reality']?.count).toBe(1);
    const firstUnlockedAt = first.unlocked['end-1-reality']?.unlockedAt;

    const second = recordEndingUnlock('end-1-reality', storage);
    expect(second.unlocked['end-1-reality']?.count).toBe(2);
    expect(second.unlocked['end-1-reality']?.unlockedAt).toBe(firstUnlockedAt);

    // Corrupt gallery recovers gracefully
    storage.setItem(ENDING_GALLERY_STORAGE_KEY, 'corrupt-json');
    expect(loadEndingGallery(storage)).toEqual({
      schemaVersion: SAVE_SCHEMA_VERSION,
      unlocked: {},
    });

    expect(clearEndingGallery(storage)).toBe(true);
  });

  it('exports and parses snapshot JSON while rejecting oversized, malformed, or invalid snapshots', () => {
    const snapshot = createSampleSnapshot();
    const json = exportSnapshotJson(snapshot);
    const parsed = parseImportedSnapshotJson(json);
    expect(parsed).toEqual(snapshot);

    expect(() => parseImportedSnapshotJson('{bad')).toThrow(/invalid JSON/i);

    const wrongVersion = JSON.stringify({ ...snapshot, schemaVersion: 42 });
    expect(() => parseImportedSnapshotJson(wrongVersion)).toThrow(/schemaVersion/i);

    const missingFlag = JSON.stringify({
      ...snapshot,
      state: {
        ...snapshot.state,
        flags: { LAB_INFO: true },
      },
    });
    expect(() => parseImportedSnapshotJson(missingFlag)).toThrow(/BOX_EVIDENCE/);

    const oversized = ' '.repeat(MAX_SNAPSHOT_IMPORT_BYTES + 1);
    expect(() => parseImportedSnapshotJson(oversized)).toThrow(/1 MiB/i);
  });
});
