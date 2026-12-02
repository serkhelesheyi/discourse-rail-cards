# Testing and release gates

## Independent regression tests

Run from the repository root:

```sh
node --test tests/hadith-utils.test.mjs
python -m pip install playwright==1.57.0 PyYAML==6.0.2
python tests/hadith-settings.py
python -m playwright install chromium
python tests/hadith-layout.py
```

For an existing Chromium, set `CHROMIUM_PATH` to its executable path. On Linux CI use `python -m playwright install --with-deps chromium`. Unit tests exercise URL syntax, dimension detection, and the actual bundled records: every supplied `topicUrl` must pass the validator. This does not establish that a destination exists, is public, or contains the correct hadith. Browser tests load the actual hadith CSS section and helper in a static fixture; they test clipping, independent previews, expanded state, wrapping, resizing and focus, but not Ember compilation, modifier wiring, real navigation or theme cascade. GitHub workflow runs these independent tests on `ubuntu-24.04`, pinned because Playwright 1.57.0 failed to install Chromium dependencies on the Ubuntu 26.04 `ubuntu-latest` runner. Update the runner and Playwright version together only after checking compatibility. Record actual outcomes in `PROJECT_STATUS.md`.

## Required target Discourse acceptance

Use an unpublished test theme or staging site, same sidebar dependency and installed Discourse version. Record actual outcomes in [ACCEPTANCE-0.2.0.md](ACCEPTANCE-0.2.0.md). Record versions, date, browser and pass/fail for every item. Use a real public test topic/post; never commit sample destination IDs as if real.

| ID | Scenario | Expected |
| --- | --- | --- |
| T01 | Install/update component and configure all three blocks | All resolve; no Ember build or console errors. |
| T02 | Short Arabic and Persian + valid topic link | Both texts fit; source and link present; no Full text control. |
| T03 | Long Arabic, short Persian | Both visible; Full text appears; click expands and collapses. |
| T04 | Short Arabic, long Persian; both long | Independent previews; complete text after expand. |
| T05 | Missing translation, missing/invalid link, empty collection | No empty translation, no unsafe link; empty collection hides card. |
| T06 | Real topic path and exact post path | Normal same-tab navigation lands on intended destination; link remains available expanded/collapsed. |
| T07 | Site installed in subpath, if applicable | getURL adds correct prefix once; navigation succeeds. If not applicable, record why. |
| T08 | Multiline and long unbroken text, zoom/font loading/resize | No clipped translation from long Arabic; toggle reflects actual overflow; no horizontal overflow. |
| T09 | Persian RTL, English LTR; narrow/wide sidebar; light/dark | Correct text direction, wrapped footer, suitable contrast, icon direction, no regression to theme styling. |
| T10 | Keyboard and assistive technology | Tab order and visible focus; Enter/Space toggle; Enter link; aria-expanded reflects state; evaluate visual clipping vs screen reader output. |
| T11 | Route navigation / mount-unmount repeatedly | No observer/listener leak, console warning, stuck toggle or duplicate footer; random selection semantics preserved. |
| T12 | Hot topics success, request failure/fallback; quick links valid/invalid; other sidebar surfaces | Existing behavior and styling unchanged. |
| T13 | Guest and low-privilege users | Published hadiths/destinations public as intended; no private content in bundles; no new hadith network request. |
| T14 | Rollback | Prior component revision or disabled candidate restores baseline. |

Release only after required checks pass, CI succeeds and maintainer approves. Record failed and not-applicable tests explicitly. To isolate cases temporarily use a single test record on the test branch/theme; restore the curated collection before merge. Never change authentic hadith texts for testing in production.

For 0.3.0 also run the [H01–H13 native editor and migration matrix](HADITH-ADMIN-DESIGN.md) on an unpublished test theme, following [migration and rollback](MIGRATION-0.3.0.md). The settings test verifies actual YAML defaults against the historical module and matches locale field metadata. Unit tests cover the pure settings adapter and same-site URL rules; none of these prove Ember compilation or actual editor persistence.
