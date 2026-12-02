# Project status — 0.2.0 released / 0.3.0 discovery

Released baseline: `main` and `feat/hadith-admin-settings` both point to `7ec180da94e021d01873b798ce08bd4606ec4f45` as checked on 2026-12-02. [PR #1](https://github.com/serkhelesheyi/discourse-rail-cards/pull/1) merged on 2026-12-02; annotated tag `v0.2.0` resolves to that merge commit; [Release](https://github.com/serkhelesheyi/discourse-rail-cards/releases/tag/v0.2.0) is published, neither draft nor prerelease. This documentation follow-up targets only `feat/hadith-admin-settings`; no runtime code changes. Historical candidate evidence below is retained.

| Item | Status / evidence |
| --- | --- |
| Repository source review | All 11 files read from GitHub; baseline recorded. |
| Hadith UI and URL validator | Candidate source implemented. Maintainer supplied URLs for `hekmat-3` and `0001`; full absolute URLs were rejected by the existing validator. GitHub review confirms the two strings now read `/t/6738` and `/t/6739`; no quotations or translations changed. Public accessibility and matching post content still require maintainer verification. |
| Other cards | Source files unchanged; styles outside hadith-specific block preserved. |
| Docs and metadata | Candidate files prepared; 0.2.0 version, metadata links; existing license unchanged. |
| Node tests | 45/45 previously passed locally with Node v22.16.0. Added bundled-data regression test: 45 passed / 1 failed before URL correction; 46/46 passed after correction locally with Node v22.16.0. |
| Chromium fixture | 8/8 layout cases passed locally using Python Playwright 1.57.0 and system Chromium. Real Ember render not exercised. |
| Metadata and locales | JSON and YAML parsed; Persian/English rail keys match. |
| Patch application | Six original changed files matched GitHub blob SHAs; local git apply/check, byte comparison of 18 changed/new files, and reverse-check passed. |
| GitHub Actions | [PR run 46838167864](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46838167864): 45/45 Node tests passed; Playwright dependency installation failed on Ubuntu 26.04 (`ubuntu-latest`), browser test skipped. Runner pinned to Ubuntu 24.04; [PR run 46838787974](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46838787974) succeeded for `dbe542f` on 2026-12-02: 45/45 Node tests (0 failures, 0 skipped), 8/8 isolated Chromium cases, all job steps successful. Non-blocking Node 20 action-runtime deprecation warning; revisit action versions in maintenance. Latest reviewed [PR run 46841515811](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46841515811) also passed 45 Node tests and 8 isolated browser cases for `302391d`. Latest [PR run 46842900501](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46842900501) succeeded for `d0a187f` on 2026-12-02: 46/46 Node tests, zero failures or skips, 8/8 isolated Chromium cases; all job steps succeeded. The Node 20 action-runtime warning remains non-blocking. CI does not exercise Ember runtime. |
| Source review | No additional confirmed code defect identified in static review; actual Ember imports, modifier lifecycle, theme styling and navigation require target runtime checks. |
| Target forum integration | Maintainer reported on 2026-12-02 that the component installed and worked without issues. Exact installed revision, Discourse/sidebar versions, test environment and individual T01–T14 outcomes are not yet documented. Both destinations require explicit public-access and content confirmation. See [acceptance record](docs/ACCEPTANCE-0.2.0.md). |
| Released main CI | [Run 46908432474](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46908432474) on the merge SHA: logs confirm 46/46 unit tests (0 failed/skipped) and 8 isolated Chromium cases; no Ember runtime. |
| Documentation checkpoint validation | Local Node v24.22.3: 46/46 tests passed. Local browser suite could not launch Chromium (browser executable missing); no new browser pass claimed. The released main CI browser result remains verified. |
| Version 0.3.0 | Architecture discovery only; implementation gated by outstanding target acceptance and installed-version confirmation. |

## Decisions / assumptions

Three lines per text is the default visual budget. Link is a separate optional field, only internal routes accepted; source remains plain text. Use actual post path when possible; `/p/<post-id>` is an optional permanent post route. Retain random selection per component instance. For an expanded card, the collapse control remains until user collapses it. The visual preview is CSS clipping; assistive technology may read the full underlying text even when visually collapsed. Actual font rendering, icon mirroring, modifier lifecycle and subpath navigation must be verified on target Discourse. No compatibility bounds guessed.

## Next single action

Record the installed Discourse and Right Sidebar Blocks revisions, target environment, destination checks and individual T01–T14 outcomes in `docs/ACCEPTANCE-0.2.0.md`; the release already exists and must not be repeated. Confirm the architecture proposal in `docs/ARCHITECTURE.md` before implementing 0.3.0. Unrecorded runtime checks remain unverified.
