# 🚀 QUICK START CARD - RUBICON UNDER CONSTRUCTION

**Copy-paste this into your terminal for a complete deployment in < 10 minutes**

---

## ⚡ FASTEST PATH TO DEPLOYMENT

### 1️⃣ ADD YOUR IMAGES FIRST ⚠️

```bash
# Navigate to project
cd "/Users/victorrijken/Library/CloudStorage/GoogleDrive-victor@graphicplayground.com.au/My Drive/📂 00_GraphicPlayground_Master/03_AI_Outputs/Rubicon-Website-Build"

# Open asset folders
open landing/simple/assets   # Add: rubicon-logo + hero-gympie.jpg
open landing/brand/assets    # Add: rubicon-logo (white) + hero-architecture.jpg
```

**⏸️  PAUSE**: Add your images, then continue...

---

### 2️⃣ CREATE & PUSH THE BRANCH

```bash
# Ensure you're in the repo directory
cd "/Users/victorrijken/Library/CloudStorage/GoogleDrive-victor@graphicplayground.com.au/My Drive/📂 00_GraphicPlayground_Master/03_AI_Outputs/Rubicon-Website-Build"

# Update main
git checkout main
git pull origin main

# Create new branch
git checkout -b feature/under-construction-landing

# Stage all landing files
git add landing/

# Commit
git commit -m "feat: Add under construction landing pages (Option A + Option B)

- Created standalone HTML/CSS landing pages in /landing directory
- Option A: Simple minimal under construction page
- Option B: Premium brand-aligned landing experience
- Added comprehensive documentation (README, OPTIONS, DEV_NOTES)
- Both options ready for deployment to GitHub Pages"

# Push to GitHub
git push -u origin feature/under-construction-landing

# Tag this release
git tag -a v1.0-under-construction -m "Under Construction Landing - Option A + B Complete"
git push origin v1.0-under-construction
```

---

### 3️⃣ DEPLOY OPTION A (Simple) OR OPTION B (Premium)

**Choose ONE of the following:**

#### 🅰️ Deploy Option A (Simple)

```bash
# Copy Option A to docs
cp landing/simple/index.html docs/index.html
cp landing/simple/styles.css docs/styles.css
cp -r landing/simple/assets/* docs/assets/

# Commit & push
git add docs/
git commit -m "deploy: Launch Option A (Simple) to GitHub Pages"
git push origin feature/under-construction-landing
```

#### 🅱️ Deploy Option B (Premium)

```bash
# Copy Option B to docs
cp landing/brand/index.html docs/index.html
cp landing/brand/styles.css docs/styles.css
cp -r landing/brand/assets/* docs/assets/

# Commit & push
git add docs/
git commit -m "deploy: Launch Option B (Premium) to GitHub Pages"
git push origin feature/under-construction-landing
```

---

### 4️⃣ CONFIGURE GITHUB PAGES (One-time setup)

1. Open: https://github.com/graphicplayground/Rubicon-Website-Build/settings/pages
2. Under "Build and deployment":
   - **Source**: Deploy from a branch
   - **Branch**: `feature/under-construction-landing`
   - **Folder**: `/docs`
3. Click **Save**
4. Wait 2-3 minutes

**Your site will be live at:**
https://graphicplayground.github.io/Rubicon-Website-Build/

---

## 🔄 SWITCH BETWEEN OPTIONS

### Switch to Option A:
```bash
rm -rf docs/*
cp landing/simple/index.html docs/
cp landing/simple/styles.css docs/
cp -r landing/simple/assets/* docs/
git add docs/ && git commit -m "deploy: Switch to Option A" && git push
```

### Switch to Option B:
```bash
rm -rf docs/*
cp landing/brand/index.html docs/
cp landing/brand/styles.css docs/
cp -r landing/brand/assets/* docs/
git add docs/ && git commit -m "deploy: Switch to Option B" && git push
```

---

## 👁️ TEST LOCALLY BEFORE DEPLOYING

### Test Option A:
```bash
cd landing/simple
python3 -m http.server 8000
# Open: http://localhost:8000
# Press Ctrl+C to stop
cd ../..
```

### Test Option B:
```bash
cd landing/brand
python3 -m http.server 8001
# Open: http://localhost:8001
# Press Ctrl+C to stop
cd ../..
```

---

## 📋 VERIFICATION CHECKLIST

Before going live, verify:

- [ ] Images display correctly (logo + hero)
- [ ] Phone numbers are clickable (open dialer on mobile)
- [ ] Email addresses are clickable (open mail client)
- [ ] Page is responsive (test on iPhone + iPad)
- [ ] Text is readable (no contrast issues)
- [ ] Brand colors are correct (Black #1a1a1a, Orange #ff6633)
- [ ] Typography matches Rubicon style guide

---

## 🆘 EMERGENCY COMMANDS

### Undo last commit (not pushed yet):
```bash
git reset --soft HEAD~1
```

### Roll back to previous version:
```bash
git log --oneline  # Find the commit hash
git checkout <commit-hash> -- docs/
git commit -m "rollback: Revert to previous version"
git push
```

### Start over completely:
```bash
git checkout main
git branch -D feature/under-construction-landing
git checkout -b feature/under-construction-landing
# Re-run all steps
```

---

## 📞 NEED HELP?

**Read These (in order):**
1. `landing/MASTER_SUMMARY.md` — Complete overview
2. `landing/GIT_WORKFLOW_16_STEPS.md` — Detailed Git guide
3. `landing/README.md` — Quick reference
4. `landing/OPTIONS.md` — A vs B comparison
5. `landing/VISUAL_ARCHITECTURE.md` — Visual diagrams

---

## ✅ SUCCESS LOOKS LIKE:

```
✅ Branch created: feature/under-construction-landing
✅ Files committed and pushed
✅ GitHub Pages configured
✅ Live site accessible
✅ Mobile + desktop tested
✅ Directors notified
✅ Documentation handed to developer (Joe)
```

---

## 🎯 TIMELINE

| Task | Time |
|------|------|
| Add images | 15 min |
| Create branch + push | 5 min |
| Deploy chosen option | 3 min |
| Configure GitHub Pages | 2 min |
| Wait for deployment | 3 min |
| Test & verify | 10 min |
| **TOTAL** | **38 minutes** |

---

## 💡 PRO TIPS

1. **Test locally first** — Don't deploy blind
2. **Mobile matters** — 60% of visitors use phones
3. **Directors decide** — Don't choose A or B yourself
4. **Keep it simple** — Don't add extra features
5. **Document changes** — Use clear commit messages

---

**🚀 Ready? Follow steps 1-4 above, and you'll be live in under 40 minutes!**

---

*Quick Start Card v1.0 | For Rubicon Under Construction Project*
