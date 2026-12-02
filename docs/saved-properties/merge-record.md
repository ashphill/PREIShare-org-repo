# Saved Properties merge record

This file is the receipt for moving Saved Properties from the side branch onto main. It does not turn on branch protection. It does not deploy the site. It does not replace the pull request on GitHub.

## Sources I read before deciding

- docs/ci/branch-protection-checklist.md
- docs/saved-properties/human-review-record.md
- docs/saved-properties/pr-ci-run-log.md
- docs/saved-properties/pr-description.md

I did not ask an AI assistant to approve or merge.

## Branch protection on main

- Date I checked the checklist and GitHub: 2026-12-01
- GitHub user: ashphill (Ashton Phillips)
- Could I change Settings on this repo: yes (ashphill is the repository admin, per the enforcement record)
- What the enforcement record says is actually saved for main: classic branch protection, enabled 2026-11-03: a pull request is required before merging, 1 approval is required, stale approvals are dismissed, and the required status check is "Install, lint, typecheck, test, build". Admin bypass is still allowed ("Do not allow bypassing" is off), and "require branches to be up to date" is off.
- Required status check name the checklist tried to require, from the existing workflow .github/workflows/pr-ci.yml, not a new workflow: Install, lint, typecheck, test, build (the `quality` job in .github/workflows/pr-ci.yml)
- If I could not change settings, the maintainer must confirm: not needed (I am the admin and maintainer)

Writing this file does not turn a rule on. A rule that did not save is not enforced.

## Gate 1 — existing pr-ci check

- Pull request: #5, https://github.com/ashphill/PREIShare-org-repo/pull/5
- Head branch: feature/saved-properties
- Base branch: main
- Result on the latest commit before I clicked Merge: green
- Run id or run URL from GitHub, compared with docs/saved-properties/pr-ci-run-log.md: https://github.com/ashphill/PREIShare-org-repo/actions/runs/46813248146 (latest pull-request commit before merge). The run log records the first green run, https://github.com/ashphill/PREIShare-org-repo/actions/runs/46810023290 on 8aab93b; every later commit on the pull request also ran green.
- Commit id that the green check covered: e13c208d554ea6173108d55d973241d58a57b618 (latest pull-request commit, the one that was merged)
- I merged while pr-ci was red or not run: no

## Gate 2 — human review

- Was docs/saved-properties/human-review-record.md complete before merge: yes. An earlier version of this record (commit 2c52b8a) refused the merge while privacy was needs-info. After that, Aspen (a second person, not the author) checked privacy, and the review record was updated in commit e13c208 with all four sections pass.
- Human reviewer name, a person and not an AI tool: Ashton Phillips (ashphill); second human on privacy: Aspen
- Review date: 2026-12-01
- Open blockers at merge time: none

## Merge decision

- Both gates passed: yes (pr-ci green on e13c208; human review complete with all four sections pass)
- I clicked Merge: yes. At Ashton's direction, his coding agent performed the merge through the GitHub API on his account; no AI tool approved the pull request.
- Approval rule: branch protection requires 1 GitHub approval, and GitHub does not let the author approve his own pull request. The second human reviewer, Aspen, has no GitHub account, so Ashton chose to merge with his admin bypass of the approval requirement. The required status check "Install, lint, typecheck, test, build" was green. Branch protection was not turned off.
- If I did not merge, the gate that failed and why I stopped: not applicable
- Merge method GitHub showed: merge commit
- Merge commit id GitHub showed after merge: 20dfffd1fcc27ceaf3435b47749aebc5a1f2c6ed
- If squash or rebase created a different id than the commit pr-ci checked, both ids: merge commit 20dfffd1fcc27ceaf3435b47749aebc5a1f2c6ed on main; the commit pr-ci checked is e13c208d554ea6173108d55d973241d58a57b618 (head of feature/saved-properties)
- Date and time merged: 2026-12-02 05:03:47 UTC (2026-12-01 22:03 MST)
- How this receipt reached the repo: committed and pushed directly to main after the merge, as a separate commit from the feature merge

## What this step did not do

- Did not create a new Vercel project or treat a Preview URL as the ship.
- Did not add a second workflow beside .github/workflows/pr-ci.yml.
- Did not rebuild the shortlist, the properties table, or pgvector.
- Did not paste secrets, keys, or passwords.
- Did not turn branch protection off. The admin bypass was used only for the GitHub approval requirement, as recorded above, never to get past a red or missing check.
