# Git Standards & Collaboration Guide
## Utah Independent Living Center Website Project

**Last Updated:** February 2026  
**Project Lead:** Lauren Morgenthaler

---

## Table of Contents
1. [Repository Structure](#repository-structure)
2. [Branch Strategy](#branch-strategy)
3. [Naming Conventions](#naming-conventions)
4. [Commit Standards](#commit-standards)
5. [Pull Request Process](#pull-request-process)
6. [Code Review Guidelines](#code-review-guidelines)
7. [Merge Conflict Resolution](#merge-conflict-resolution)
8. [Team Roles & Responsibilities](#team-roles--responsibilities)
9. [Common Workflows](#common-workflows)
10. [Troubleshooting](#troubleshooting)

---

## ⚠️ IMPORTANT: Honor Code System

**We are using GitHub Free without branch protection rules.** This means:

- ✅ **We CAN'T** technically prevent anyone from merging to any branch
- ✅ **We RELY ON** the honor code and these standards
- ✅ **WE MUST** follow the process strictly to avoid chaos

### The Rules Everyone Must Follow:

1. **NO self-merging** - Always wait for explicit approval
2. **PR title format is mandatory** - Use `[TO-BRANCH]` tags
3. **Apply labels to every PR**
4. **Tag the correct reviewer** in PR description
5. **Send PR link directly** to reviewer on Slack/Discord
6. **Only Git Coordinators** create PRs to `dev`
7. **Only Lauren** merges to `dev` and `main`

**If you accidentally merge something:** Immediately notify Lauren. We can revert it.

**Why this matters:** With 12 developers, if everyone merges without review, the codebase will become a mess very quickly. We're trusting each other to follow the process.

---

## Quick Reference: GitHub PR Filtering

### For Lauren (only PRs needing your review):
```
is:pr is:open base:dev
OR
is:pr is:open label:needs-lauren-review
```
**Expected result:** 2-3 PRs max (one per team when ready for integration)

### For Help Git Coordinator:
```
is:pr is:open base:help label:needs-coordinator-review
```

### For Support Git Coordinator:
```
is:pr is:open base:support label:needs-coordinator-review
```

### For Learn Git Coordinator:
```
is:pr is:open base:learn label:needs-coordinator-review
```

### View All Your Team's PRs (including drafts):
```
is:pr is:open label:team-help
is:pr is:open label:team-support
is:pr is:open label:team-learn
```

**Bookmark these filters!** They're your lifeline for managing 12 developers.

---

## Repository Structure

### Branch Hierarchy
```
main (protected - production deployment)
  └── dev (protected - integration & testing)
      ├── help (team branch)
      │   ├── feature/help-feature-name
      │   └── fix/help-bug-name
      ├── support (team branch)
      │   ├── feature/support-feature-name
      │   └── fix/support-bug-name
      └── learn (team branch)
          ├── feature/learn-feature-name
          └── fix/learn-bug-name
```

### Protected Branches
- **`main`**: Only Lauren can merge. Contains production-ready code.
- **`dev`**: Only Lauren can merge. Contains integrated code ready for testing.
- **Team branches** (`help`, `support`, `learn`): Only Git Coordinators can merge feature branches.

---

## Branch Strategy

### Branch Types

#### 1. Feature Branches
For new functionality or enhancements.
```bash
feature/[team]-[description]
```
**Example:** `feature/help-member-search`

#### 2. Fix Branches
For bug fixes and corrections.
```bash
fix/[team]-[description]
```
**Example:** `fix/support-form-validation`

#### 3. Hotfix Branches
For urgent production fixes (created from `main`, merged to both `main` and `dev`).
```bash
hotfix/[description]
```
**Example:** `hotfix/critical-login-error`

---

## Naming Conventions

### Branch Names
- **Use lowercase** with hyphens (kebab-case)
- **Be descriptive** but concise (max 50 characters)
- **Include team prefix** when appropriate

✅ **Good:**
- `feature/help-member-dashboard`
- `fix/support-contact-form`
- `feature/learn-donor-portal`

❌ **Bad:**
- `feature/NewFeature`
- `laurens-branch`
- `fix-stuff`
- `feature/help-adding-a-new-page-that-shows-member-information-and-status`

### File & Folder Names
- Use **lowercase** with hyphens for consistency
- Component files: `PascalCase.jsx` (if using React)
- Utility files: `camelCase.js`
- CSS/Style files: `kebab-case.css`

---

## Commit Standards

### Commit Message Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type
- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Formatting, missing semicolons, etc. (no code change)
- **refactor**: Code change that neither fixes a bug nor adds a feature
- **test**: Adding or updating tests
- **chore**: Updating build tasks, package manager configs, etc.

### Examples

✅ **Good commits:**
```
feat(help): add member search functionality

Implemented search bar with filtering by name and member ID.
Includes debouncing to reduce API calls.

Closes #45
```

```
fix(support): resolve form validation error

Fixed issue where email validation was not triggering
on blur event. Updated regex pattern to match spec.

Related to #67
```

```
docs: update README with setup instructions
```

❌ **Bad commits:**
```
"fixed stuff"
"asdfasdf"
"updates"
"final version"
"final version 2"
"THIS SHOULD WORK NOW"
```

### Commit Best Practices
1. **Commit often**: Small, logical chunks
2. **One concern per commit**: Don't mix feature work with formatting changes
3. **Test before committing**: Ensure your code works
4. **Write meaningful messages**: Your future self (and teammates) will thank you

---

## Pull Request Process

### Before Creating a PR

1. **Pull latest changes from your team branch**
   ```bash
   git checkout help  # or support/learn
   git pull origin help
   ```

2. **Rebase your feature branch** (keep history clean)
   ```bash
   git checkout feature/help-member-search
   git rebase help
   ```

3. **Run tests locally**
   ```bash
   npm test  # or appropriate test command
   ```

4. **Fix any merge conflicts** (see Merge Conflict Resolution section)

### Creating a Pull Request

#### PR Title Format (CRITICAL - THIS IS HOW WE ORGANIZE!)
```
[TARGET-BRANCH] [TEAM] Type: Brief description
```

**Examples:**
- `[TO-HELP] [HELP] Feature: Add member search functionality` (individual → team branch)
- `[TO-SUPPORT] [SUPPORT] Fix: Resolve contact form validation` (individual → team branch)
- `[TO-DEV] [LEARN] Feature: Complete donor dashboard` (Git Coordinator → dev)
- `[TO-DEV] [HELP] Feature: Member portal ready for integration` (Git Coordinator → dev)

**WHY THIS MATTERS:** Since we can't enforce branch protections, the `[TO-BRANCH]` tag helps Lauren and Git Coordinators filter PRs. Lauren only needs to look at `[TO-DEV]` PRs. Git Coordinators filter by their team tag.

#### PR Description Template
```markdown
## Description
Brief summary of changes and why they were made.

## Target Branch & Reviewer
**Base Branch:** `help` / `support` / `learn` / `dev`  
**Reviewer:** @username-of-git-coordinator OR @laurenmorgenthaler

<!-- 
IMPORTANT: 
- If targeting team branch (help/support/learn): Tag your Git Coordinator
- If targeting dev: Tag @laurenmorgenthaler
- Send PR link directly to reviewer on Slack/Discord
-->

## Type of Change
- [ ] New feature
- [ ] Bug fix
- [ ] Breaking change
- [ ] Documentation update

## Changes Made
- Bullet point list of specific changes
- Include component/file names
- Mention any new dependencies

## Testing
- [ ] Tested locally
- [ ] All existing tests pass
- [ ] Added new tests (if applicable)

## Screenshots (if applicable)
Add screenshots for UI changes

## Related Issues
Closes #[issue number]
Related to #[issue number]

## Notes for Reviewer
Any specific areas you want feedback on or context the reviewer needs.
```

### HONOR CODE WORKFLOW (No Branch Protection Available)

Since we're on GitHub Free without branch protection rules, **we operate on the honor code**. This means:

#### Individual Developers → Team Branch PRs:
1. ✅ **Create PR with `[TO-TEAMNAME]` in title**
2. ✅ **Tag your Git Coordinator** in the description: `Reviewer: @gitcoordinatorusername`
3. ✅ **Send PR link directly to your Git Coordinator** on Slack/Discord
4. ✅ **Apply label**: `needs-coordinator-review`
5. ⏸️ **Create as DRAFT PR** if not ready for review yet
6. ⏸️ **Mark "Ready for Review"** when actually ready
7. 🚫 **DO NOT merge your own PR** - wait for coordinator approval
8. 🚫 **DO NOT create PR to dev** - only Git Coordinators do this

#### Git Coordinators → Dev Branch PRs:
1. ✅ **Create PR with `[TO-DEV]` in title**
2. ✅ **Tag Lauren** in description: `Reviewer: @laurenmorgenthaler`
3. ✅ **Send PR link directly to Lauren** on Slack/Discord
4. ✅ **Apply label**: `needs-lauren-review`
5. 🚫 **DO NOT merge your own PR** - wait for Lauren's approval
6. 🚫 **DO NOT create PR to main** - only Lauren does this

#### Using GitHub Labels for Organization

**Lauren will create these labels** (Settings → Labels):

**Review Status:**
- 🟡 `needs-coordinator-review` - Git Coordinator needs to review
- 🟣 `needs-lauren-review` - Lauren needs to review
- 🔵 `in-review` - Currently being reviewed
- 🟢 `approved` - Ready to merge
- 🔴 `changes-requested` - Needs updates before merge

**Team Labels:**
- 🏷️ `team-help`
- 🏷️ `team-support`
- 🏷️ `team-learn`

**Priority:**
- ⚡ `priority-high`
- 📌 `priority-medium`
- 📋 `priority-low`

**Apply labels when creating your PR!**

#### Using Draft PRs

**Create PRs as drafts** when you're not ready for review:
```bash
# When creating PR on GitHub:
# 1. Click "Create pull request" dropdown
# 2. Select "Create draft pull request"
# 3. Click "Create draft pull request"
```

**When ready for review:**
1. Click "Ready for review" button
2. Apply appropriate label (`needs-coordinator-review` or `needs-lauren-review`)
3. Message your reviewer directly

**Benefits:**
- Keeps "real" PR queue clean
- Shows work in progress without cluttering review queue
- Can still get feedback on drafts if needed

### PR Workflow

#### For Individual Developers → Team Branch
1. Create feature branch from your team branch
2. Develop and commit your work
3. Push to remote
4. **Create PR to your team branch** (help/support/learn) with:
   - Title: `[TO-TEAMNAME] [TEAMNAME] Type: description`
   - Label: `needs-coordinator-review` + `team-[teamname]`
   - Tag your Git Coordinator in description
   - **Create as DRAFT if not ready**
5. **Send PR link to your Git Coordinator** on Slack/Discord
6. Address review comments
7. **Wait for explicit approval** - DO NOT self-merge
8. Git Coordinator merges after approval

#### For Git Coordinators → Dev Branch
1. Ensure team branch has all approved features
2. Pull latest from `dev`
3. Test integration locally
4. **Create PR from team branch to `dev`** with:
   - Title: `[TO-DEV] [TEAMNAME] Feature: description`
   - Label: `needs-lauren-review` + `team-[teamname]`
   - Tag @laurenmorgenthaler in description
5. **Send PR link to Lauren** on Slack/Discord
6. Lauren reviews and provides feedback
7. **Wait for explicit approval** - DO NOT self-merge
8. Lauren merges after approval
9. Lauren assigns developers for unit tests in `dev`
10. Lauren merges to `main` after tests pass

### Filtering PRs (For Lauren & Git Coordinators)

#### For Lauren - Only Review PRs to Dev:
```
GitHub PRs page → Filters:
- is:pr is:open base:dev
OR
- is:pr is:open label:needs-lauren-review
```
**You should only see 2-3 PRs max** (one per team when they're ready)

#### For Git Coordinators - Only Review Your Team:
```
Help Coordinator:
- is:pr is:open base:help
OR
- is:pr is:open label:team-help label:needs-coordinator-review

Support Coordinator:
- is:pr is:open base:support
OR
- is:pr is:open label:team-support label:needs-coordinator-review

Learn Coordinator:
- is:pr is:open base:learn
OR
- is:pr is:open label:team-learn label:needs-coordinator-review
```

### Preventing Chaos - Key Rules

🚫 **NEVER:**
- Merge your own PR (wait for approval)
- Create PR to `dev` if you're not a Git Coordinator
- Create PR to `main` (only Lauren does this)
- Merge without explicit approval comment
- Push directly to `main`, `dev`, or team branches

✅ **ALWAYS:**
- Use correct PR title format with `[TO-BRANCH]`
- Apply appropriate labels
- Tag the correct reviewer
- Send PR link directly to reviewer
- Wait for explicit "LGTM" or "Approved" comment
- Use draft PRs for work-in-progress

---

## PR Tracking & Communication

### Direct Communication Protocol

Since we can't enforce branch protection, **direct communication is mandatory**:

#### When You Create a PR:
1. **Post in team Slack/Discord channel:**
   ```
   📝 New PR for review:
   Title: [TO-HELP] Feature: Member search
   Link: [PR link]
   Reviewer: @GitCoordinator
   Status: Ready for review
   ```

2. **DM your reviewer** with the link

3. **Update when changes are made:**
   ```
   ✅ Updated PR - addressed all comments
   Link: [PR link]
   Ready for re-review
   ```

#### When You Review a PR:
1. **Leave clear approval comment:**
   ```
   ✅ APPROVED - Looks good, merging now
   ```
   OR
   ```
   🔄 CHANGES REQUESTED - See inline comments
   ```

2. **Update PR labels** accordingly

3. **Merge only after explicit approval**

### Using GitHub Projects (Optional but Recommended)

Lauren can set up a Project board to visualize PR flow:

**Board Columns:**
- 📝 Draft / In Progress
- 👀 Needs Coordinator Review
- 🔍 Needs Lauren Review
- ✅ Approved / Ready to Merge
- ✔️ Merged

**Benefits:**
- Visual overview of all PRs
- Easy to see bottlenecks
- Drag-and-drop to update status

### Slack/Discord Bot Integration (Optional)

Consider adding GitHub integration to auto-post:
- New PRs created
- PR reviews submitted  
- PRs merged
- Keeps everyone informed without manual updates

---

## Code Review Guidelines

### For Authors (PR Creators)
- **Keep PRs small**: Aim for < 400 lines of code changed
- **Self-review first**: Review your own diff before requesting review
- **Provide context**: Explain *why* you made certain choices
- **Be responsive**: Address comments within 24 hours
- **Be open**: Don't take feedback personally; we're all learning

### For Reviewers
- **Be timely**: Review within 24 hours
- **Be constructive**: Suggest solutions, not just problems
- **Focus on**: Logic errors, code clarity, potential bugs, adherence to standards
- **Don't nitpick**: Formatting can be handled by linters
- **Approve when**: Code works, is readable, and follows standards

### Review Checklist
- [ ] Code runs without errors
- [ ] Logic is sound and efficient
- [ ] Follows project conventions
- [ ] No console.logs or debugging code
- [ ] No hardcoded values that should be environment variables
- [ ] Comments explain *why*, not *what*
- [ ] No sensitive data (API keys, passwords)
- [ ] Responsive design considerations (if UI)
- [ ] Accessibility considerations (if UI)

---

## Merge Conflict Resolution

### What Are Merge Conflicts?

A merge conflict happens when two branches change the **same lines** in the **same file**. Git doesn't know which version to keep, so it asks you to decide. This is normal — it's not an error, and it doesn't mean anyone did anything wrong. With 12 developers editing shared files like `COMPONENT_GUIDE.md`, conflicts will happen.

**Example:** Two teammates both edit the Assignment Tracker table on separate branches to claim their components. When the second branch tries to merge, Git sees two different versions of the same rows and flags a conflict.

### How to Recognize a Conflict

When a conflict occurs, Git inserts **conflict markers** into the file:

```
<<<<<<< HEAD
(the version on your current branch)
=======
(the version from the incoming branch)
>>>>>>> branch-name
```

Your job is to:
1. Decide what the final version should look like (often a combination of both)
2. Delete the conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`)
3. Save, stage, and commit

### Option 1: Resolve on GitHub (Web Browser)

If a PR shows "This branch has conflicts that must be resolved," GitHub may let you resolve it in the browser:

1. Click **"Resolve conflicts"** on the PR page
2. GitHub opens a web editor showing the conflict markers
3. Edit the file to keep what you want and remove the markers
4. Click **"Mark as resolved"**
5. Click **"Commit merge"**

This works well for simple conflicts (like the assignment tracker table). For complex code conflicts, use your IDE instead.

### Option 2: Resolve in VS Code (Recommended)

VS Code has built-in merge conflict tools that make this much easier than editing markers by hand:

1. **Pull the latest team branch and merge locally:**
   ```bash
   git checkout help  # your team branch
   git pull origin help
   git checkout feature/yourname
   git merge help
   ```

2. **VS Code highlights the conflicts** with color-coded blocks and gives you clickable options:
   - **Accept Current Change** — keep your version
   - **Accept Incoming Change** — keep their version
   - **Accept Both Changes** — keep both (you may need to clean up)
   - **Compare Changes** — see a side-by-side diff

3. **After resolving all conflicts:**
   ```bash
   git add .
   git commit -m "resolve merge conflicts"
   git push
   ```

> **VS Code Tip:** Open the Source Control panel (Ctrl+Shift+G / Cmd+Shift+G) to see all conflicted files listed under "Merge Changes."

### Option 3: Resolve in Other IDEs

- **JetBrains (WebStorm, IntelliJ):** Git → Resolve Conflicts opens a 3-way merge tool
- **GitHub Desktop:** Guides you through conflicts with a visual editor

### Helpful Resources

- [GitHub Docs: Resolving a merge conflict on GitHub](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-on-github)
- [GitHub Docs: Resolving a merge conflict using the command line](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-using-the-command-line)
- [VS Code: Merge conflict handling](https://code.visualstudio.com/docs/sourcecontrol/overview#_merge-conflicts)
- [Atlassian: Git merge conflicts](https://www.atlassian.com/git/tutorials/using-branches/merge-conflicts)
- [Oh Shit, Git!?!](https://ohshitgit.com/) — quick fixes for common Git mistakes

### Conflict Prevention

- **Pull from your team branch frequently** (before starting work each day!)
- **Claim your assignment on the team branch directly** or merge your `feature/yourname` claim PR quickly — the assignment tracker table is the most common source of conflicts
- **Communicate with your team** about what files you're working on
- **Keep PRs small** and get them merged quickly
- **Coordinate with your Git Coordinator** when multiple people are editing shared files

---

## Team Roles & Responsibilities

### Individual Developers (Everyone)
- Work on assigned features in feature branches
- Write clean, documented code
- Commit frequently with meaningful messages
- Create PRs to team branch when feature is complete
- Participate in code reviews
- Pull latest changes daily
- Communicate blockers and progress

### Git Coordinators (One per team)
- Review and approve PRs from team members
- Merge approved features into team branch
- Ensure team branch stays in sync with `dev`
- Create PRs from team branch to `dev`
- Coordinate feature assignments to avoid conflicts
- Mentor team members on Git best practices
- Conduct team standups/check-ins

**Git Coordinators for each team:**
- **Help Team**: [Name TBD]
- **Support Team**: [Name TBD]
- **Learn Team**: [Name TBD]

### Project Lead (Lauren)
- Review and approve PRs to `dev`
- Merge `dev` into `main` after testing
- Manage GitHub repository settings and permissions
- Assign rotating unit testing responsibilities
- Handle hotfixes and emergency situations
- Maintain overall code quality and standards
- Deploy production releases

---

## Common Workflows

### Starting New Feature Work

```bash
# 1. Make sure you're on your team branch and it's up to date
git checkout help
git pull origin help

# 2. Create your feature branch
git checkout -b feature/help-member-search

# 3. Do your work, commit frequently
git add .
git commit -m "feat(help): implement basic search input"

# 4. Push to remote when ready
git push origin feature/help-member-search

# 5. Create PR on GitHub to your team branch
```

### Keeping Your Feature Branch Updated

```bash
# While working, periodically pull updates from team branch
git checkout help
git pull origin help
git checkout feature/help-member-search
git rebase help

# If conflicts, resolve them, then:
git add .
git rebase --continue
git push origin feature/help-member-search --force-with-lease
```

### After Your PR is Merged

```bash
# 1. Switch back to team branch
git checkout help

# 2. Pull the changes (includes your merged feature)
git pull origin help

# 3. Delete your local feature branch
git branch -d feature/help-member-search

# 4. Delete remote feature branch (if not auto-deleted)
git push origin --delete feature/help-member-search
```

### For Git Coordinators: Merging Team Branch to Dev

```bash
# 1. Ensure team branch is up to date
git checkout help
git pull origin help

# 2. Pull latest from dev
git checkout dev
git pull origin dev

# 3. Merge team branch locally to test
git merge help

# 4. Run tests locally
npm test

# 5. If tests pass, push to remote dev (if you have permissions)
# OR create PR on GitHub for Lauren to review
git push origin dev  # only if Lauren has given you permission
```

---

## Troubleshooting

### "I accidentally committed to the wrong branch"

```bash
# If you haven't pushed yet
git log  # note the commit hash
git reset HEAD~1  # undo the last commit, keep changes
git stash  # save your changes
git checkout correct-branch
git stash pop  # apply your changes
git add .
git commit -m "your commit message"
```

### "I need to undo my last commit"

```bash
# If you haven't pushed
git reset HEAD~1  # keeps changes in working directory

# If you've already pushed (use with caution!)
git revert HEAD  # creates a new commit that undoes the last one
```

### "My branch is way behind and I have conflicts"

```bash
# Talk to your Git Coordinator first!
# They can help you rebase or may suggest starting fresh

# If you must proceed:
git checkout your-feature-branch
git fetch origin
git rebase origin/[team-branch]
# Resolve conflicts as they appear
```

### "I pushed sensitive data (API key, password)"

1. **Tell Lauren immediately**
2. Rotate the compromised credential
3. Remove it from code and add to .env
4. Use git filter-branch or BFG Repo-Cleaner (Lauren can help)

### "GitHub says I don't have permission to push"

- Make sure you've been added to the organization
- Check you're pushing to the right branch (not `main` or `dev`)
- Contact Lauren if issues persist

---

## Additional Best Practices

### General Git Hygiene
- **Never commit directly to `main` or `dev`** (you can't, they're protected)
- **Delete branches after merging** (keeps repo clean)
- **Pull before you push** (avoid conflicts)
- **.gitignore is your friend** (never commit node_modules, .env, etc.)
- **Use meaningful branch names** (you'll thank yourself later)

### Code Quality
- **Run linter before committing** (`npm run lint`)
- **Format code consistently** (use Prettier or similar)
- **Comment complex logic** (explain *why*, not *what*)
- **Remove debugging code** (no console.logs in PRs)
- **Keep functions small** (easier to review and test)

### Communication
- **Ask questions early** (don't struggle for hours alone)
- **Update on blockers** (help your team help you)
- **Use GitHub Issues** (for tracking bugs and features)
- **Tag people in PR comments** (@username for specific questions)
- **Be kind in reviews** (we're all learning!)

---

## Quick Reference Commands

```bash
# See what branch you're on
git branch

# Create and switch to new branch
git checkout -b feature/help-new-feature

# Stage all changes
git add .

# Stage specific file
git add src/components/NewComponent.jsx

# Commit with message
git commit -m "feat(help): add new component"

# Push current branch to remote
git push origin feature/help-new-feature

# Pull latest from remote
git pull origin help

# See status of your working directory
git status

# See commit history
git log --oneline

# Discard changes in working directory
git checkout -- filename.js

# See what you've changed
git diff

# Rebase current branch on team branch
git rebase help
```

---

## GitHub Organization Setup (For Lauren)

### Repository Settings Recommendations

1. **Branch Protection Rules for `main`:**
   - Require pull request reviews before merging
   - Require status checks to pass (if CI/CD is set up)
   - Require linear history
   - Restrict who can push (Lauren only)
   - Require signed commits (optional, but recommended)

2. **Branch Protection Rules for `dev`:**
   - Require pull request reviews before merging
   - Require status checks to pass
   - Restrict who can push (Lauren only)

3. **Branch Protection Rules for team branches:**
   - Require pull request reviews (Git Coordinator)
   - Allow specified coordinators to push

4. **General Settings:**
   - Automatically delete head branches after merge
   - Enable issue templates
   - Enable PR templates
   - Set up CODEOWNERS file (optional)

---

## Resources

### Learning Git
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Atlassian Git Tutorials](https://www.atlassian.com/git/tutorials)
- [Oh Shit, Git!?!](https://ohshitgit.com/) - fixing common mistakes

### Tools
- [GitHub Desktop](https://desktop.github.com/) - GUI alternative to command line
- [GitKraken](https://www.gitkraken.com/) - Visual Git client
- [VS Code Git Integration](https://code.visualstudio.com/docs/editor/versioncontrol) - Built-in Git support

---

## Questions?

- **Slack/Discord**: Ask in #git-help channel
- **In class**: Lauren or your Git Coordinator
- **Office hours**: Schedule time with Lauren
- **GitHub Issues**: Tag @laurenmorgenthaler for clarification

---

**Remember**: Git is a tool to help us collaborate. These standards exist to make our lives easier, not harder. When in doubt, ask! We're all learning together.

**Good luck, team! Let's build something great for UILC! 🚀**
