# Acceptance record — 0.2.0 published release

## Evidence already available (2026-12-02)

- Reviewed candidate: `d0a187f6827a280d34fe14a5b2673f832d8923ef`, [PR #1](https://github.com/serkhelesheyi/discourse-rail-cards/pull/1).
- [CI run 46842900501](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46842900501): 46 unit tests passed, zero failed/skipped; 8 isolated Chromium layout cases passed. No Ember integration test in CI.
- Maintainer reports successful installation and operation without issues. This is general runtime evidence, not individual confirmation of every case below.

## Maintainer: remaining retrospective acceptance evidence

- Test date: pending
- Installed candidate commit or archive provenance: pending
- Discourse version: `v2026.12.0-latest-90-gceeee374c` (`ceeee374cf09ab3c598a9a56f99042bdcc85d880`), reported directly from the installed Git checkout in the app container.
- Right Sidebar Blocks version or revision: pending
- Theme and environment (staging/test/production): pending
- Browser/version: pending
- `/t/6738` contains `hekmat-3` and is publicly accessible as guest: pending
- `/t/6739` contains `0001` and is publicly accessible as guest: pending
- Backup/rollback revision and method: pending

Use PASS, FAIL, NOT TESTED or N/A (with a reason). Do not mark an unexecuted test PASS. See [TESTING.md](TESTING.md) for full scenarios; use isolated fixture data only on staging/test installations for exceptional data cases.

| ID | Scenario | Result / evidence |
| --- | --- | --- |
| T01 | Installation and all three blocks, no relevant console errors | Pending |
| T02 | Short linked hadith, no unnecessary toggle | Pending |
| T03 | Long Arabic, short Persian, expansion | Pending |
| T04 | Long Persian / both long, expansion | Pending |
| T05 | Missing translation, missing/invalid link, empty collection | Pending |
| T06 | Topic and exact post navigation, both preview states | Pending |
| T07 | Subpath navigation if applicable | Pending |
| T08 | Multiline / long unbroken text, zoom, fonts, resize | Pending |
| T09 | RTL/LTR, narrow/wide, light/dark | Pending |
| T10 | Keyboard and assistive technology | Pending |
| T11 | Route transitions and repeated mounts, observer cleanup | Pending |
| T12 | Other cards and fallback/invalid configuration behavior | Pending |
| T13 | Guest / low privilege, public content and no hadith fetch | Pending |
| T14 | Rollback tested | Pending |

- Explicit per-case acceptance sign-off: not recorded; maintainer reports successful installation and operation.
- Maintainer also reported successful tests and requested continuation; the scope of the report does not identify individual T01–T14 scenarios. Do not mark the pending rows PASS on that basis.
- Subsequent explicit maintainer confirmation on 2026-12-02: manual practical tests were performed on the forum and all worked correctly, following the request to confirm outstanding acceptance (including guest links and rollback). Accept this as maintainer-reported aggregate practical acceptance for proceeding with development. Individual trace logs, exact browser/sidebar revision and test environment details were not supplied; individual rows below remain unverified independently. This is not a new automated runtime test.
- Publication: completed; maintainer explicitly accepted practical tests. Individual evidence remains unavailable; development may proceed on this reported acceptance.

## After merge (record only verified facts)

- Merge commit: `7ec180da94e021d01873b798ce08bd4606ec4f45` (PR #1, 2026-12-02)
- `main` CI: [run 46908432474](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46908432474), success; job logs confirm 46 unit tests passed, zero failed/skipped, and 8 isolated Chromium cases passed.
- Annotated tag `v0.2.0` resolves to the merge commit above; [release published](https://github.com/serkhelesheyi/discourse-rail-cards/releases/tag/v0.2.0) on 2026-12-02.
- Production update or confirmation already on identical runtime files: pending
- Post-deployment smoke test and rollback availability: pending
