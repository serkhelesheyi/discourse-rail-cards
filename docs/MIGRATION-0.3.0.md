# Migration and rollback — 0.3.0 release

[v0.3.0](https://github.com/serkhelesheyi/discourse-rail-cards/releases/tag/v0.3.0) is published. Use an isolated test theme for any destructive or experimental checks. The maintainer reports successful independent JSON recovery and final pinned deployment; residual evidence gaps are tracked in the design checklist.

## Before upgrade

1. Record the installed component revision, core/sidebar version, theme name and current block configuration. Keep a working copy or export of the existing component and a backup using the site's normal procedure.
2. Keep the published `v0.2.0` tag available. Install a separate test copy pinned to `v0.3.0` using Discourse's supported repository/branch installation UI. Use an unpublished test theme with Right Sidebar Blocks; do not attach both Rail Cards copies to the same test theme.
3. Keep the current active production component attached and unchanged. Verify the isolated candidate compiles and resolves the three blocks before proceeding.

## Migration and editing

0.2.0 had no component settings. The new `hadiths` objects setting supplies the four exact original records as defaults, enabled. Verify IDs, full strings, citations and optional paths before changing anything. Then exercise the native editor and the [H01–H13 checklist](HADITH-ADMIN-DESIGN.md). Reload after saves. New records are disabled by default; review before enabling. The settings collection is authoritative: saved empty arrays are not replaced with the original defaults by the card.

Do not intentionally reset the setting unless restoring the shipped defaults is desired. For a component with saved custom values, export/record them before an update and confirm they survive; specifically test a saved empty array. A theme export or backup must be checked to actually contain the saved object values before being relied on; keep a separate copy of the complete values if needed. No claim is made that an untested export format restores these settings automatically.

## Independent JSON backup and recovery

On the standard Docker installation, enter the app container with `sudo ./launcher enter app` from `/var/discourse`, then use `rails c` (the container wrapper selects the appropriate user and environment). Running Rails as root directly caused PostgreSQL peer authentication failure on the target installation. Do not create a database or modify authentication to work around that error.

Confirm the source component ID and name before reading `theme.get_setting(:hadiths)`. Preserve the entire returned array as JSON, including disabled records, optional fields and order; do not filter or normalize the backup. Write a new private file (mode 0600), parse it back, compare it with a fresh database read, compute SHA-256, and copy it out of the container and off the server. Keep backups outside the public Git repository. The administrator's settings are stored by Discourse, not GitHub. Do not assume a theme ZIP includes custom setting values.

Restore only to a separately installed, unattached candidate with a verified distinct ID, matching settings schema and no existing custom data. Verify the file checksum and original data before the operation. In a `Theme.transaction`, use `test_theme.update_setting(:hadiths, data)` and `test_theme.save!`, then compare a fresh `Theme.find(test_theme.id).get_setting(:hadiths)` to the parsed array; raise on mismatch to roll back. After commit, verify the saved setting exists and the source is unchanged. Check the native editor as well. Never run reset, deletion or restoration against the curated source.

Evidence on 2026-12-02: maintainer terminal output shows 7 enabled records, 4060-byte JSON and exact equality with the source DB. Off-server transfer, separate candidate restore, mixed-state recovery (6 enabled, 1 disabled, reversed order), saved empty array across update, reset to four defaults and restoration of the seven-record backup on the test copy were subsequently reported successful. Individual follow-up outputs were not supplied. No claim is made for native theme ZIP backup or recovery.

## Rollback

On the unpublished test theme, detach the candidate and reattach the known working 0.2.0 component (or reinstall a verified copy pinned to `v0.2.0`). Keep the sidebar block names unchanged. Reload and verify all three cards and the old layout. The 0.2.0 runtime ignores the admin-managed collection and displays bundled data; new/edited 0.3.0 entries cannot appear there. Preserve the exported 0.3.0 values before rollback, and verify restoration on a separate candidate when re-upgrading. Do not delete the original component or overwrite production data merely to test rollback.

The maintainer also reported successful rollback/re-upgrade by switching separately installed 0.2.0 and 0.3.0 copies on an isolated theme, with three-card smoke checks. This is not a test of in-place downgrade or of deleting the curated component.

## Pinning the released version

Before changing the existing component source, create and verify a fresh independent JSON backup and copy it outside the container and server. In the existing component's Edit source UI, keep its ID and repository URL, set the branch/ref to `v0.3.0`, then verify the installed commit is `9fb3b48da1d9ff4f4416ae2249e8506bc5b5f9f5`, the full saved array equals the new backup and the three cards work. Do not delete, reinstall or reset the curated component. On 2026-12-02 the maintainer reported all of these final checks successful; raw final output was not supplied.
