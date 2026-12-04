# CCST9077 — Group 15 Final Project

## Project Overview

This project adapts a script into an interactive web-based game.

In this game, you will play as a university student who travels back to 1955. Using knowledge of quantum mechanics and quantum information, you must uncover and stop the evil plan devised by the mad scientist Einstein. The game combines interactive storytelling with a series of mini-games, while introducing players to key concepts in quantum mechanics and quantum information.



## Getting Started

The project is available online through the following website:

- **Game:** [https://stevensun666.github.io/CCST9077-Final-Project/](https://stevensun666.github.io/CCST9077-Final-Project/)

## Directory Structure

- `docs/` — Story manuscripts (`Final Project文字终稿(1)_全结局.docx`) and architecture specifications (`V2_SPEC.md`)
- `src/types/` — Shared TypeScript type definitions
- `src/engine/` — TypeScript state machine, narrative validator, and error-safe save system
- `src/audio/` — Lightweight, retro-style pixel sound effects generated with Web Audio
- `src/data/` — Structured storyline for five chapters, four complete endings, items, educational cards, and a five-question quantum physics quiz
- `src/assets/pixel/` — Code-generated, pixel-style SVG character portraits, item icons, and atmospheric scene backgrounds
- `src/components/` — Visual novel stage, split text box, transition effects, and three interactive mini-games
- `tests/` — Vitest unit tests and integration tests covering all ending paths
