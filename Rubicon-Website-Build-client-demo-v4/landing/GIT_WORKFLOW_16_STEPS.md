# ELI16 Git Workflow: Under Construction Branch

**Complete 16-Step Guide for Managing the Rubicon Under Construction Landing Pages**

---

## Prerequisites

Before starting, ensure you have:
- Git installed on your Mac
- GitHub account with access to the Rubicon-Website-Build repository
- Terminal application open
- Basic familiarity with copy/paste commands

---

## STEP 1: Clone or Update the Repository

**Goal**: Get the latest version of the Rubicon repository on your local machine

**Commands**:
```bash
# Navigate to your projects directory
cd ~/Library/CloudStorage/GoogleDrive-victor@graphicplayground.com.au/My\ Drive/📂\ 00_GraphicPlayground_Master/03_AI_Outputs

# If you already have the repo, update it:
cd Rubicon-Website-Build
git checkout main
git pull origin main

# If you DON'T have the repo yet, clone it:
# git clone https://github.com/graphicplayground/Rubicon-Website-Build.git
# cd Rubicon-Website-Build
```

**Expected Result**:
```
Already up to date.
```
or (if there were changes):
```
Updating abc1234..def5678
Fast-forward
 file.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

---

## STEP 2: Create the New Under Construction Branch

**Goal**: Create a new branch specifically for landing page work, separate from main

**Commands**:
```bash
git checkout -b feature/under-construction-landing
```

**Expected Result**:
```
Switched to a new branch 'feature/under-construction-landing'
```

**Verification**:
```bash
git branch
```
You should see:
```
* feature/under-construction-landing
  main
```
(The asterisk shows your current branch)

---

## STEP 3: Create the Landing Directory Structure

**Goal**: Set up the folder structure for both landing page options

**Commands**:
```bash
# Create directory structure
mkdir -p landing/simple/assets
mkdir -p landing/brand/assets

# Verify structure was created
ls -R landing/
```

**Expected Result**:
```
landing/:
brand  simple

landing/brand:
assets

landing/simple:
assets
```

---

## STEP 4: Add Option A (Simple) Files

**Goal**: Add the simple under construction page files to the repository

**Commands**:
```bash
# Copy Option A files from where they were created
# (If you generated them with Antigravity, they're already in place)
# Otherwise, create or copy them now

# Verify files exist
ls -la landing/simple/
```

**Expected Result**:
```
total X
drwxr-xr-x  5 victor  staff  160 Dec  9 17:00 .
drwxr-xr-x  4 victor  staff  128 Dec  9 17:00 ..
drwxr-xr-x  2 victor  staff   64 Dec  9 17:00 assets
-rw-r--r--  1 victor  staff 1234 Dec  9 17:00 index.html
-rw-r--r--  1 victor  staff 3456 Dec  9 17:00 styles.css
```

**Note**: You'll need to add your actual images to the `assets` folder manually.

---

## STEP 5: Add Option B (Brand) Files

**Goal**: Add the premium brand-aligned landing page files

**Commands**:
```bash
# Verify Option B files exist
ls -la landing/brand/
```

**Expected Result**:
```
total X
drwxr-xr-x  5 victor  staff  160 Dec  9 17:00 .
drwxr-xr-x  4 victor  staff  128 Dec  9 17:00 ..
drwxr-xr-x  2 victor  staff   64 Dec  9 17:00 assets
-rw-r--r--  1 victor  staff 2345 Dec  9 17:00 index.html
-rw-r--r--  1 victor  staff 8901 Dec  9 17:00 styles.css
```

---

## STEP 6: Add Documentation Files

**Goal**: Ensure all README and documentation files are in place

**Commands**:
```bash
# Verify documentation files
ls -la landing/*.md
```

**Expected Result**:
```
-rw-r--r--  1 victor  staff  5678 Dec  9 17:00 landing/DEV_NOTES_UNDER_CONSTRUCTION.md
-rw-r--r--  1 victor  staff  4567 Dec  9 17:00 landing/OPTIONS.md
-rw-r--r--  1 victor  staff  3456 Dec  9 17:00 landing/README.md
```

---

## STEP 7: Test Option A Locally

**Goal**: Preview the simple landing page in a browser to verify it works

**Commands**:
```bash
# Navigate to Option A directory
cd landing/simple

# Start a local web server (Python 3)
python3 -m http.server 8000
```

**Expected Result**:
```
Serving HTTP on :: port 8000 (http://[::]:8000/) ...
```

**Action**: 
1. Open your browser
2. Navigate to `http://localhost:8000`
3. Verify the page displays correctly
4. Press `Ctrl+C` in terminal to stop the server

**Return to root**:
```bash
cd ../..
```

---

## STEP 8: Test Option B Locally

**Goal**: Preview the premium brand landing page in a browser

**Commands**:
```bash
# Navigate to Option B directory
cd landing/brand

# Start a local web server
python3 -m http.server 8001
```

**Expected Result**:
```
Serving HTTP on :: port 8001 (http://[::]:8001/) ...
```

**Action**:
1. Open your browser
2. Navigate to `http://localhost:8001`
3. Verify animations, colors, and layout
4. Press `Ctrl+C` to stop the server

**Return to root**:
```bash
cd ../..
```

---

## STEP 9: Stage All Landing Files for Commit

**Goal**: Prepare all new landing page files to be committed to Git

**Commands**:
```bash
# Add all landing files
git add landing/

# Verify what's staged
git status
```

**Expected Result**:
```
On branch feature/under-construction-landing
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   landing/DEV_NOTES_UNDER_CONSTRUCTION.md
        new file:   landing/OPTIONS.md
        new file:   landing/README.md
        new file:   landing/brand/index.html
        new file:   landing/brand/styles.css
        new file:   landing/simple/index.html
        new file:   landing/simple/styles.css
```

---

## STEP 10: Commit Changes with Clear Message

**Goal**: Save your changes to Git history with a descriptive commit message

**Commands**:
```bash
git commit -m "feat: Add under construction landing pages (Option A + Option B)

- Created standalone HTML/CSS landing pages in /landing directory
- Option A: Simple minimal under construction page
- Option B: Premium brand-aligned landing experience
- Added comprehensive documentation (README, OPTIONS, DEV_NOTES)
- Both options ready for deployment to GitHub Pages"
```

**Expected Result**:
```
[feature/under-construction-landing abc1234] feat: Add under construction landing pages (Option A + Option B)
 7 files changed, 856 insertions(+)
 create mode 100644 landing/DEV_NOTES_UNDER_CONSTRUCTION.md
 create mode 100644 landing/OPTIONS.md
 create mode 100644 landing/README.md
 create mode 100644 landing/brand/index.html
 create mode 100644 landing/brand/styles.css
 create mode 100644 landing/simple/index.html
 create mode 100644 landing/simple/styles.css
```

---

## STEP 11: Push Branch to GitHub

**Goal**: Upload your new branch to GitHub so others can see it

**Commands**:
```bash
git push -u origin feature/under-construction-landing
```

**Expected Result**:
```
Enumerating objects: 15, done.
Counting objects: 100% (15/15), done.
Delta compression using up to 8 threads
Compressing objects: 100% (12/12), done.
Writing objects: 100% (14/14), 12.34 KiB | 6.17 MiB/s, done.
Total 14 (delta 3), reused 0 (delta 0), pack-reused 0
remote: Resolving deltas: 100% (3/3), done.
To https://github.com/graphicplayground/Rubicon-Website-Build.git
 * [new branch]      feature/under-construction-landing -> feature/under-construction-landing
Branch 'feature/under-construction-landing' set up to track remote branch 'feature/under-construction-landing' from 'origin'.
```

---

## STEP 12: Deploy Chosen Option to GitHub Pages

**Goal**: Copy your chosen landing page to `/docs` folder so GitHub Pages can serve it

**For Option A (Simple)**:
```bash
# Copy Option A files to docs directory
cp landing/simple/index.html docs/index.html
cp landing/simple/styles.css docs/styles.css
cp -r landing/simple/assets docs/

# Stage the changes
git add docs/

# Commit
git commit -m "deploy: Deploy Option A (Simple) to GitHub Pages"

# Push
git push origin feature/under-construction-landing
```

**For Option B (Brand)** — use same pattern:
```bash
cp landing/brand/index.html docs/index.html
cp landing/brand/styles.css docs/styles.css
cp -r landing/brand/assets docs/

git add docs/
git commit -m "deploy: Deploy Option B (Brand) to GitHub Pages"
git push origin feature/under-construction-landing
```

**Expected Result**: Files copied to `/docs` and committed

**Configure GitHub Pages** (one-time only):
1. Go to https://github.com/graphicplayground/Rubicon-Website-Build
2. Click **Settings** → **Pages**
3. Under "Build and deployment":
   - Source: **Deploy from a branch**
   - Branch: **feature/under-construction-landing** → **/docs** → Save

**Wait 2-3 minutes**, then visit:
`https://graphicplayground.github.io/Rubicon-Website-Build/`

---

## STEP 13: Switch Between Option A and Option B

**Goal**: Easily swap which landing page is live on GitHub Pages

**To Switch from A to B**:
```bash
# Remove current docs content
rm -rf docs/*

# Copy Option B
cp landing/brand/index.html docs/
cp landing/brand/styles.css docs/
cp -r landing/brand/assets docs/

# Commit and push
git add docs/
git commit -m "deploy: Switch from Option A to Option B"
git push origin feature/under-construction-landing
```

**To Switch from B to A**:
```bash
# Remove current docs content
rm -rf docs/*

# Copy Option A
cp landing/simple/index.html docs/
cp landing/simple/styles.css docs/
cp -r landing/simple/assets docs/

# Commit and push
git add docs/
git commit -m "deploy: Switch from Option B to Option A"
git push origin feature/under-construction-landing
```

**Expected Result**: After 2-3 minutes, the live site updates

---

## STEP 14: Keep Branch Synced with Main

**Goal**: If main branch gets updates, merge them into your landing branch

**Commands**:
```bash
# Switch to main branch
git checkout main

# Pull latest changes
git pull origin main

# Switch back to landing branch
git checkout feature/under-construction-landing

# Merge main into landing branch
git merge main
```

**Expected Result** (if no conflicts):
```
Already up to date.
```

**Or** (if there were changes):
```
Updating abc1234..def5678
Fast-forward
 some-file.tsx | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

**If there ARE conflicts**:
```
Auto-merging file.txt
CONFLICT (content): Merge conflict in file.txt
Automatic merge failed; fix conflicts and then commit the result.
```

**To resolve conflicts**:
1. Open conflicted files in your editor
2. Look for conflict markers: `<<<<<<< HEAD`
3. Choose which version to keep
4. Save the file
5. Run: `git add <filename>`
6. Run: `git commit -m "merge: Resolve conflicts from main"`
7. Run: `git push origin feature/under-construction-landing`

**Important**: Your `/landing` directory should NEVER conflict with main since it doesn't exist there.

---

## STEP 15: Tag a Release Version

**Goal**: Mark this work as a release that can be referenced later

**Commands**:
```bash
# Create an annotated tag
git tag -a v1.0-under-construction -m "Under Construction Landing - Option A + B Complete"

# Push the tag to GitHub
git push origin v1.0-under-construction
```

**Expected Result**:
```
Total 0 (delta 0), reused 0 (delta 0), pack-reused 0
To https://github.com/graphicplayground/Rubicon-Website-Build.git
 * [new tag]         v1.0-under-construction -> v1.0-under-construction
```

**To View Tags**:
```bash
git tag
```

**To View Tag Details**:
```bash
git show v1.0-under-construction
```

---

## STEP 16: Create Pull Request (When Ready to Merge to Main)

**Goal**: Propose merging your landing page branch into main (only when approved for live launch)

**Commands** (to prepare):
```bash
# Ensure everything is pushed
git push origin feature/under-construction-landing

# Verify branch is clean
git status
```

**Expected Result**:
```
On branch feature/under-construction-landing
Your branch is up to date with 'origin/feature/under-construction-landing'.

nothing to commit, working tree clean
```

**Create Pull Request on GitHub**:
1. Go to https://github.com/graphicplayground/Rubicon-Website-Build
2. Click **"Pull requests"** tab
3. Click **"New pull request"**
4. Base: **main** ← Compare: **feature/under-construction-landing**
5. Click **"Create pull request"**
6. Title: `Launch Under Construction Landing (Option [A/B])`
7. Description:
```markdown
## Summary
This PR adds the Under Construction landing page to the main site.

## What Changed
- Added `/landing` directory with Option A and Option B
- Deployed [Option A / Option B] to `/docs` for GitHub Pages
- Added comprehensive documentation

## Testing
- [x] Tested locally on Chrome, Firefox, Safari
- [x] Tested on mobile devices
- [x] Verified GitHub Pages deployment
- [x] Directors approved [Option A / Option B]

## Post-Merge Actions
- Update DNS (if needed)
- Notify stakeholders of live URL
- Hand documentation to Elementor developer (Joe)

## Reviewers
@steve-harvey @richard-butler @victor-rijken
```

8. Click **"Create pull request"**
9. Wait for reviews and approval
10. Once approved, click **"Merge pull request"** → **"Confirm merge"**

**Expected Result**: Branch is merged into main, and the under construction page is now part of the official website.

---

## BONUS: Roll Back if Something Breaks

**Goal**: Quickly revert to a previous working state

**Scenario 1: Undo Last Commit (Not Pushed Yet)**:
```bash
git reset --soft HEAD~1
```
This undoes the commit but keeps your changes.

**Scenario 2: Undo Last Commit (Already Pushed)**:
```bash
# Find the commit hash you want to revert to
git log --oneline

# Revert to that commit (creates a new commit)
git revert <commit-hash>

# Push the revert
git push origin feature/under-construction-landing
```

**Scenario 3: Nuclear Option (Discard ALL Changes)**:
```bash
# WARNING: This deletes all uncommitted work
git reset --hard HEAD

# Or reset to match what's on GitHub
git reset --hard origin/feature/under-construction-landing
```

**Scenario 4: Roll Back GitHub Pages to Previous Version**:
```bash
# Find the previous working commit
git log --oneline

# Checkout that version
git checkout <commit-hash> -- docs/

# Commit the rollback
git commit -m "rollback: Revert docs to previous working version"

# Push
git push origin feature/under-construction-landing
```

**Expected Result**: Site reverts to previous state in 2-3 minutes.

---

## Quick Reference Commands

### Most Common Tasks

**Check where you are**:
```bash
git status
git branch
```

**Switch branches**:
```bash
git checkout main
git checkout feature/under-construction-landing
```

**See what changed**:
```bash
git log --oneline
git diff
```

**Deploy Option A**:
```bash
rm -rf docs/*
cp landing/simple/* docs/
cp -r landing/simple/assets docs/
git add docs/ && git commit -m "deploy: Option A" && git push
```

**Deploy Option B**:
```bash
rm -rf docs/*
cp landing/brand/* docs/
cp -r landing/brand/assets docs/
git add docs/ && git commit -m "deploy: Option B" && git push
```

---

## Summary

You now have:
✅ A dedicated branch for Under Construction work  
✅ Two landing page options (A and B)  
✅ The ability to test locally  
✅ The ability to switch between options on GitHub Pages  
✅ Complete documentation for developers  
✅ A tagged release for reference  
✅ Knowledge of how to merge to main when ready  
✅ Rollback strategies if things break  

**The main website code is completely untouched and safe.**

---

**Questions?** Review the documentation in `/landing/README.md` or reach out to technical support.

**Good luck! 🚀**
