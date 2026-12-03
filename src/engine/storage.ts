import {
  ENDING_IDS,
  SAVE_SCHEMA_VERSION,
  type EndingGalleryEntry,
  type EndingGalleryState,
  type EndingId,
  type SaveSnapshot,
} from '../types/story.ts';
import { assertValidSaveSnapshot, cloneGameState } from './storyEngine.ts';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const PROGRESS_STORAGE_KEY = 'ccst9077-deus-1955-v2:progress';
export const ENDING_GALLERY_STORAGE_KEY = 'ccst9077-deus-1955-v2:ending-gallery';
export const MAX_SNAPSHOT_IMPORT_BYTES = 1024 * 1024; // 1 MiB

const ENDING_SET = new Set<string>(ENDING_IDS);

function resolveStorage(customStorage?: StorageLike): StorageLike | null {
  if (customStorage) {
    return customStorage;
  }
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
      return globalThis.localStorage ?? null;
    }
  } catch {
    return null;
  }
  return null;
}

function createEmptyEndingGallery(): EndingGalleryState {
  return {
    schemaVersion: SAVE_SCHEMA_VERSION,
    unlocked: {},
  };
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getUtf8ByteLength(text: string): number {
  return new TextEncoder().encode(text).length;
}

function cloneSnapshot(snapshot: SaveSnapshot): SaveSnapshot {
  return {
    schemaVersion: snapshot.schemaVersion,
    savedAt: snapshot.savedAt,
    state: cloneGameState(snapshot.state),
  };
}

/**
 * Persists a validated `SaveSnapshot` into storage. Returns `false` if storage
 * is unavailable or throws (e.g., quota exceeded or private mode restriction).
 */
export function saveProgress(
  snapshot: SaveSnapshot,
  storage?: StorageLike,
): boolean {
  const target = resolveStorage(storage);
  if (!target) {
    return false;
  }
  try {
    assertValidSaveSnapshot(snapshot);
    target.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(snapshot));
    return true;
  } catch {
    return false;
  }
}

/**
 * Loads and validates a saved `SaveSnapshot` from storage.
 * Returns `null` if missing, corrupted, incompatible, or if storage throws.
 */
export function loadProgress(storage?: StorageLike): SaveSnapshot | null {
  const target = resolveStorage(storage);
  if (!target) {
    return null;
  }
  try {
    const raw = target.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    assertValidSaveSnapshot(parsed);
    return cloneSnapshot(parsed);
  } catch {
    return null;
  }
}

/**
 * Clears the saved game progress from storage.
 */
export function clearProgress(storage?: StorageLike): boolean {
  const target = resolveStorage(storage);
  if (!target) {
    return false;
  }
  try {
    target.removeItem(PROGRESS_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

/**
 * Loads the persisted Ending Gallery state, safely falling back to an empty
 * gallery when missing or corrupted.
 */
export function loadEndingGallery(storage?: StorageLike): EndingGalleryState {
  const target = resolveStorage(storage);
  if (!target) {
    return createEmptyEndingGallery();
  }
  try {
    const raw = target.getItem(ENDING_GALLERY_STORAGE_KEY);
    if (!raw) {
      return createEmptyEndingGallery();
    }
    const parsed: unknown = JSON.parse(raw);
    if (
      !isPlainObject(parsed) ||
      parsed.schemaVersion !== SAVE_SCHEMA_VERSION ||
      !isPlainObject(parsed.unlocked)
    ) {
      return createEmptyEndingGallery();
    }

    const sanitizedUnlocked: Partial<Record<EndingId, EndingGalleryEntry>> = {};
    for (const [key, entry] of Object.entries(parsed.unlocked)) {
      if (!ENDING_SET.has(key) || !isPlainObject(entry)) {
        continue;
      }
      if (
        typeof entry.unlockedAt === 'number' &&
        Number.isFinite(entry.unlockedAt) &&
        typeof entry.count === 'number' &&
        Number.isInteger(entry.count) &&
        entry.count >= 1
      ) {
        sanitizedUnlocked[key as EndingId] = {
          unlockedAt: entry.unlockedAt,
          count: entry.count,
        };
      }
    }

    return {
      schemaVersion: SAVE_SCHEMA_VERSION,
      unlocked: sanitizedUnlocked,
    };
  } catch {
    return createEmptyEndingGallery();
  }
}

/**
 * Records an unlocked ending in the Ending Gallery and persists it safely.
 */
export function recordEndingUnlock(
  endingId: EndingId,
  storage?: StorageLike,
): EndingGalleryState {
  const current = loadEndingGallery(storage);
  const existing = current.unlocked[endingId];
  const next: EndingGalleryState = {
    schemaVersion: SAVE_SCHEMA_VERSION,
    unlocked: {
      ...current.unlocked,
      [endingId]: {
        unlockedAt: existing ? existing.unlockedAt : Date.now(),
        count: existing ? existing.count + 1 : 1,
      },
    },
  };

  const target = resolveStorage(storage);
  if (target) {
    try {
      target.setItem(ENDING_GALLERY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors and still return the updated in-memory gallery.
    }
  }

  return next;
}

/**
 * Clears the persisted Ending Gallery from storage.
 */
export function clearEndingGallery(storage?: StorageLike): boolean {
  const target = resolveStorage(storage);
  if (!target) {
    return false;
  }
  try {
    target.removeItem(ENDING_GALLERY_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

/**
 * Serializes a `SaveSnapshot` into pretty-printed JSON for file export.
 */
export function exportSnapshotJson(snapshot: SaveSnapshot): string {
  assertValidSaveSnapshot(snapshot);
  return JSON.stringify(snapshot, null, 2);
}

/**
 * Parses and strictly validates an imported save JSON string.
 * Enforces `<= 1 MiB` byte size, valid JSON syntax, and valid `SaveSnapshot` schema.
 */
export function parseImportedSnapshotJson(jsonText: string): SaveSnapshot {
  if (typeof jsonText !== 'string') {
    throw new Error('Save import failed: expected JSON string.');
  }
  if (getUtf8ByteLength(jsonText) > MAX_SNAPSHOT_IMPORT_BYTES) {
    throw new Error('Save import failed: file exceeds the 1 MiB size limit.');
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'malformed JSON';
    throw new Error(`Save import failed: invalid JSON (${detail}).`);
  }

  assertValidSaveSnapshot(parsed);
  return cloneSnapshot(parsed);
}
