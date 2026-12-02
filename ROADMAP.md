# Roadmap

## 0.2.0 — candidate: hadith navigation and reliable previews

- [x] Document existing architecture and baseline; add project continuity files.
- [x] Add optional `topicUrl`, independent citation, localized forum link and compact footer.
- [x] Separate Arabic and Persian three-line previews; detect actual overflow; preserve explicit line breaks.
- [x] Keep random selection, bundled data, other cards and no hadith network request.
- [x] Validate internal topic/post routes and add independent regression tests and CI configuration.
- [ ] Maintainer supplied two destinations; relative-path correction prepared and local data regression passed. Verify both destinations are public and contain the corresponding hadiths.
- [x] Apply changes to a branch and review the initial diff (draft PR #1, `98ba8c5`).
- [x] Complete GitHub CI successfully on the runner-pin revision `dbe542f` ([run 46838787974](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46838787974): 45 Node tests, 8 isolated browser cases). Latest reviewed `302391d` also passed ([run 46841515811](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46841515811)); rerun CI after the data-regression follow-up.
- [ ] Preview in target Discourse and complete `docs/TESTING.md`; record versions and results.
- [ ] Merge and release after acceptance; keep prior revision available for rollback.

Gate: all required target-forum tests pass, verified destination(s) actually work, no unrelated card regressions, and maintainer approves deployment. Until then, candidate only.

## 0.3.0 — planned, not implemented

Investigate and verify supported Discourse `objects` theme settings. Design structured admin editing for Arabic, translation, source, topic link, identifier and enabled state; plan migration/fallback of existing records and validation. Evaluate optional daily selection separately. Add integration tests and migration/rollback instructions. Do not start until the 0.2.0 gate passes.

## Later — separate proposal

Evaluate structured extraction from public forum posts only if editorial format, permissions, caching, synchronization and error handling are defined. No automatic scraping or content mutation in current scope.
