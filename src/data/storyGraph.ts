import type { StoryDefinition, StoryFlags } from '@/types/story';
import { CHAPTER_1_NODES } from '@/data/chapters/chapter1';
import { CHAPTER_2_NODES } from '@/data/chapters/chapter2';
import { CHAPTER_3_NODES } from '@/data/chapters/chapter3';
import { FINAL_CHAPTER_NODES } from '@/data/chapters/finalChapter';
import { PROLOGUE_NODES } from '@/data/chapters/prologue';
import { ENDING_NODES, ENDINGS_META } from '@/data/endings';
import { ITEMS } from '@/data/items';
import { QUIZ_QUESTIONS } from '@/data/quiz';
import { SCIENCE_NOTES } from '@/data/scienceNotes';

export const INITIAL_FLAGS: StoryFlags = {
  LAB_INFO: false,
  BOX_EVIDENCE: false,
  ALICE_SUPPORT: false,
  BELL_EVIDENCE: false,
  EINSTEIN_TRUST: false,
  ALICE_TRUST: false,
};

export const STORY_DATA: StoryDefinition = {
  id: 'deus-1955',
  version: '2.0.0',
  title: 'DEUS // 1955',
  subtitle: 'A CCST9077 Quantum Physics Interactive Story',
  startNodeId: 'prologue-lecture',
  initialFlags: INITIAL_FLAGS,
  nodes: {
    ...PROLOGUE_NODES,
    ...CHAPTER_1_NODES,
    ...CHAPTER_2_NODES,
    ...CHAPTER_3_NODES,
    ...FINAL_CHAPTER_NODES,
    ...ENDING_NODES,
  },
  items: ITEMS,
  scienceNotes: SCIENCE_NOTES,
  quizQuestions: QUIZ_QUESTIONS,
  endingsMeta: ENDINGS_META,
};
