# Architecture and decisions

The theme component depends on Right Sidebar Blocks resolving `component:<name>`. Each card is a separate Glimmer component. Hadith data is a bundled static module; random selection is performed once per component instance. Hot topics use the existing AJAX endpoints; quick links use the existing block parameter. No new server service is introduced.

## ADR-001 — Separate scientific citation and forum destination

Accepted for 0.2.0. `source` is bibliographic plain text; `topicUrl` is optional and refers to a public forum topic/post. Do not make the citation itself a navigation link. The validator returns null for unsupported paths and normalizes slug encoding. Only then use Discourse `getURL` (already used by hot topics). This is syntax validation, not a permissions/existence check. Link uses normal anchor behavior, same tab by default; users retain normal browser open/copy actions. No network request to validate the link during rendering.

## ADR-002 — Independent previews

Accepted for 0.2.0. Separate CSS line clamps (default 3 each) ensure a long Arabic quotation cannot consume the translation's budget. Use `pre-line` to preserve intentional breaks. The overflow helper compares rendered `scrollHeight` and `clientHeight` with a one-pixel tolerance; the modifier observes the body and text boxes, font loading and resize, schedules measurement with animation frame, and cleans up on teardown. While expanded, keep the collapse control and stop observing; on collapse remeasure. Footer wraps at small widths and is hidden when no actions exist. CSS clipping is visual, not a promise that assistive technology will conceal the clipped text.

## ADR-003 — Keep content static for 0.2.0

Accepted. Avoid API calls, extraction ambiguity and privacy exposure. Admin structured data migration is planned separately. Bundled contents and paths may be downloaded by any theme viewer and are in a public repository; use public posts only.

## Boundaries

Preserve other cards and existing shared wrapper styles. For released 0.2.0, `settings.yml` is empty. The target forum and dependency versions are unknown; no minimum/maximum version is asserted. Current hadith import paths follow the existing hot topics UI-kit/getURL pattern and documented `virtual:theme` translation API. Verify compilation and runtime against the installed version, not merely upstream documentation.

## ADR-004 — Proposed 0.3.0 admin-managed hadith collection (not implemented)

Use the standard Discourse `objects` theme setting if the installed revision supports it. [Official guide](https://meta.discourse.org/t/objects-type-for-theme-setting/305009); upstream source inspected at [main snapshot 32adbe0](https://github.com/discourse/discourse/tree/32adbe0b23c3015cb1b335cabf7e754837a0b0e6): `lib/theme_settings_parser.rb`, `lib/theme_settings_manager/objects.rb`, `lib/schema_settings_object_validator.rb`, `lib/theme_settings_validator.rb`. The current upstream manager distinguishes saved arrays, even empty ones, from the defaults; the validator supports required fields, string lengths and generic URL validation, not a component-specific same-origin policy. Upstream also supports topic/post IDs, but verify installed editor support before considering them. No target-version compatibility is asserted yet.

Proposed fields: stable string `id` (editor identifier), boolean `enabled`, required Arabic text (textarea), optional Persian translation (textarea), required plain-text scientific source, optional `topicUrl` string. Localize field labels and descriptions in Persian and English, not the hadith content itself. Seed all four existing records unchanged, adding enabled=true; preserve string ID 0001 and both existing links. A parity test must compare every field and newline to the original dataset. The final settings collection is authoritative: empty, disabled-only or unusable collections hide the card; never fall back to removed seed records. Do not overwrite custom settings on update; explicitly test reset, upgrade, export and rollback behavior. Retain the old tag and export administrator data before rollback.

Apply schema validation for supported required/type/length constraints and pure runtime validation for data and URLs. Keep the existing internal route parser and evaluate full same-origin HTTP(S) addresses using the actual site origin/base path, no credentials or external destinations, no double base path; keep existing query/fragment rejection unless explicitly revised. Invalid optional link hides only the link. Verify public accessibility editorially, not by rendering-time requests. Preserve one random choice per instance, existing markup/overflow/style, other cards and no hadith fetch. Standard editor avoids bespoke UI; alternatives (legacy JSON schema or a custom plugin/editor) add complexity and are not preferred. Daily selection and automated extraction are out of scope.

Next gates: identify installed core/sidebar revisions and close outstanding 0.2.0 acceptance checks; prototype schema and editor (including multiline controls and labels) on a test theme; implement settings adapter and URL normalization; add parity/empty/disabled/validation tests, isolated browser regressions and actual Discourse integration/rollback checks. Do not declare success until evidence is recorded. Confirm administrator behavior for invalid URL entries: the standard schema does not guarantee rejection at save time, so provide field guidance and verify the link remains hidden if invalid. If save-time site-specific validation is a strict requirement, reassess the editor architecture before implementation.
