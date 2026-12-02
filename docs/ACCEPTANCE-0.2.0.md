# Acceptance record — 0.2.0 candidate

## Evidence already available (2026-12-02)

- Reviewed candidate: `d0a187f6827a280d34fe14a5b2673f832d8923ef`, [draft PR #1](https://github.com/serkhelesheyi/discourse-rail-cards/pull/1).
- [CI run 46842900501](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46842900501): 46 unit tests passed, zero failed/skipped; 8 isolated Chromium layout cases passed. No Ember integration test in CI.
- Maintainer reports successful installation and operation without issues. This is general runtime evidence, not individual confirmation of every case below.

## Maintainer: complete before merge

- Test date: pending
- Installed candidate commit or archive provenance: pending
- Discourse version: pending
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

- Maintainer approval to release: pending
- Release gate: pending individual acceptance results and approval; current general report is positive.

## After merge (record only verified facts)

- Merge commit: pending
- `main` CI run/result: pending
- Tag `v0.2.0` and its commit: pending
- Production update or confirmation already on identical runtime files: pending
- Post-deployment smoke test and rollback availability: pending
