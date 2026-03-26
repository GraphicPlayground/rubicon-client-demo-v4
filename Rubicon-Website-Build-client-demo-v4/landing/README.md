# Rubicon Under Construction Landing Pages

## 🎯 Purpose

This branch (`feature/under-construction-landing`) contains **two versions** of a temporary "Under Construction" landing page for the Rubicon Design + Construct website while the full site awaits new photography and final content approval.

---

## 📁 Branch Structure

```
/landing/
├── simple/          # Option A: Minimal under construction page
│   ├── index.html
│   ├── styles.css
│   └── assets/
├── brand/           # Option B: Premium brand-aligned page
│   ├── index.html
│   ├── styles.css
│   └── assets/
├── README.md        # This file
├── OPTIONS.md       # Comparison of A vs B
└── DEV_NOTES_UNDER_CONSTRUCTION.md  # Developer handover notes
```

---

## 🚀 Quick Start

### Running Locally

Both landing pages are **standalone HTML files** — no build process required.

**Option 1: Simple HTTP Server (Python)**
```bash
# For Option A (Simple)
cd landing/simple
python3 -m http.server 8000

# For Option B (Brand)
cd landing/brand
python3 -m http.server 8000
```

Then navigate to `http://localhost:8000`

**Option 2: VS Code Live Server**
1. Install the "Live Server" extension
2. Right-click on `landing/simple/index.html` or `landing/brand/index.html`
3. Select "Open with Live Server"

---

## 🔄 Switching Between Options on GitHub Pages

GitHub Pages is configured to serve from the `/docs` folder on the selected branch.

### To Deploy Option A (Simple):
```bash
# Copy simple version to docs
cp landing/simple/index.html docs/index.html
cp landing/simple/styles.css docs/styles.css
cp -r landing/simple/assets docs/

# Commit and push
git add docs/
git commit -m "Deploy Option A (Simple) to GitHub Pages"
git push origin feature/under-construction-landing
```

### To Deploy Option B (Brand):
```bash
# Copy brand version to docs
cp landing/brand/index.html docs/index.html
cp landing/brand/styles.css docs/styles.css
cp -r landing/brand/assets docs/

# Commit and push
git add docs/
git commit -m "Deploy Option B (Brand) to GitHub Pages"
git push origin feature/under-construction-landing
```

### To Set GitHub Pages Source:
1. Go to your repository on GitHub
2. Navigate to **Settings** > **Pages**
3. Under "Build and deployment":
   - Source: **Deploy from a branch**
   - Branch: **feature/under-construction-landing** → `/docs` folder
4. Click **Save**

The site will be live at:
`https://graphicplayground.github.io/Rubicon-Website-Build/`

---

## 📋 What's the Difference?

See [`OPTIONS.md`](./OPTIONS.md) for a detailed comparison of Option A vs Option B.

**TL;DR:**
- **Option A (Simple)**: Minimal holding page requested by directors
- **Option B (Brand)**: Premium brand-aligned experience following Rubicon Style Guide

---

## 🎨 Brand Assets Required

### For Option A:
- Rubicon logo (SVG or PNG)
- One hero image (Gympie project or similar)

### For Option B:
- Rubicon logo (SVG — white version preferred)
- Premium architectural hero image
- Brand colors: Black (#1a1a1a), Orange (#ff6633)

**Note:** Image paths in the HTML are placeholders. Replace `assets/` files with actual project imagery.

---

## 👥 Developer Handover

This branch is designed for easy handover to the WordPress/Elementor developer.

See [`DEV_NOTES_UNDER_CONSTRUCTION.md`](./DEV_NOTES_UNDER_CONSTRUCTION.md) for:
- Why this branch exists
- How to replicate these layouts in Elementor
- Image specifications and brand guidelines

---

## 🔧 Technical Details

- **Framework**: None (pure HTML/CSS for maximum GitHub Pages compatibility)
- **Typography**: 
  - Headings: Georgia Pro Light (fallback: Georgia, serif)
  - Body: Roboto (via Google Fonts), fallback: Helvetica Neue
- **Responsive**: Mobile-first design with breakpoints at 768px and 1024px
- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)

---

## 📞 Contact

For questions about this branch:
- **Project Lead**: Victor Rijken (victor@graphicplayground.com.au)
- **Stakeholders**: Steve Harvey (MD), Richard Butler (CEO)
- **Developer**: Joe (Digital Junkies)

---

## ⚠️ Important Notes

1. **This branch should NOT be merged into `main`** until directors approve going live
2. The main website code remains **untouched** in the root directory
3. All landing page work is isolated in the `/landing` directory
4. When ready to go live, one of the options will be selected and merged

---

## 📜 Version History

| Date | Version | Changes |
|------|---------|---------|
| 2025-12-09 | 1.0 | Initial creation of both landing options |

---

*This is a temporary holding branch. Full website launch pending new photography and final director approval.*
