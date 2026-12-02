# Project status — 0.2.0 candidate

Reviewed baseline: `main`, commit `be3bfad8af29e17e04ff585f8759df3134ed21ab` (2026-12-02, Initial commit). Current package is an uncommitted change set prepared against that baseline. GitHub connector reported `pull: true`, `push: false`; no remote branch, commit, PR, merge, CI run or deployment was created by the assistant.

| Item | Status / evidence |
| --- | --- |
| Repository source review | All 11 files read from GitHub; baseline recorded. |
| Hadith UI and URL validator | Candidate source implemented. Existing `hadiths.js` left unchanged; no real forum URLs supplied. |
| Other cards | Source files unchanged; styles outside hadith-specific block preserved. |
| Docs and metadata | Candidate files prepared; 0.2.0 version, metadata links; existing license unchanged. |
| Node tests | 45/45 passed locally with Node v22.16.0. |
| Chromium fixture | 8/8 layout cases passed locally using Python Playwright 1.57.0 and system Chromium. Real Ember render not exercised. |
| Metadata and locales | JSON and YAML parsed; Persian/English rail keys match. |
| Patch application | Six original changed files matched GitHub blob SHAs; local git apply/check, byte comparison of 18 changed/new files, and reverse-check passed. |
| GitHub Actions | Workflow provided, not run remotely. |
| Target forum integration | Not run: target Discourse and sidebar versions, site access and real destination paths not supplied. |
| Version 0.3.0 | Not started; gated by 0.2.0. |

## Decisions / assumptions

Three lines per text is the default visual budget. Link is a separate optional field, only internal routes accepted; source remains plain text. Use actual post path when possible; `/p/<post-id>` is an optional permanent post route. Retain random selection per component instance. For an expanded card, the collapse control remains until user collapses it. The visual preview is CSS clipping; assistive technology may read the full underlying text even when visually collapsed. Actual font rendering, icon mirroring, modifier lifecycle and subpath navigation must be verified on target Discourse. No compatibility bounds guessed.

## Next single action

Apply the verified change set to a new branch, add at least one real public `topicUrl` (review source and permissions), then complete target-forum testing before release. After GitHub write access is available, record actual branch/commit and CI status here. For new sessions, read `AGENTS.md` first.
