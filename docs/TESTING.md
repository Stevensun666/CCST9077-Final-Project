# Test evidence and developer instructions

## Recorded verification

Executed on **2026-11-23 (Asia/Hong_Kong)** using Windows, Node.js **24.19.0**, Playwright **1.65.1** and installed Google Chrome **157.0.8103.79**.

| Check | Actual result |
| --- | --- |
| `npm test` | 60 passed, 0 failed |
| `npm run validate` | Passed; one expected warning for the intentional `scene-02` loop |
| `npm run test:browser` | 24 passed, 0 failed across desktop, tablet and mobile emulation |
| Full copyable example from STORY_AUTHORING.md | Validated; both ending routes executed successfully |
| Screenshot review | Start, story and ending captures produced at all three sizes; desktop and mobile screenshots visually inspected |
| Existing storyline preservation | Working-file Git blob hash matches the original tracked blob; no diff |

The browser tests open **the real local `index.html` through `file://`**, with browser networking switched offline. The main route test records requests and confirms that no HTTP(S) resource was requested. No development server or network resource is used to load the application.

## Reproduce

From the repository root with Node.js 20+:

```sh
npm test
npm run validate
```

These tests require no dependency installation. Unit tests cover branching and merging, boolean/numeric state, all comparison operators, set/add/decrement effects, hidden/disabled choices, both endings, full restart, immutable snapshots, arithmetic overflow, valid save restoration and rejection of inconsistent paths/state/history/version. Validator tests cover malformed data, duplicate IDs, missing fields/start/targets, ending structure, unknown variables/rules, invalid types, cycles and unreachable nodes. Storage tests exercise read/write/delete failures and ensure clearing does not remove unrelated keys. Static checks verify local resource references and absence of runtime network/module/eval calls.

For actual browser interaction:

```sh
npm ci
npm run test:browser
```

The default channel is the locally installed Google Chrome. If Chrome is absent, install Playwright Chromium once (internet is needed for this developer setup only):

```sh
npx playwright install chromium
```

Then select Chromium for this test process:

```powershell
# Windows PowerShell
$env:PW_CHANNEL = 'chromium'
npm run test:browser
Remove-Item Env:PW_CHANNEL
```

```sh
# macOS / Linux
PW_CHANNEL=chromium npm run test:browser
```

Browser acceptance cases run at **1440×1000**, **768×1024**, and **390×844**, with an additional **320px** overflow check. They exercise:

- Start screen, Start New Game, all demo choices and the branch merge.
- State display/history, guards, hidden choices, disabled choices and both endings.
- Cancelled restart, confirmed restart, Play Again and reset of all state/history.
- Autosave, page refresh, reopening the same local page in another tab, Continue and clear save.
- JSON export download, imported restoration, malformed/tampered/oversized imports and preserved active progress.
- Denied localStorage access, write quota failure, playable in-memory sessions and export/import fallback.
- Corrupted and incompatible browser saves, retained old data and explicit reset/clear prompts.
- Invalid story data rendered as a visible diagnostic.
- Keyboard-only selection and focus, reduced-motion styles, collapsible log and responsive overflow.

Screenshots are written to `artifacts/`; traces and failure evidence go to `test-results/`. These directories are ignored and are not game dependencies. Tests use fresh isolated browser contexts and do not read or modify the user's normal browser profile.

## Scope and remaining manual checks

The recorded results establish Windows Chrome `file://` functionality. Mobile and tablet results use browser emulation, not physical devices. They do not establish compatibility with macOS Safari, Firefox, every browser's local-storage policy, a complete browser-process restart, or assistive technology. No physical network adapter was disabled; browser contexts were explicitly set offline and resource requests checked.

Before a final course submission, open the extracted project on a Mac, repeat both ending routes in Safari/Firefox, test export/import after moving the folder, inspect keyboard focus with a screen reader, and test the team's final story in addition to these placeholder routes. Browser profile policies can prohibit file access or downloads outside this application's control.

Formal story integration will change scene IDs/rules and therefore requires updating the placeholder-specific route tests. `npm run validate` always validates the current story data.
