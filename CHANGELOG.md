# Changelog

## 0.2.0 — released 2026-12-02

- Optional same-forum topic/post link, localized independently of the bibliographic citation.
- Independent three-line Arabic and Persian previews, measured overflow toggle, explicit line breaks and wrapping action footer.
- Explicit theme translation helper and current UI-kit icon helper in hadith component; existing other card code unchanged.
- Metadata URLs, maintenance and roadmap documents, isolated regression tests and CI configuration.
- Two maintainer-supplied topic paths (`/t/6738`, `/t/6739`) added; existing quotations and translations preserved. Bundled-data regression test prevents invalid URL formats. CI passed (46 unit tests and 8 isolated browser cases); maintainer reports successful installation and operation. [Published release](https://github.com/serkhelesheyi/discourse-rail-cards/releases/tag/v0.2.0), merge/tag target `7ec180da94e021d01873b798ce08bd4606ec4f45`; [main CI](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46908432474) confirms the same test counts. Detailed target-forum acceptance and installed revision remain unverified.

## 0.1.0 — baseline

Three independent Right Sidebar Blocks cards, bundled random hadith data, hot topics with weekly fallback and configurable quick links.
