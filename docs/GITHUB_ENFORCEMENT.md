# GitHub Enforcement & Admin Guide
## For Lauren (Project Lead)

---

## Honor Code System

**The challenge:** GitHub Free with school organization = no branch protection rules. We can't technically prevent anyone from merging to any branch. With 12 developers, that means potential chaos without strict process.

**The solution:**
1. **PR Title Convention**: `[TO-BRANCH] [TEAM] Type: description` — makes filtering easy
2. **Labels System**: Visual indicators of review status
3. **Draft PRs**: Keep queue clean
4. **Direct Communication**: DM reviewers with PR links
5. **Weekly Audits**: Monday check for violations

**Lauren's workflow:**
```
GitHub Filter: is:pr is:open base:dev
Result: Only see 2-3 PRs (from Git Coordinators), not all 40 individual PRs
```

**If someone violates:**
1. First time: DM + educate
2. Second time: Team announcement
3. Third time: Revert PR + require re-review

---

## Labels to Create

Go to **Settings → Labels** and create these:

### Review Status Labels
| Label | Color | Description |
|-------|-------|-------------|
| `needs-coordinator-review` | `#fbca04` (yellow) | Git Coordinator needs to review and approve |
| `needs-lauren-review` | `#d876e3` (purple) | Lauren needs to review and approve |
| `in-review` | `#0075ca` (blue) | Currently under review |
| `approved` | `#0e8a16` (green) | Approved, ready to merge |
| `changes-requested` | `#d93f0b` (red) | Changes needed before approval |
| `do-not-merge` | `#b60205` (dark red) | DO NOT MERGE — has issues |

### Team Labels
| Label | Color | Description |
|-------|-------|-------------|
| `team-help` | `#c5def5` | Help team (members) |
| `team-support` | `#bfdadc` | Support team (staff) |
| `team-learn` | `#fef2c0` | Learn team (donors/public) |

### Priority Labels
| Label | Color | Description |
|-------|-------|-------------|
| `priority-high` | `#d93f0b` | High priority |
| `priority-medium` | `#fbca04` | Medium priority |
| `priority-low` | `#0e8a16` | Low priority |

---

## PR Filtering Quick Reference

### For Lauren (only PRs needing your review):
```
is:pr is:open base:dev
is:pr is:open label:needs-lauren-review
```

### For Git Coordinators:
```
is:pr is:open base:help label:needs-coordinator-review
is:pr is:open base:support label:needs-coordinator-review
is:pr is:open base:learn label:needs-coordinator-review
```

### View all team PRs (including drafts):
```
is:pr is:open label:team-help
is:pr is:open label:team-support
is:pr is:open label:team-learn
```

**Bookmark these filters!**

---

## Weekly PR Audit (Every Monday, ~5 minutes)

```
# PRs to dev missing Lauren's review label
is:pr is:open base:dev -label:needs-lauren-review

# Stale PRs (open > 7 days with no updates)
is:pr is:open sort:updated-asc

# Check recent merges for any that skipped review
is:pr is:closed is:merged sort:updated-desc
```

---

## Preventing Common Mistakes

### "I accidentally merged my own PR"
- **Prevention:** Emphasize in Week 1 — WAIT for "APPROVED" comment. Show the merge button and say "this is the forbidden button."
- **Recovery:** Lauren reverts the commit, developer creates new PR with correct process.

### "Someone pushed directly to dev/master"
- **Prevention:** Week 1 demo — "Never use `git push origin dev`"
- **Recovery:** Check `git log dev --oneline -10`, revert if needed.

### "40 PRs open and unclear which need review"
- **Prevention:** Enforce PR title convention and labels Day 1. Git Coordinators filter by their team label.
- **Recovery:** Monday audit — close stale PRs, batch-message "please add labels."

---

## Review Comment Templates

### Approved:
```
APPROVED — Merging now

Code quality: good
Tests pass: yes
Follows standards: yes
```

### Changes Needed:
```
CHANGES REQUESTED

Please address:
1. [specific issue]
2. [specific issue]

Tag me when ready for re-review.
```

---

## Repository Settings

### General (Settings → General)
- **Automatically delete head branches**: ON (keeps repo clean after merge)
- **Allow auto-merge**: OFF (we want manual approval)
- **Allow squash merging**: ON
- **Allow rebase merging**: ON
- **Always suggest updating pull request branches**: ON

### What's Already Set Up
- `.github/pull_request_template.md` — auto-populates PR body with checklist
- `.github/ISSUE_TEMPLATE/bug_report.md` — structured bug reports
- `.github/ISSUE_TEMPLATE/feature_request.md` — structured feature requests
- `.github/CODEOWNERS` — auto-requests reviewers based on files changed
- `.github/workflows/ci.yml` — runs lint + build on every PR

### CODEOWNERS Updates Needed
Update `.github/CODEOWNERS` with actual Git Coordinator GitHub usernames once assigned:
```
/components/shared/ @laurenmorgenthaler @help-coordinator @support-coordinator @learn-coordinator
/app/help/ @help-coordinator
/components/help/ @help-coordinator
/app/support/ @support-coordinator
/components/support/ @support-coordinator
/app/learn/ @learn-coordinator
/components/learn/ @learn-coordinator
```

---

## Optional: GitHub Projects Board

Create a Project board (**Projects → New Project → Board**) with these columns:

1. **Draft / In Progress** — auto-add draft PRs
2. **Needs Review** — `needs-coordinator-review` label
3. **Lauren's Review** — `needs-lauren-review` label
4. **Approved** — `approved` label
5. **Merged** — auto-move when closed

---

## Optional: Slack/Discord Integration

Set up GitHub webhook to auto-post to channels:
- PR opened to `dev` → #dev-integration channel
- PR opened to team branches → respective team channels
- PR merged → notification

**Setup:** Slack Settings → Integrations → GitHub → Add to channel
