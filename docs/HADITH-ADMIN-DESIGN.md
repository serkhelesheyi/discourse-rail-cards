# 0.3.0 hadith editor — design checkpoint

Status: implementation candidate; not installed, not compiled by Discourse and not a release. The root `settings.yml` now contains the promoted [design fixture](prototypes/hadiths-settings.yml), and the card uses the pure settings adapter.

## Verified against the installed core

The maintainer's app container reports `v2026.12.0-latest-90-gceeee374c`. Source reviewed at [ceeee374c](https://github.com/discourse/discourse/tree/ceeee374cf09ab3c598a9a56f99042bdcc85d880):

- `lib/theme_settings_manager/objects.rb`: a saved collection takes precedence over defaults, including an empty array.
- `lib/schema_settings_object_validator.rb`: required fields, boolean values, string lengths and generic URL validation.
- `frontend/discourse/admin/components/schema-setting/editor.gjs`: add/remove/reorder/save, field labels, required booleans initialize to false for new objects.
- `frontend/discourse/admin/components/schema-setting/types/string.gjs`: `textarea: true`, required fields and lengths.
- `frontend/discourse/admin/components/schema-setting/types/boolean.gjs`: checkbox input.
- `frontend/discourse/admin/components/schema-setting/field.gjs`: does not expose topic/post types despite backend recognition at this revision. Use a string field for the link.

The fixture uses the six agreed fields with four initial records. Newly added records are initially disabled because the installed editor initializes required boolean fields to false. This is intentional: an editor can review a new record before enabling it. Suggested field length limits are generous and subject to approval. `id` is a stable editorial label, not a translation key; preserve the string `0001`. The site URL is not hardcoded in the component. The generic URL rule is not enabled because it cannot enforce this project's same-site route policy and relative-path support.

## Proposed localized fields

Place these labels and corresponding descriptions under each locale's `theme_metadata.settings.hadiths.schema.properties` branch, with a collection description at `theme_metadata.settings.hadiths.description`. Do not translate the quotations themselves through the theme text system.

| Field | English | Persian | Guidance |
| --- | --- | --- | --- |
| id | Hadith identifier | شناسه حدیث | Required, unique, stable string |
| enabled | Enabled | فعال | Enable after reviewing content |
| arabic | Arabic text | متن عربی | Required plain multiline text |
| translation | Persian translation | ترجمه فارسی | Optional plain multiline text |
| source | Scientific source | منبع علمی | Required bibliographic plain text |
| topicUrl | Related forum link | پیوند مرتبط انجمن | Optional public internal topic/post address |

## Implementation sequence

1. Promote the fixture to `settings.yml`, add complete localized labels/descriptions and confirm the native admin editor on an unpublished test installation. Do not attach the prototype to the production theme.
2. Introduce a pure collection adapter. Read the setting once per card instance; filter invalid records and records not explicitly enabled; never fall back to bundled defaults. Keep the original module temporarily as a migration parity reference, not a runtime source.
3. Keep the current route parser and introduce same-origin full-address handling using the actual Discourse origin and base path. Preserve the existing relative-route rules. No network verification; invalid optional links are omitted. Reject duplicate or blank IDs in the adapter; native schema does not enforce uniqueness of an ordinary identifier. Document the limitation of rejecting bad links/duplicates at save time.
4. Replace the single selection source in the hadith component; retain markup, overflow modifier, CSS, other cards and one random choice per instance. Compare every seeded field to the existing records, including whitespace, strings and absent optional links.
5. Add unit tests, isolated browser regressions, real target checks and migration/rollback documentation. Do not remove the parity reference until an immutable fixture or equivalent regression is in place.

## Acceptance matrix for 0.3.0 (partial maintainer evidence)

On 2026-12-02 the maintainer supplied an image of the native editor and reported adding and deleting several hadiths and correct card display. These are partial H02/H03/H09 observations; other scenario details and explicit per-case outcomes remain unrecorded. The usability follow-up changes the display identifier to `source` (not the stable record ID) and uses a bilingual schema name. Recheck existing saved records after updating; H10 is especially important. The historical design fixture retains the original identifier for reference.

| ID | Scenario | Expected |
| --- | --- | --- |
| H01 | First install/update from 0.2.0 | Four identical initial records, enabled; original links and ID `0001` preserved |
| H02 | Native editor add/edit/save/reload | Changes persist; Arabic and Persian multiline text remains intact |
| H03 | Delete, disable, reorder individually | Only valid enabled records participate; ordering persists |
| H04 | Delete all or disable all | Card absent after reload; no accidental recovery of defaults |
| H05 | Missing required field; malformed ID; duplicate ID | Schema error where supported; invalid entries cannot render; guidance is visible |
| H06 | Optional blank translation or link | Only corresponding section/action omitted |
| H07 | Valid relative and same-site full links | Correct topic and post routes, including a site base path, no new requests |
| H08 | Invalid or external link | No navigation link rendered; text and source remain visible |
| H09 | Persian/English, RTL/LTR editor and card | Localized labels, unchanged card layout, keyboard/focus behavior |
| H10 | Existing custom settings across update | Values persist; empty saved collection stays empty |
| H11 | Explicit reset to defaults | Four seeds restored only by deliberate reset |
| H12 | Export, rollback and re-upgrade on test environment | 0.2.0 restored; exported user data can be recovered; document observed behavior |
| H13 | Hot topics/quick links and original T01–T14 cases | No regressions; no added hadith request |

Verify public destinations as guest; do not populate the production theme with fictitious test records. Before rollback export settings and record the actual theme/component revision. The prior tag is immutable; administrator changes made in 0.3.0 will not appear in the older bundled-data display. Verify restoration on a test environment before relying on it.

## Remaining prerequisite for release

The published 0.2.0 release and green CI are verified; the maintainer explicitly confirmed completing the manual site tests successfully. Individual logs remain unavailable. For 0.3.0, complete H01–H13 with actual evidence and confirm branch CI before release. See [migration and rollback](MIGRATION-0.3.0.md). The design fixture under `docs/` remains a historical reference; runtime uses only the root settings.
