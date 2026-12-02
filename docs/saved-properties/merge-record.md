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
- Result on the latest commit before the merge decision: green
- Run id or run URL from GitHub, compared with docs/saved-properties/pr-ci-run-log.md: https://github.com/ashphill/PREIShare-org-repo/actions/runs/46812721448 (latest commit). The run log records the first green run, https://github.com/ashphill/PREIShare-org-repo/actions/runs/46810023290 on 8aab93b; every later commit on the pull request also ran green.
- Commit id that the green check covered: a2ad4535f59c874991b1cbefb903dfe3ca95b0b7 (latest pull-request commit at decision time)
- I merged while pr-ci was red or not run: no

## Gate 2 — human review

- Was docs/saved-properties/human-review-record.md complete before merge: no
- Human reviewer name, a person and not an AI tool: Ashton Phillips (ashphill), who is also the author and maintainer
- Review date: 2026-12-01
- Open blockers at merge time: privacy is marked needs-info. The review record requires a second human, not the author, to check that another investor cannot see this shortlist before privacy can pass, and no second human has checked it yet. Sign-in, money (after fix commit ec66e44) and product intent are marked pass.

## Merge decision

- Both gates passed: no
- I clicked Merge: no
- If I did not merge, the gate that failed and why I stopped: Gate 2 (human review) is not complete: privacy is needs-info until a second human checks it. A green pr-ci check alone is not permission to merge, so pull request #5 stays open.
- Merge method GitHub showed: not merged
- Merge commit id GitHub showed after merge: not merged
- If squash or rebase created a different id than the commit pr-ci checked, both ids: not applicable (not merged)
- Date and time merged: not merged
- How this receipt reached the repo: committed and pushed to the open pull request's branch, feature/saved-properties, because a gate failed and nothing was merged into main.

## What this step did not do

- Did not create a new Vercel project or treat a Preview URL as the ship.
- Did not add a second workflow beside .github/workflows/pr-ci.yml.
- Did not rebuild the shortlist, the properties table, or pgvector.
- Did not paste secrets, keys, or passwords.
- Did not use an admin bypass or turn branch protection off.
