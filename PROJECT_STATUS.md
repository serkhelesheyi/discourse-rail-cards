# Project status — 0.2.0 candidate

Reviewed baseline: `main`, commit `be3bfad8af29e17e04ff585f8759df3134ed21ab` (2026-12-02, Initial commit). Candidate uploaded by the maintainer to `feat/hadith-topic-link`, commit [`98ba8c5a2513c35b7dcffaee8c420b8599832c6e`](https://github.com/serkhelesheyi/discourse-rail-cards/commit/98ba8c5a2513c35b7dcffaee8c420b8599832c6e), [draft PR #1](https://github.com/serkhelesheyi/discourse-rail-cards/pull/1). Review on 2026-12-02 confirmed 18 candidate blob hashes match the prepared patch; 5 original files remain unchanged. No merge, release or target deployment. GitHub connector write access was previously denied (HTTP 403); maintainer uploads via terminal. CI follow-up commit [`dbe542ff3f7cf4cdf6a950d036dae8dd04cbb2e5`](https://github.com/serkhelesheyi/discourse-rail-cards/commit/dbe542ff3f7cf4cdf6a950d036dae8dd04cbb2e5) reviewed on 2026-12-02; the four follow-up files were confirmed. The maintainer then pushed two topic URLs in commit [`302391df33108fcda954ed4f8ee50b2083b76e03`](https://github.com/serkhelesheyi/discourse-rail-cards/commit/302391df33108fcda954ed4f8ee50b2083b76e03). This checkpoint records the review of that commit and the proposed follow-up; it does not claim a subsequent push.

| Item | Status / evidence |
| --- | --- |
| Repository source review | All 11 files read from GitHub; baseline recorded. |
| Hadith UI and URL validator | Candidate source implemented. Maintainer supplied URLs for `hekmat-3` and `0001`; full absolute URLs were rejected by the existing validator. Follow-up converts only those two strings to `/t/6738` and `/t/6739`; no quotations or translations changed. Public accessibility and matching post content still require maintainer verification. |
| Other cards | Source files unchanged; styles outside hadith-specific block preserved. |
| Docs and metadata | Candidate files prepared; 0.2.0 version, metadata links; existing license unchanged. |
| Node tests | 45/45 previously passed locally with Node v22.16.0. Added bundled-data regression test: 45 passed / 1 failed before URL correction; 46/46 passed after correction locally with Node v22.16.0. |
| Chromium fixture | 8/8 layout cases passed locally using Python Playwright 1.57.0 and system Chromium. Real Ember render not exercised. |
| Metadata and locales | JSON and YAML parsed; Persian/English rail keys match. |
| Patch application | Six original changed files matched GitHub blob SHAs; local git apply/check, byte comparison of 18 changed/new files, and reverse-check passed. |
| GitHub Actions | [PR run 46838167864](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46838167864): 45/45 Node tests passed; Playwright dependency installation failed on Ubuntu 26.04 (`ubuntu-latest`), browser test skipped. Runner pinned to Ubuntu 24.04; [PR run 46838787974](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46838787974) succeeded for `dbe542f` on 2026-12-02: 45/45 Node tests (0 failures, 0 skipped), 8/8 isolated Chromium cases, all job steps successful. Non-blocking Node 20 action-runtime deprecation warning; revisit action versions in maintenance. Latest reviewed [PR run 46841515811](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46841515811) also passed 45 Node tests and 8 isolated browser cases for `302391d`. New 46-test CI run pending follow-up push. Actual Ember runtime not exercised. |
| Source review | No additional confirmed code defect identified in static review; actual Ember imports, modifier lifecycle, theme styling and navigation require target runtime checks. |
| Target forum integration | Not run: target Discourse and sidebar versions unknown. Both supplied URLs could not be opened from review environment; maintainer must verify content and access as a guest. |
| Version 0.3.0 | Not started; gated by 0.2.0. |

## Decisions / assumptions

Three lines per text is the default visual budget. Link is a separate optional field, only internal routes accepted; source remains plain text. Use actual post path when possible; `/p/<post-id>` is an optional permanent post route. Retain random selection per component instance. For an expanded card, the collapse control remains until user collapses it. The visual preview is CSS clipping; assistive technology may read the full underlying text even when visually collapsed. Actual font rendering, icon mirroring, modifier lifecycle and subpath navigation must be verified on target Discourse. No compatibility bounds guessed.

## Next single action

Apply and push the URL-format/data-regression follow-up on the existing PR branch, confirm CI (46 Node tests and 8 browser cases), then verify both destinations as a guest and preview the exact corrected revision on a separate test theme or staging site. Record versions and T01–T14 results before merge. No production update yet. For new sessions, read `AGENTS.md` first.
