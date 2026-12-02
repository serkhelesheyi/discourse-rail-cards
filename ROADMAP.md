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

Gate: all required target-forum tests pass, verified destination(s) actually work, no unrelated card regressions, and maintainer approves deployment. The release is already published; outstanding evidence remains open and is a gate for 0.3.0 implementation.

## 0.3.0 — planned, not implemented

Architecture discovery verified `objects` support in the installed core revision. See proposed ADR-004 in [architecture](docs/ARCHITECTURE.md) and the [schema prototype and test plan](docs/HADITH-ADMIN-DESIGN.md). Structured admin editing covers Arabic, translation, source, topic link, identifier and enabled state; seed existing records without runtime fallback. Daily selection is deferred to a later milestone. Add integration tests and migration/rollback instructions. Do not begin implementation until the 0.2.0 gate passes.

## Later — separate proposal

Evaluate structured extraction from public forum posts only if editorial format, permissions, caching, synchronization and error handling are defined. No automatic scraping or content mutation in current scope.
