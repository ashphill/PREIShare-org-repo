# Saved Properties pr-ci run log

## What this log proves
This file records the existing PR CI run for the Saved Properties pull request.
It is not a merge record. It is not a Production deploy check.
No second workflow was added. The only workflow that counts is `.github/workflows/pr-ci.yml`.

## Pull request
- Branch: feature/saved-properties
- Base branch: main
- Pull request URL: https://github.com/ashphill/PREIShare-org-repo/pull/5
- Pull request title: Add Saved Properties shortlist
- Body source: docs/saved-properties/pr-description.md (pasted into the pull request; not rewritten here)
- Status: open, not merged.

## Commit the green run tested
- Commit SHA tested by the green quality run: 8aab93b8a8a3c767378f8d1da0b9bd33819ecb96
- Short SHA (first 7 characters): 8aab93b
- Commit message: Name the quality job in the pull request description checks
- This SHA is the snapshot PR CI actually ran, not only the branch name.

## Workflow
- Workflow file: .github/workflows/pr-ci.yml
- Workflow name on GitHub: PR CI
- Job name: quality (the course name for this check; GitHub shows the job's status check as "Install, lint, typecheck, test, build")
- Trigger that started the recorded run: opened (event `pull_request`, when pull request #5 was created)
- Run URL (the Checks / Actions link for this run): https://github.com/ashphill/PREIShare-org-repo/actions/runs/46810023290
- Date and time you observed the result (include timezone): 2026-12-01 21:28 MST (America/Denver); run completed 2026-12-02 04:28:23 UTC

## Step results on that run
Record what the quality job showed. Use passed or failed. Overall must be passed before this log is done.

| Step | Result | Notes |
| --- | --- | --- |
| install | passed | "Install dependencies (clean, from package-lock.json)" ran `npm ci` |
| typecheck | passed | "Typecheck" ran `npm run typecheck` |
| build | passed | "Build" ran `npm run build` |
| lint | passed | "Lint" ran `npm run lint` |
| test | passed | "Test" ran `npm run test` |

- Overall pr-ci result: passed
- First run passed with no earlier failure: yes

## If an earlier run failed
No earlier failure.

- Failed step name: none
- Error in one sentence (no secrets): none
- Existing file the log named and that was changed: none
- What changed, in one sentence: none
- Later run that passed (run URL): none
- SHA of that later green run, if different: same

## Log commit after the green feature run
Pushing this file starts another pr-ci run. The log commit is not the feature SHA above.

- Log commit SHA: 8a63e666d664fdcc7d9fb663739e31290b28aa2a ("Record green pr-ci run for Saved Properties")
- Newest quality run after the log push: https://github.com/ashphill/PREIShare-org-repo/actions/runs/46810160133 (event `pull_request`, synchronize)
- Newest quality result: passed (install, lint, typecheck, test, build all passed)
- This line was added in one more small commit, which starts its own PR CI run; check the pull request's Checks tab for that newest run.

## What this step did not do
- Did not add a second workflow file.
- Did not edit branch protection.
- Did not merge the pull request.
- Did not treat a Vercel Preview URL, localhost, or a 404 as the pr-ci result.
- Did not paste secrets, .env values, or service-role keys.
