# Project status — 0.2.0 candidate

Reviewed baseline: `main`, commit `be3bfad8af29e17e04ff585f8759df3134ed21ab` (2026-12-02, Initial commit). Candidate uploaded by the maintainer to `feat/hadith-topic-link`, commit [`98ba8c5a2513c35b7dcffaee8c420b8599832c6e`](https://github.com/serkhelesheyi/discourse-rail-cards/commit/98ba8c5a2513c35b7dcffaee8c420b8599832c6e), [draft PR #1](https://github.com/serkhelesheyi/discourse-rail-cards/pull/1). Review on 2026-12-02 confirmed 18 candidate blob hashes match the prepared patch; 5 original files remain unchanged. No merge, release or target deployment. GitHub connector write access was previously denied (HTTP 403); maintainer uploads via terminal. CI follow-up commit [`dbe542ff3f7cf4cdf6a950d036dae8dd04cbb2e5`](https://github.com/serkhelesheyi/discourse-rail-cards/commit/dbe542ff3f7cf4cdf6a950d036dae8dd04cbb2e5) reviewed on 2026-12-02; the four follow-up files were confirmed. This checkpoint records evidence for that commit only.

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
| GitHub Actions | [PR run 46838167864](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46838167864): 45/45 Node tests passed; Playwright dependency installation failed on Ubuntu 26.04 (`ubuntu-latest`), browser test skipped. Runner pinned to Ubuntu 24.04; [PR run 46838787974](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46838787974) succeeded for `dbe542f` on 2026-12-02: 45/45 Node tests (0 failures, 0 skipped), 8/8 isolated Chromium cases, all job steps successful. Non-blocking Node 20 action-runtime deprecation warning; revisit action versions in maintenance. Actual Ember runtime not exercised. |
| Source review | No additional confirmed code defect identified in static review; actual Ember imports, modifier lifecycle, theme styling and navigation require target runtime checks. |
| Target forum integration | Not run: target Discourse and sidebar versions, site access and real destination paths not supplied. |
| Version 0.3.0 | Not started; gated by 0.2.0. |

## Decisions / assumptions

Three lines per text is the default visual budget. Link is a separate optional field, only internal routes accepted; source remains plain text. Use actual post path when possible; `/p/<post-id>` is an optional permanent post route. Retain random selection per component instance. For an expanded card, the collapse control remains until user collapses it. The visual preview is CSS clipping; assistive technology may read the full underlying text even when visually collapsed. Actual font rendering, icon mirroring, modifier lifecycle and subpath navigation must be verified on target Discourse. No compatibility bounds guessed.

## Next single action

Obtain verified public post URL(s) for the existing hadith collection and the target Discourse, sidebar dependency and theme versions. Add real `topicUrl` values on the existing PR branch, rerun CI, and preview the exact candidate revision in a separate test theme or staging site. Complete and record the T01–T14 acceptance checklist before merge. No merge or production update yet. For new sessions, read `AGENTS.md` first.
