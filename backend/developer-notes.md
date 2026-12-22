 # Developer Notes

 # notes 1:

This file contains useful JavaScript concepts, code snippets, explanations, and development tips that I learn while coding.

---

## 1. JavaScript

### 1.1 Remove All Whitespace from a String

**Code:**
```javascript
set: (value) => value.replace(/\s+/g, "")
```

**Explanation:**

- `set`: Defines how the value should be modified before being saved.
- `value`: The input value provided by the user.
- `replace()`: Replaces matching characters with another value.
- `/\s+/g`: Regular expression that matches all consecutive whitespace characters.
- `\s`: Matches whitespace characters such as spaces, tabs, and newlines.
- `+`: Matches one or more consecutive occurrences.
- `g`: Global flag that searches throughout the entire string.
- `""`: Replaces the matched whitespace with an empty string, effectively removing it.

**Example:**

```javascript
const value = "John Doe 123";

const result = value.replace(/\s+/g, "");

console.log(result); // "JohnDoe123"
```

**Key Takeaway:**

This expression removes all whitespace characters from a string, including spaces between words.

**Related Concept:**
- `trim()` – Removes whitespace only from the beginning and end of a string.
- `replace()` – Replaces matching characters or patterns in a string.

---------------------------------------------------------------

# notes 2:

`routeBodyValidation`: exist in middlwares it Validate request body

`routeQueryValidation`:exist in middlwares Validate request query

`repositories`: work with database

# How to Correct Git Commit Author Information

Use this guide when Git commits were created using the wrong author name or email, and you want to correct the author information before creating a Pull Request.

**Important:** Only correct commits that you personally created. Do not change another developer's identity to yours.

## Step 1: Check Your Current Branch

Run:

```bash
git branch
```

The branch with `*` is your current branch.

You can also check the exact current branch name using:

```bash
git branch --show-current
```

For example, the output might be:

```text
feature/user-profile
```

Make sure you are working on the correct branch before continuing.

## Step 2: Review Commits on Your Current Branch

Before changing anything, identify the commits that belong to your feature branch.

### Option 1: View all commits in the current branch

```bash
git log HEAD --format="%h | Author: %an <%ae> | Committer: %cn <%ce>"
```

This displays the commit history reachable from your current branch, including commits inherited from the base branch.

To view only the latest 10 commits:

```bash
git log -10 --format="%h | Author: %an <%ae> | Committer: %cn <%ce>"
```

### Option 2: View only commits that are not in develop

First, update your remote branch information:

```bash
git fetch origin
```

Then run:

```bash
git log origin/develop..HEAD --format="%h | Author: %an <%ae> | Committer: %cn <%ce>"
```

This shows commits that exist in your current branch but are not yet included in `origin/develop`.

For example, if you are working on:

```text
feature/user-profile
```

and it was created from `develop`, this command helps identify the commits added to your feature branch.

### Option 3: Compare a specific feature branch with develop

You can also specify the branch names directly:

```bash
git log develop..feature/user-profile --oneline
```

To display author and committer information:

```bash
git log develop..feature/user-profile --format="%h | Author: %an <%ae> | Committer: %cn <%ce>"
```

Replace `feature/user-profile` with the actual feature branch name.

### Understanding the commands

| Command | What it does |
|---|---|
| `git log HEAD` | Displays commits reachable from the current branch. |
| `git log -10` | Displays the latest 10 commits. |
| `git log origin/develop..HEAD` | Displays commits in your current branch that are not in remote develop. |
| `git log develop..feature/user-profile` | Compares a specific feature branch with develop. |
| `git fetch origin` | Updates information about remote branches without changing your working files. |

**Important:** Commits shown by `develop..feature-branch` are not automatically all your commits. Check the Author name and email to identify which commits you personally created.

If you want to filter commits by a particular author, you can also use:

```bash
git log origin/develop..HEAD --author="Your Name" --format="%h | Author: %an <%ae>"
```

## Step 3: Create a Backup Branch

Before changing commit history, create a backup:

```bash
git branch backup-before-author-correction
```

Use a unique backup branch name if you already have one.

## Step 4: Start Interactive Rebase

Count the commits you want to review and replace `4` with the correct number.

For example, to review the latest four commits:

```bash
git rebase -i HEAD~4
```

**Note:** This command selects the latest four commits on your current branch. Make sure they are the commits you intend to correct.

## Step 5: Change pick to edit

Git will open the Vim editor with a list similar to this:

```text
pick abc1234 First commit
pick def5678 Second commit
pick ghi9012 Third commit
pick jkl3456 Fourth commit
```

Change `pick` to `edit` only for the commits you personally created and want to correct.

Example:

```text
edit abc1234 First commit
edit def5678 Second commit
edit ghi9012 Third commit
pick jkl3456 Fourth commit
```

To edit in Vim:

1. Press `Esc`.
2. Type:

```vim
:1,3s/^pick/edit/
```

3. Press `Enter`.
4. Press `Esc` again.
5. Type `:wq`.
6. Press `Enter` to save and exit.

The command changes `pick` to `edit` on the first three lines only. Adjust the line range to match the commits you selected.

## Step 6: Correct the Author Information

Git will stop at each commit marked `edit`.

Run:

```bash
git commit --amend --no-edit --author="Your Full Name <your-email@example.com>"
```

Replace the name and email with your correct Git identity.

For example:

```bash
git commit --amend --no-edit --author="Tuyikunde Jackson <tuyikundejackson74@gmail.com>"
```

This changes the Author information of the current commit without changing its commit message.

## Step 7: Continue the Rebase

After correcting each commit, run:

```bash
git rebase --continue
```

Git will stop at the next commit marked `edit`.

Repeat Step 6 and Step 7 until all selected commits have been corrected and the rebase is complete.

## Step 8: Verify the Updated Commit History

After the rebase finishes, check the latest commits:

```bash
git log -10 --format="%h | Author: %an <%ae> | Committer: %cn <%ce>"
```

You can also compare your feature branch with develop again:

```bash
git log origin/develop..HEAD --format="%h | Author: %an <%ae> | Committer: %cn <%ce>"
```

Confirm that the author names and email addresses are correct.

Check your working tree:

```bash
git status
```

## Step 9: Update the Remote Branch on GitHub

If the original commits were already pushed to GitHub, update the remote branch using:

```bash
git push --force-with-lease origin your-branch-name
```

For example:

```bash
git push --force-with-lease origin feature/user-profile
```

**Important notes:**

- Rewriting commits changes their commit hashes.
- `--force-with-lease` is safer than `--force` because it checks whether the remote branch has changed unexpectedly.
- Coordinate with teammates if they are using the same branch.
- Do not push until you have verified the corrected history.
- If the branch is protected, GitHub may reject the force push.
- A successful push does not automatically create a Pull Request.

## Useful Recovery Command

If something goes wrong before the rebase finishes, you can cancel the rebase:

```bash
git rebase --abort
```

This returns the branch to its state before the current rebase started.

Keep your backup branch until you have verified that everything is correct.

---

## Recommended Workflow Summary

Follow this order whenever you need to correct commit author information:

1. Check your current branch.
2. Fetch the latest remote branch information.
3. Identify commits that belong to your feature branch.
4. Review their Author names and email addresses.
5. Identify only the commits you personally created.
6. Create a backup branch.
7. Start interactive rebase.
8. Change `pick` to `edit` for the selected commits.
9. Amend each commit with the correct author information.
10. Continue the rebase until it finishes.
11. Verify the updated commit history.
12. Push the corrected branch using `--force-with-lease`.

**Always verify commit ownership before changing author information.**


# How to Check Differences Between a Feature Branch and the Main Branch

Use this guide when you want to check whether your current feature branch contains commits or code changes that are not yet included in the main development branch on GitHub.

In this project, the main development branch is:

```bash
develop
```

For example, assume you are currently working on:

```bash
feature/user-profile
```

## Step 1: Check Your Current Branch

Run:

```bash
git branch
```

The branch marked with `*` is your current branch.

To display only the current branch name:

```bash
git branch --show-current
```

## Step 2: Fetch the Latest Changes from GitHub

Before comparing branches, update your local information about remote branches:

```bash
git fetch origin
```

**Explanation:**

- `git fetch`: Retrieves the latest commits and branch information from the remote repository.
- `origin`: Refers to the remote GitHub repository.
- It does not automatically merge changes into your current branch or modify your working files.

## Step 3: Check Commits in Your Feature Branch That Are Not in Develop

Run:

```bash
git log origin/develop..HEAD --oneline
```

**Explanation:**

- `origin/develop`: The latest known develop branch on GitHub.
- `HEAD`: Your currently checked-out branch.
- `..`: Shows commits reachable from the right side but not from the left side.
- `--oneline`: Displays each commit in a short format.

**Important:** This command shows commits in your current local branch that are not included in `origin/develop`.

## Step 4: Compare Both Branches at the Same Time

Run:

```bash
git log --oneline --left-right origin/develop...HEAD
```

This command displays commits that exist on one branch but not the other.

**Understanding the symbols:**

| Symbol | Meaning |
|---|---|
| `<` | Commit exists in `origin/develop` but not in your current branch. |
| `>` | Commit exists in your current branch but not in `origin/develop`. |

For example:

```text
< abc1234 Add savings dashboard
> def5678 Add user profile endpoint
> ghi9012 Add profile validation
```

This means:
- `develop` has one commit that your feature branch does not have.
- Your feature branch has two commits that are not in `develop`.

## Step 5: Compare Changed Files

To see which files have changed between your feature branch and develop:

```bash
git diff origin/develop...HEAD --stat
```

This displays a summary of changed files, including:
- Files added.
- Files modified.
- Files deleted.
- Number of insertions and deletions.

To see the actual code differences:

```bash
git diff origin/develop...HEAD
```

## Step 6: Compare Your Local Branch with Its GitHub Version

Sometimes your local feature branch and the remote GitHub branch may contain different commits.

First, fetch the latest information:

```bash
git fetch origin
```

Then run:

```bash
git log --oneline --left-right HEAD...origin/feature/user-profile
```

Replace `feature/user-profile` with your actual branch name.

**Understanding the symbols:**

| Symbol | Meaning |
|---|---|
| `<` | Commit exists locally but not on GitHub. |
| `>` | Commit exists on GitHub but not locally. |

To check the current branch status:

```bash
git status -sb
```

Example:

```text
## feature/user-profile...origin/feature/user-profile [behind 2]
```

This means your local branch is two commits behind its remote version.

## Step 7: Compare the GitHub Feature Branch Directly with GitHub Develop

If you want to check the commits that exist on GitHub's feature branch but are not yet included in GitHub's develop branch, run:

```bash
git log origin/develop..origin/feature/user-profile --oneline
```

To check the changed files:

```bash
git diff origin/develop...origin/feature/user-profile --stat
```

This is useful when your local branch might be outdated.

## Understanding the Main Commands

| Command | Purpose |
|---|---|
| `git fetch origin` | Updates remote branch information. |
| `git branch` | Lists local branches. |
| `git branch --show-current` | Shows the current branch. |
| `git status -sb` | Shows local and remote branch status. |
| `git log origin/develop..HEAD --oneline` | Shows commits in the current branch but not in remote develop. |
| `git log --left-right origin/develop...HEAD` | Compares commits on both branches. |
| `git diff origin/develop...HEAD --stat` | Shows a summary of changed files. |
| `git diff origin/develop...HEAD` | Shows actual code differences. |
| `git log origin/develop..origin/feature/user-profile` | Compares GitHub feature branch commits against GitHub develop. |

## Recommended Workflow

Whenever you want to check whether your feature branch contains changes that are not yet in the main development branch, follow this order:

**1. Check your current branch:**

```bash
git branch --show-current
```

**2. Fetch the latest remote information:**

```bash
git fetch origin
```

**3. Compare commits:**

```bash
git log --oneline --left-right origin/develop...HEAD
```

**4. Check changed files:**

```bash
git diff origin/develop...HEAD --stat
```

**5. Check whether your local branch is synchronized with GitHub:**

```bash
git status -sb
```

## Important Notes

- Always run `git fetch origin` before comparing remote branches.
- `origin/develop` represents the remote development branch.
- `HEAD` represents your current local branch.
- An empty result from `git log origin/develop..HEAD` means there are no commits unique to your current branch compared with remote develop.
- An empty result does not necessarily mean both branches are identical; your feature branch might be behind develop.
- `git diff` compares code changes, while `git log` compares commit history.
- These commands only inspect branch differences; they do not merge, delete, or push commits.

**Key Takeaway:**

Use `git log` to compare commit history and `git diff` to compare code changes. Always fetch the latest remote information before checking differences.