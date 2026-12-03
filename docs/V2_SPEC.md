# CCST9077 Final Project (v2) — Design & Architecture Spec

## 1. Overview & Tech Stack
- **Branch**: `v2` (clean rewrite; legacy prototype preserved on `main`).
- **Stack**: Vite + React + TypeScript (zero backend, static build ready for local preview or GitHub Pages).
- **Language**: Unified English for both story content and UI chrome.
- **Source Story**: `docs/Final Project文字终稿.docx` (Prologue -> Chapter 1 -> Chapter 2 -> Chapter 3 -> Final Chapter -> Endings 1–4).

## 2. Modular Architecture (Strict Decoupling)
```text
src/
├── types/
│   └── story.ts            # Core TypeScript interfaces (nodes, blocks, choices, state, items, transitions, quizzes)
├── engine/
│   ├── storyEngine.ts      # Pure TS state machine (no React/DOM): transitions, conditions, effects, history, snapshot/restore
│   ├── validator.ts        # Graph & schema validator (reachability, broken targets, quiz/minigame integrity)
│   └── storage.ts          # Exception-safe localStorage autosave, Ending Gallery persistence, JSON export/import
├── audio/
│   └── sfx.ts              # Lightweight Web Audio API retro pixel synth (typewriter blip, click, item get, alarm, transition) + mute toggle
├── data/
│   ├── items.ts            # Metadata for LAB_INFO, BOX_EVIDENCE, ALICE_SUPPORT, BELL_EVIDENCE
│   ├── scienceNotes.ts     # Science Note cards (Ch1 Magic Box, Ch2 No-Signaling, Ch3 Bell/CHSH)
│   ├── quiz.ts             # 5 CCST9077 quantum physics MCQs for Final Chapter Illusion Challenge
│   ├── chapters/
│   │   ├── prologue.ts
│   │   ├── chapter1.ts
│   │   ├── chapter2.ts
│   │   ├── chapter3.ts
│   │   └── finalChapter.ts
│   ├── endings.ts          # END 1 (complete), END 2 (draft), END 3 & END 4 (modular placeholders ready for final copy)
│   └── storyGraph.ts       # Combines all chapters + endings into the validated StoryDefinition
├── assets/
│   └── pixel/
│       ├── characters/     # Pure SVG pixel-art character sprites with expression variants
│       │   ├── YouSprite.tsx
│       │   ├── EinsteinSprite.tsx    # calm | manic | weary
│       │   ├── AliceSprite.tsx       # neutral | worried | determined
│       │   └── MinorSprites.tsx      # Prof. Yang, Classmate
│       ├── items/          # Pure SVG pixel-art item icons (16x16 / 24x24 grid)
│       │   └── ItemIcons.tsx         # LAB_INFO, BOX_EVIDENCE, ALICE_SUPPORT, BELL_EVIDENCE
│       └── backgrounds/    # Atmospheric pixel/retro-sci-fi stage backdrops per setting
│           └── StageBackdrop.tsx     # lecture-hall | princeton-campus | lab | cell | central-deus | illusion
├── components/
│   ├── StartScreen.tsx     # Title screen, New Game / Continue, Ending Gallery modal, Import Save
│   ├── StageView.tsx       # Top VN stage: backdrop + left/right character sprites + active speaker highlight
│   ├── DialogueBox.tsx     # Distinct rendering for [narration], [dialogue], [thought], [system] + click/Space advance + Skip
│   ├── ChoicePanel.tsx     # Branch choice buttons with condition checks & visual state
│   ├── InventoryBar.tsx    # HUD displaying acquired pixel-art items with hover/click inspection
│   ├── SceneTransition.tsx # Full-screen transition overlays: chapter-curtain, time-warp, shake, dimension-warp, whiteout, crossfade
│   ├── BacklogModal.tsx    # Scrollable transcript of read blocks & choices
│   ├── ScienceNoteModal.tsx# Reusable popup for quantum physics explanations
│   ├── SaveToolbar.tsx     # Autosave status, JSON export/import, Mute toggle, Restart/Home confirmation
│   └── minigames/
│       ├── MorseLockGame.tsx         # Ch2 interactive keypad + 0-9 Morse reference chart (code: 0314)
│       ├── ChshChartWidget.tsx       # Ch3 animated 75% vs 85% trial win-rate visualizer
│       └── IllusionQuizGame.tsx      # Final Ch 5-question quiz (required: 5 - LAB_INFO - ALICE_SUPPORT)
├── styles/
│   └── main.css            # Dark retro-sci-fi / pixel-refined theme + keyframe animations + prefers-reduced-motion
├── App.tsx
└── main.tsx
```

## 3. Core Content & Mechanics Rules
1. **Block Separation**: Every scene's body is an ordered array of typed blocks:
   - `narration`: Scene descriptions & actions.
   - `dialogue`: Spoken lines bound to `speaker` (`you` | `einstein` | `alice` | `prof-yang` | `classmate`) and `expression`.
   - `thought`: Protagonist internal monologue (visually distinct italic/dashed style).
   - `system`: Item acquisitions, state changes, or warnings.
2. **State & Items**:
   - `LAB_INFO` (Prologue Choice 1B)
   - `BOX_EVIDENCE` (Chapter 1 Choice 2B)
   - `ALICE_SUPPORT` (Chapter 2 Choice 5B — also satisfies `ALICE_HELP` in Final Chapter)
   - `BELL_EVIDENCE` (Chapter 3 Choice 6B)
   - Optional flavor flags: `EINSTEIN_TRUST` (1A/2C), `ALICE_TRUST` (1C)
3. **Final Chapter Logic**:
   - **Choice 7A (Reason with Einstein)**: Requires `BOX_EVIDENCE && BELL_EVIDENCE` -> **END 1 (Reality)**. Otherwise falls through to the **Choice 7B** confrontation branch.
   - **Choice 7B (Confront Einstein Directly)**: Triggers `IllusionQuizGame` with 5 CCST9077 quantum physics MCQs. Passing threshold = `5 - (LAB_INFO ? 1 : 0) - (ALICE_SUPPORT ? 1 : 0)` (i.e., 5/5 with neither, 4/5 with one, 3/5 with both). Pass -> **END 2 (Death of the Genius)**; Fail -> **END 3 (The Perfect Universe)**.
   - **Choice 7C (Side with Einstein)** -> **END 3 (The Perfect Universe)**.
   - **Choice 7D (Sabotage the Machine)** -> **END 4 (Zero)**.
4. **Unfinished Endings**:
   - END 1 is complete.
   - END 2 uses the current draft text with a subtle author note.
   - END 3 & END 4 are fully reachable endings with clear `[DRAFT PLACEHOLDER]` copy in `src/data/endings.ts` so team members can drop in final text later without touching engine or UI code.
5. **Scene Transitions**:
   - `chapter-curtain`, `time-warp`, `shake`, `dimension-warp`, `whiteout`, `crossfade` (all respecting `prefers-reduced-motion`).
6. **Testing & Verification**:
   - Unit tests (Vitest) for `storyEngine`, `validator`, `storage`, and all 4 ending routes + quiz threshold math.
   - Production build (`npm run build`) must succeed cleanly with zero TypeScript errors.
   - Browser E2E verification across desktop and mobile viewports covering VN advance, sprites, item HUD, Morse minigame, Science Note modal, CHSH widget, Illusion Quiz, transitions, and save/load.
