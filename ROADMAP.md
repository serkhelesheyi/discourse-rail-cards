# Roadmap

## 0.2.0 — released: hadith navigation and reliable previews

- [x] Document existing architecture and baseline; add project continuity files.
- [x] Add optional `topicUrl`, independent citation, localized forum link and compact footer.
- [x] Separate Arabic and Persian three-line previews; detect actual overflow; preserve explicit line breaks.
- [x] Keep random selection, bundled data, other cards and no hadith network request.
- [x] Validate internal topic/post routes and add independent regression tests and CI configuration.
- [ ] Two destinations supplied; corrected relative paths confirmed in `d0a187f`. Verify public access and matching content.
- [x] Apply changes to a branch and review the initial diff (PR #1, `98ba8c5`).
- [x] Complete GitHub CI successfully on the runner-pin revision `dbe542f` ([run 46838787974](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46838787974): 45 Node tests, 8 isolated browser cases). Latest reviewed `302391d` also passed ([run 46841515811](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46841515811)); data-regression follow-up `d0a187f` also passed ([run 46842900501](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46842900501)): 46 Node tests and 8 isolated browser cases.
- [x] Maintainer reports successful installation and general operation on target Discourse (2026-12-02).
- [ ] Complete [acceptance record](docs/ACCEPTANCE-0.2.0.md) with versions, verified revision, T01–T14 results and explicit approval.
- [x] PR #1 merged; `v0.2.0` tag and [release](https://github.com/serkhelesheyi/discourse-rail-cards/releases/tag/v0.2.0) published on 2026-12-02; [main CI](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46908432474) passed.
- [ ] Verify rollback availability and remaining target-forum acceptance evidence.

Gate: maintainer explicitly reported completing the target-forum practical tests successfully on 2026-12-02 and requested continuation. Proceed with development on that evidence; preserve the outstanding per-case trace and environment metadata in the acceptance record. No independent runtime verification is claimed.

## 0.3.0 — released 2026-12-02

- [x] Verify installed core and native editor source; record schema design.
- [x] Implement structured settings and localized controls, preserve four initial texts and filter enabled valid records without fallback.
- [x] Implement same-origin full addressing and retain relative URL validation.
- [x] Add unit and settings/locale parity tests; document migration/rollback.
- [x] Implementation branch CI passed; maintainer reports adding/removing records and correct display.
- [x] Improve native editor list labels using existing source field; clarify reorder behavior and large-list limitations.
- [x] Follow-up CI passed; maintainer reports retained custom records, disable-all behavior and correct same-site/external URL handling.
- [x] Independent JSON export and exact DB comparison evidenced by maintainer terminal output; off-server copy and separate candidate restore reported successful.
- [x] Maintainer reports successful mixed-state recovery, saved empty array across update, reset, rollback/re-upgrade and three-card smoke tests on a disposable test copy.
- [x] PR #2 merged; main CI passed; annotated tag and [v0.3.0](https://github.com/serkhelesheyi/discourse-rail-cards/releases/tag/v0.3.0) published on 2026-12-02.
- [x] Maintainer reports final pinned deployment, exact data preservation, three-card smoke checks and independent Git bundle backup successful.
- [ ] Residual evidence only: record missing individual acceptance traces, exact sidebar revision and browser details if available; no independent coverage claim.

See ADR-004 in [architecture](docs/ARCHITECTURE.md) and the [design and acceptance checklist](docs/HADITH-ADMIN-DESIGN.md). Daily selection and extraction remain deferred.

## 0.4.0 — next proposal: large collection evaluation (not implemented)

Evaluate 100, 250 and 500 representative synthetic/public records on an isolated test environment. Measure serialized settings size, native editor open/save latency, list usability and card rendering cost. Compare search/filter/pagination approaches and native settings limits only after measurement; no architecture or implementation is approved yet.

Evaluate structured extraction from public forum posts only if editorial format, permissions, caching, synchronization and error handling are defined. No automatic scraping or content mutation in current scope.
