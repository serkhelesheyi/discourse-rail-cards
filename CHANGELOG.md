# Changelog

## 0.3.0 — released 2026-12-02

- Native `objects` settings for administrator-managed hadiths, localized labels, multiline fields, enabled state and four unchanged seed records.
- Refine editor terminology and use the existing bibliographic source as the list label; no change to stored fields or identity.
- Authoritative collection with no runtime fallback, validated eligible records and duplicate-ID filtering; same-site full URLs and existing relative topic/post routes.
- Preserve existing card layout, random selection and no hadith network request. Add unit and YAML/default/locale parity tests; candidate CI passed (69 unit tests and 8 isolated Chromium scenarios). Maintainer reports correct admin operations, retained edits, disable-all behavior and link handling; remaining acceptance checks are recorded in the design checklist.
- Independent JSON backup verified from maintainer terminal output (7 records); off-server transfer and restoration to a separate candidate reported successful. Maintainer also reports successful mixed-state recovery, empty collection across update, reset, rollback/re-upgrade and three-card smoke tests. Individual traces remain unavailable; no new runtime code in this checkpoint.
- [v0.3.0](https://github.com/serkhelesheyi/discourse-rail-cards/releases/tag/v0.3.0) published from `9fb3b48da1d9ff4f4416ae2249e8506bc5b5f9f5` after PR #2 merge and successful [main CI](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46947697520) (69 unit tests, 8 isolated Chromium cases, schema/seed/locale parity). Maintainer reports final pinned deployment, preserved seven-record collection, smoke checks and Git bundle backup; detailed final traces remain unrecorded.

## 0.2.0 — released 2026-12-02

- Optional same-forum topic/post link, localized independently of the bibliographic citation.
- Independent three-line Arabic and Persian previews, measured overflow toggle, explicit line breaks and wrapping action footer.
- Explicit theme translation helper and current UI-kit icon helper in hadith component; existing other card code unchanged.
- Metadata URLs, maintenance and roadmap documents, isolated regression tests and CI configuration.
- Two maintainer-supplied topic paths (`/t/6738`, `/t/6739`) added; existing quotations and translations preserved. Bundled-data regression test prevents invalid URL formats. CI passed (46 unit tests and 8 isolated browser cases); maintainer reports successful installation and operation. [Published release](https://github.com/serkhelesheyi/discourse-rail-cards/releases/tag/v0.2.0), merge/tag target `7ec180da94e021d01873b798ce08bd4606ec4f45`; [main CI](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46908432474) confirms the same test counts. Detailed target-forum acceptance and installed revision remain unverified.

## 0.1.0 — baseline

Three independent Right Sidebar Blocks cards, bundled random hadith data, hot topics with weekly fallback and configurable quick links.
