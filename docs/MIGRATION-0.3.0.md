# Migration and rollback — 0.3.0 candidate

Do not install the unreleased candidate on the active production theme. It has not yet been compiled or acceptance-tested on the forum.

## Before upgrade

1. Record the installed component revision, core/sidebar version, theme name and current block configuration. Keep a working copy or export of the existing component and a backup using the site's normal procedure.
2. Keep the published `v0.2.0` tag available. Install a separate candidate component from the feature branch using Discourse's supported repository/branch installation UI. Use an unpublished test theme with Right Sidebar Blocks; do not attach both Rail Cards copies to the same test theme.
3. Keep the current active production component attached and unchanged. Verify the isolated candidate compiles and resolves the three blocks before proceeding.

## Migration and editing

0.2.0 had no component settings. The new `hadiths` objects setting supplies the four exact original records as defaults, enabled. Verify IDs, full strings, citations and optional paths before changing anything. Then exercise the native editor and the [H01–H13 checklist](HADITH-ADMIN-DESIGN.md). Reload after saves. New records are disabled by default; review before enabling. The settings collection is authoritative: saved empty arrays are not replaced with the original defaults by the card.

Do not intentionally reset the setting unless restoring the shipped defaults is desired. For a component with saved custom values, export/record them before an update and confirm they survive; specifically test a saved empty array. A theme export or backup must be checked to actually contain the saved object values before being relied on; keep a separate copy of the complete values if needed. No claim is made that an untested export format restores these settings automatically.

## Rollback

On the unpublished test theme, detach the candidate and reattach the known working 0.2.0 component (or reinstall a verified copy pinned to `v0.2.0`). Keep the sidebar block names unchanged. Reload and verify all three cards and the old layout. The 0.2.0 runtime ignores the admin-managed collection and displays bundled data; new/edited 0.3.0 entries cannot appear there. Preserve the exported 0.3.0 values before rollback, and verify restoration on a separate candidate when re-upgrading. Do not delete the original component or overwrite production data merely to test rollback.

After H01–H13 and CI pass, record the exact revision and acceptance in PROJECT_STATUS.md before considering merge/release/deployment.
