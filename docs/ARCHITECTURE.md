# Architecture and decisions

The theme component depends on Right Sidebar Blocks resolving `component:<name>`. Each card is a separate Glimmer component. Hadith data is a bundled static module; random selection is performed once per component instance. Hot topics use the existing AJAX endpoints; quick links use the existing block parameter. No new server service is introduced.

## ADR-001 — Separate scientific citation and forum destination

Accepted for 0.2.0. `source` is bibliographic plain text; `topicUrl` is optional and refers to a public forum topic/post. Do not make the citation itself a navigation link. The validator returns null for unsupported paths and normalizes slug encoding. Only then use Discourse `getURL` (already used by hot topics). This is syntax validation, not a permissions/existence check. Link uses normal anchor behavior, same tab by default; users retain normal browser open/copy actions. No network request to validate the link during rendering.

## ADR-002 — Independent previews

Accepted for 0.2.0. Separate CSS line clamps (default 3 each) ensure a long Arabic quotation cannot consume the translation's budget. Use `pre-line` to preserve intentional breaks. The overflow helper compares rendered `scrollHeight` and `clientHeight` with a one-pixel tolerance; the modifier observes the body and text boxes, font loading and resize, schedules measurement with animation frame, and cleans up on teardown. While expanded, keep the collapse control and stop observing; on collapse remeasure. Footer wraps at small widths and is hidden when no actions exist. CSS clipping is visual, not a promise that assistive technology will conceal the clipped text.

## ADR-003 — Keep content static for 0.2.0

Accepted. Avoid API calls, extraction ambiguity and privacy exposure. Admin structured data migration is planned separately. Bundled contents and paths may be downloaded by any theme viewer and are in a public repository; use public posts only.

## Boundaries

Preserve other cards and existing shared wrapper styles. `settings.yml` remains empty. The target forum and dependency versions are unknown; no minimum/maximum version is asserted. Current hadith import paths follow the existing hot topics UI-kit/getURL pattern and documented `virtual:theme` translation API. Verify compilation and runtime against the installed version, not merely upstream documentation.
