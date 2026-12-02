# Right Sidebar Rail Cards

An independent Discourse **theme component** providing three cards for [Discourse Right Sidebar Blocks](https://github.com/discourse/discourse-right-sidebar-blocks). It uses Ember/Glimmer components and does not require modifications to Discourse core or the sidebar component.

## Features

| Block | Behavior |
| --- | --- |
| `block-rail-hadith` | Selects a random enabled hadith from admin-managed settings, with Arabic, optional Persian translation, source, independent three-line previews, and optional forum navigation. |
| `block-rail-hot-topics` | Shows up to five hot topics, falling back to weekly top topics on request failure. |
| `block-rail-links` | Displays configurable links or the default Categories and About links. |

English and Persian interface translations are included. The hadith content itself is Arabic and Persian regardless of interface language.

## Installation and configuration

1. Install Right Sidebar Blocks and attach it to the relevant theme.
2. In Discourse administration, install this repository as a theme component from its Git URL: `https://github.com/serkhelesheyi/discourse-rail-cards`. For the released version, enter `v0.3.0` in the branch/ref field to pin it.
3. Attach Rail Cards to the same active theme, preferably previewing it on a test theme first.
4. Add the desired block names in the Right Sidebar Blocks `blocks` setting. Preserve any unrelated blocks already configured.

```json
[
  { "name": "block-rail-hadith" },
  { "name": "block-rail-hot-topics" },
  { "name": "block-rail-links" }
]
```

Names correspond to `component:<name>` resolver entries. Blocks can be ordered or omitted independently. Availability on particular routes and screen sizes depends on the sidebar component and active theme. The 0.3.0 release defines a native `hadiths` objects setting.

## Maintaining the hadith collection

In Discourse administration, open the Rail Cards theme component and edit its `hadiths` setting. Add, edit, remove, reorder or enable records using the native object editor, then save. New records are disabled until enabled. The four original records are the initial defaults.

| Field | Meaning |
| --- | --- |
| `id` | Stable, unique editorial identifier; use a string. |
| `enabled` | Only checked records appear. |
| `arabic` | Arabic quotation as plain text. |
| `translation` | Persian translation as plain text; the template permits an empty or omitted translation. |
| `source` | Bibliographic citation as plain text, not an interactive URL. |
| `topicUrl` | Optional site-relative topic or post path or same-origin full URL. Omit it until a real public destination is verified. |

Verify quotations, attributions, translations, and edition-specific references before publishing. Enter actual line breaks in the multiline editor. Avoid HTML; the template renders plain text. Use only material suitable for all viewers who can load this component. Theme records are public to those viewers, not access-controlled per topic.

The random selection occurs when the Glimmer component instance is created, not on a fixed daily schedule or necessarily on every route transition. An empty collection produces no card. Each text has a separate three-line preview. A measured overflow shows Full text; expanding reveals both texts. The source and valid forum link are outside the clipped body. The footer is omitted if neither action applies. No network request is made to load hadiths.

Use `/t/<slug>/<topic-id>[/<post-number>]`, `/t/<topic-id>`, `/p/<post-id>`, or a full URL with the same scheme, host, port and installation base path. Remove query and fragment. The validator accepts a conservative slug alphabet (including Persian/Arabic letters), rejects malformed or external paths, and uses Discourse `getURL` for the deployment base path. Invalid links are hidden; it does not check destination existence or permissions at render time. See [Hadith guide](docs/HADITHS.md).

Saving settings suffices; reload the page to create a new card instance. Deleting or disabling all records hides the card. Only an explicit settings reset restores defaults. See [migration and rollback](docs/MIGRATION-0.3.0.md) before updating the installed component.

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
settings.yml                            Native hadith settings and initial defaults
common/common.scss                      Card styling and selected sidebar surfaces
javascripts/discourse/components/        Independent Glimmer components
javascripts/discourse/data/hadiths.js     0.2.0 data retained for parity tests only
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

No minimum or maximum Discourse version is currently declared in `about.json`. The published 0.3.0 release includes isolated Node, schema/seed/locale and Chromium checks in GitHub Actions. They do not compile or render the actual Ember component. The maintainer reports successful runtime acceptance and final deployment; target sidebar revision, browser and full independent per-case traces remain unrecorded. See [testing](docs/TESTING.md) and [current status](PROJECT_STATUS.md).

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

[v0.3.0](https://github.com/serkhelesheyi/discourse-rail-cards/releases/tag/v0.3.0) was published on 2026-12-02; [main CI](https://github.com/serkhelesheyi/discourse-rail-cards/actions/runs/46947697520) passed, and the maintainer reports practical acceptance and final pinned deployment. Keep the prior 0.2.0 tag and independent data backups available. Read [ROADMAP.md](ROADMAP.md) and [PROJECT_STATUS.md](PROJECT_STATUS.md) before new work. The next proposal is large-collection measurement; automatic extraction remains separate.

## References and license

- [Right Sidebar Blocks](https://github.com/discourse/discourse-right-sidebar-blocks)
- [Discourse theme component structure](https://meta.discourse.org/t/structure-of-themes-and-theme-components/60848)
- [Discourse objects theme settings](https://meta.discourse.org/t/objects-type-for-theme-setting/305009)
- [MIT license](LICENSE)
