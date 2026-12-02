# Right Sidebar Rail Cards

An independent Discourse **theme component** providing three cards for [Discourse Right Sidebar Blocks](https://github.com/discourse/discourse-right-sidebar-blocks). It uses Ember/Glimmer components and does not require modifications to Discourse core or the sidebar component.

## Features

| Block | Behavior |
| --- | --- |
| `block-rail-hadith` | Selects a random hadith from bundled data, with Arabic, optional Persian translation, source, independent three-line previews, and optional forum navigation. |
| `block-rail-hot-topics` | Shows up to five hot topics, falling back to weekly top topics on request failure. |
| `block-rail-links` | Displays configurable links or the default Categories and About links. |

English and Persian interface translations are included. The hadith content itself is Arabic and Persian regardless of interface language.

## Installation and configuration

1. Install Right Sidebar Blocks and attach it to the relevant theme.
2. In Discourse administration, install this repository as a theme component from its Git URL: `https://github.com/serkhelesheyi/discourse-rail-cards`.
3. Attach Rail Cards to the same active theme, preferably previewing it on a test theme first.
4. Add the desired block names in the Right Sidebar Blocks `blocks` setting. Preserve any unrelated blocks already configured.

```json
[
  { "name": "block-rail-hadith" },
  { "name": "block-rail-hot-topics" },
  { "name": "block-rail-links" }
]
```

Names correspond to `component:<name>` resolver entries. Blocks can be ordered or omitted independently. Availability on particular routes and screen sizes depends on the sidebar component and active theme. This component's own `settings.yml` is currently empty.

## Maintaining the hadith collection

Edit [`javascripts/discourse/data/hadiths.js`](javascripts/discourse/data/hadiths.js). Each record is a JavaScript object:

```js
{
  id: "hekmat-3",
  arabic: "الْبُخْلُ عَارٌ.",
  translation: "بخل، ننگ است.",
  source: "نهج‌البلاغه، حکمت ۳",
  // Example only: replace with a verified public post path before publishing.
  topicUrl: "/t/example-topic/123/8",
},
```

| Field | Meaning |
| --- | --- |
| `id` | Stable, unique editorial identifier; use a string. |
| `arabic` | Arabic quotation as plain text. |
| `translation` | Persian translation as plain text; the template permits an empty or omitted translation. |
| `source` | Bibliographic citation as plain text, not an interactive URL. |
| `topicUrl` | Optional site-relative topic or post path. Omit it until a real public destination is verified. |

Verify quotations, attributions, translations, and edition-specific references before publishing. Use valid JavaScript string escaping for quotation marks and newlines. Line breaks are preserved using `white-space: pre-line`; use `\n` or a valid multiline template literal. Avoid adding HTML to the text fields; the current template renders them as text. Use only material suitable for all viewers who can load this component. Bundled records are not access-controlled per topic.

The random selection occurs when the Glimmer component instance is created, not on a fixed daily schedule or necessarily on every route transition. An empty collection produces no card. Each text has a separate three-line preview. A measured overflow shows Full text; expanding reveals both texts. The source and valid forum link are outside the clipped body. The footer is omitted if neither action applies. No network request is made to load hadiths.

Use `/t/<slug>/<topic-id>[/<post-number>]`, `/t/<topic-id>`, or `/p/<post-id>`. Remove the domain, deployment base path, query and fragment from a copied URL. The validator accepts a conservative slug alphabet (including Persian/Arabic letters), rejects malformed or external paths, and uses Discourse `getURL` for the deployment base path. It does not check destination existence or permissions. See [Hadith guide](docs/HADITHS.md).

After editing the repository, update the installed component through Discourse administration and verify the resulting card in a test theme.

## Configuring quick links

The `links` block parameter accepts a JSON-encoded array of objects with `label` and `url` properties. Right Sidebar Blocks represents parameters as `{ "name": "...", "value": "..." }` objects.

```json
{
  "name": "block-rail-links",
  "params": [
    {
      "name": "links",
      "value": "[{\"label\":\"همه دسته‌بندی‌ها\",\"url\":\"/categories\"},{\"label\":\"راهنمای انجمن\",\"url\":\"/guidelines\"}]"
    }
  ]
}
```

Non-empty labels, same-site absolute paths, and absolute HTTP(S) URLs are accepted. Invalid entries are discarded, including protocol-relative URLs and non-HTTP(S) schemes. If none remain, the Categories and About defaults are used.

## Hot topics and network requests

The hot topics block requests `/hot.json`, then `/top.json` with `period=weekly` if the first request rejects. An empty successful hot response does not trigger the fallback. If both requests fail, no topic list is rendered. The first five returned topics are used, with category, first tag, and relative activity age. The template uses the server-provided formatted title when available. The final link points to `/hot`.

No additional backend or API credentials are required by the current implementation.

## Repository structure

```text
about.json                              Component metadata and version
settings.yml                            Theme settings (currently empty)
common/common.scss                      Card styling and selected sidebar surfaces
javascripts/discourse/components/        Independent Glimmer components
javascripts/discourse/data/hadiths.js     Bundled hadith collection
javascripts/discourse/lib/                URL validation and overflow measurement
tests/                                  Isolated unit and browser regression tests
.github/workflows/                       CI workflow
AGENTS.md                               Contributor / agent guardrails
ROADMAP.md                              Release scope and gates
PROJECT_STATUS.md                       Evidence and open items
docs/                                   Architecture, content guide and test checklist
locales/en.yml                           English interface strings
locales/fa_IR.yml                        Persian interface strings
LICENSE                                 MIT license
```

Styles use Discourse color and typography variables rather than source-theme private tokens. The sidebar component owns its outer wrapper and inter-card spacing; cards retain their own internal padding and borders. Shared styling also targets existing popular-tags and minimal-gamification-leaderboard sidebar wrappers. Check these selectors when combining components or changing themes.

## Compatibility and release checklist

No minimum or maximum Discourse version is currently declared in `about.json`. The published 0.2.0 release includes isolated Node and Chromium tests and a GitHub Actions workflow. They do not compile or render the actual Ember component. See [testing](docs/TESTING.md) and [current status](PROJECT_STATUS.md). The target forum's Discourse version, sidebar version and runtime behavior have not been independently verified in this review.

Before releasing changes:

- Preview the component and ensure each block resolves without console errors.
- Confirm translations and theme imports compile on the supported Discourse version.
- Check Arabic and Persian text in RTL and LTR interfaces, narrow sidebars, light and dark schemes, and keyboard navigation.
- Check short, long, missing-translation and empty hadith data.
- Verify hot topics, request failures, and weekly fallback; test valid and invalid quick links.
- Check the sidebar layout and the two additional styled sidebar wrappers.
- Update metadata links, version and release notes as appropriate; set compatibility bounds only after verification.
- Retain the existing MIT copyright notice and verify rights to the bundled quotations/translations independently of the software license.

## Release workflow

[Version 0.2.0](https://github.com/serkhelesheyi/discourse-rail-cards/releases/tag/v0.2.0) was published on 2026-12-02; main CI passed. The maintainer reports successful installation and general operation; individual target-forum acceptance results and installed revision remain unverified. Read [ROADMAP.md](ROADMAP.md) and [PROJECT_STATUS.md](PROJECT_STATUS.md) before starting any new work. Structured admin-managed hadiths are reserved for 0.3.0; automatic extraction is a separate future proposal.

## References and license

- [Right Sidebar Blocks](https://github.com/discourse/discourse-right-sidebar-blocks)
- [Discourse theme component structure](https://meta.discourse.org/t/structure-of-themes-and-theme-components/60848)
- [Discourse objects theme settings](https://meta.discourse.org/t/objects-type-for-theme-setting/305009)
- [MIT license](LICENSE)
