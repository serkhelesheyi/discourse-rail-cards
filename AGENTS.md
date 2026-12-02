# Contributor and agent instructions

Start every work session by reading `PROJECT_STATUS.md`, `ROADMAP.md`, `docs/ARCHITECTURE.md`, and `docs/TESTING.md`. Inspect the current Git commit and relevant files before editing. Repository facts outrank chat recollections. Record changes and decisions in the repo, not exclusively in a conversation.

## Scope and guardrails

- Work on one roadmap milestone at a time. 0.3.0 is published; final deployment and backup are maintainer-reported. Start 0.4.0 with isolated measurement and a design proposal, not implementation or production data changes. Record missing individual evidence honestly. Do not silently add features or refactor unrelated cards.
- Use a branch and a reviewable diff. Preserve user changes, existing hadith texts and license. Never invent topic links, citations, test outcomes or compatibility versions.
- Maintain three independent Right Sidebar Blocks components. No changes to Discourse core, source theme, or the sidebar dependency are required for the 0.2.0 scope.
- Treat bundled data as public. Only publish verified quotations, translations and public forum paths. No tokens, private content, HTML injection, or external hadith navigation.
- Prefer localized UI strings, logical CSS properties, existing Discourse tokens and APIs; verify target version and dependency contracts before altering imports.
- Run `node --test tests/hadith-utils.test.mjs` and the isolated browser suite. Check the exact diff and the real forum checklist before marking a release verified.

## End-of-task checkpoint

Update `PROJECT_STATUS.md` with base/head commit if known, completed changes, tests actually run and their outcomes, blockers, pending acceptance criteria, and the next single action. Update `CHANGELOG.md` and `ROADMAP.md` when scope changes. Distinguish implementation, isolated test results, CI results, target-forum results and deployment. Never claim a push, merge, release or deployment without evidence. A new session should be able to resume from these files without this conversation.
