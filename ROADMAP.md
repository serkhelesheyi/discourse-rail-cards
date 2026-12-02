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

## 0.3.0 — implementation candidate; not released

- [x] Verify installed core and native editor source; record schema design.
- [x] Implement structured settings and localized controls, preserve four initial texts and filter enabled valid records without fallback.
- [x] Implement same-origin full addressing and retain relative URL validation.
- [x] Add unit and settings/locale parity tests; document migration/rollback.
- [x] Implementation branch CI passed; maintainer reports adding/removing records and correct display.
- [x] Improve native editor list labels using existing source field; clarify reorder behavior and large-list limitations.
- [x] Follow-up CI passed; maintainer reports retained custom records, disable-all behavior and correct same-site/external URL handling.
- [x] Independent JSON export and exact DB comparison evidenced by maintainer terminal output; off-server copy and separate candidate restore reported successful.
- [x] Maintainer reports successful mixed-state recovery, saved empty array across update, reset, rollback/re-upgrade and three-card smoke tests on a disposable test copy.
- [ ] Record missing per-case traces and installed revisions where available; obtain maintainer acceptance of residual evidence gaps before merge.
- [ ] Review, merge, tag and release only after successful acceptance and maintainer approval.

See ADR-004 in [architecture](docs/ARCHITECTURE.md) and the [design and acceptance checklist](docs/HADITH-ADMIN-DESIGN.md). Daily selection and extraction remain deferred.

## Later — separate proposal

Evaluate large hadith collections (100–500 representative entries) for editor and settings payload performance. Consider searchable/filterable management only after measurement; no native editor fork in 0.3.0.

Evaluate structured extraction from public forum posts only if editorial format, permissions, caching, synchronization and error handling are defined. No automatic scraping or content mutation in current scope.
