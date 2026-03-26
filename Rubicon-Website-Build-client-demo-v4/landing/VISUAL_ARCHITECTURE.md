# 📊 RUBICON UNDER CONSTRUCTION - VISUAL ARCHITECTURE

```
┌─────────────────────────────────────────────────────────────────┐
│  RUBICON WEBSITE BUILD - REPOSITORY STRUCTURE                   │
└─────────────────────────────────────────────────────────────────┘

📦 Rubicon-Website-Build/
│
├── 🌳 BRANCH: main (Production React Website)
│   ├── App.tsx                    ← Main React application
│   ├── components/                ← React components (Hero, Portfolio, etc.)
│   ├── index.html                 ← React entry point
│   ├── docs/                      ← GitHub Pages deployment (will be replaced)
│   └── ... (existing structure)
│
└── 🌿 BRANCH: feature/under-construction-landing (NEW!)
    │
    ├── landing/                                   ← 🆕 ALL NEW WORK HERE
    │   │
    │   ├── 📄 MASTER_SUMMARY.md                   ← 📍 START HERE!
    │   ├── 📄 README.md                           ← Quick start guide
    │   ├── 📄 OPTIONS.md                          ← A vs B comparison
    │   ├── 📄 DEV_NOTES_UNDER_CONSTRUCTION.md     ← For Joe (developer)
    │   ├── 📄 GIT_WORKFLOW_16_STEPS.md            ← Complete Git guide
    │   │
    │   ├── 📁 simple/                             ← Option A: Simple
    │   │   ├── index.html            ✅ Complete
    │   │   ├── styles.css            ✅ Complete
    │   │   └── assets/               ⚠️ ADD IMAGES
    │   │       └── PLACEHOLDER.md    ← Asset specs
    │   │
    │   └── 📁 brand/                              ← Option B: Premium
    │       ├── index.html            ✅ Complete
    │       ├── styles.css            ✅ Complete
    │       └── assets/               ⚠️ ADD IMAGES
    │           └── PLACEHOLDER.md    ← Asset specs
    │
    ├── docs/                         ← 📍 Deployment target (GitHub Pages)
    │   └── (copy chosen option here)
    │
    └── ... (main site code - UNTOUCHED)


═══════════════════════════════════════════════════════════════════

🎯 WORKFLOW VISUALIZATION

┌────────────┐      ┌────────────┐      ┌────────────┐
│   Step 1   │      │   Step 2   │      │   Step 3   │
│  Clone or  │ ───> │   Create   │ ───> │   Create   │
│   Update   │      │   Branch   │      │  Folders   │
│    Repo    │      │            │      │            │
└────────────┘      └────────────┘      └────────────┘
                                               │
                                               ▼
┌────────────┐      ┌────────────┐      ┌────────────┐
│   Step 6   │      │   Step 5   │      │   Step 4   │
│    Add     │ <─── │    Add     │ <─── │    Add     │
│    Docs    │      │  Option B  │      │  Option A  │
└────────────┘      └────────────┘      └────────────┘
      │
      ▼
┌────────────┐      ┌────────────┐      ┌────────────┐
│   Step 7   │      │   Step 8   │      │   Step 9   │
│    Test    │ ───> │    Test    │ ───> │   Stage    │
│  Option A  │      │  Option B  │      │    All     │
│   Locally  │      │   Locally  │      │   Files    │
└────────────┘      └────────────┘      └────────────┘
                                               │
                                               ▼
┌────────────┐      ┌────────────┐      ┌────────────┐
│   Step 12  │      │   Step 11  │      │   Step 10  │
│   Deploy   │ <─── │    Push    │ <─── │   Commit   │
│  to GitHub │      │     to     │      │    with    │
│    Pages   │      │   GitHub   │      │  Message   │
└────────────┘      └────────────┘      └────────────┘
      │
      ▼
┌────────────┐      ┌────────────┐      ┌────────────┐
│   Step 13  │      │   Step 14  │      │   Step 15  │
│   Switch   │ ───> │    Sync    │ ───> │    Tag     │
│  Between   │      │    with    │      │  Release   │
│   A & B    │      │    Main    │      │  Version   │
└────────────┘      └────────────┘      └────────────┘
                                               │
                                               ▼
                                        ┌────────────┐
                                        │   Step 16  │
                                        │   Create   │
                                        │    Pull    │
                                        │  Request   │
                                        └────────────┘


═══════════════════════════════════════════════════════════════════

🎨 OPTION A vs OPTION B VISUAL COMPARISON

┌───────────────────────────────────┐  ┌───────────────────────────────────┐
│     OPTION A: SIMPLE              │  │     OPTION B: PREMIUM             │
├───────────────────────────────────┤  ├───────────────────────────────────┤
│                                   │  │                                   │
│         [Rubicon Logo]            │  │     [Full-Screen Hero Image]      │
│                                   │  │     [Dark Overlay]                │
│                                   │  │                                   │
│   ┌─────────────────────────┐    │  │     [White Rubicon Logo]          │
│   │                         │    │  │           exceptional             │
│   │    [Hero Image]         │    │  │                                   │
│   │    (Gympie Project)     │    │  │                                   │
│   │                         │    │  │     ═══  Be Exceptional  ═══      │
│   └─────────────────────────┘    │  │                                   │
│                                   │  │     A new website experience      │
│   Under Construction              │  │         is coming soon            │
│                                   │  │                                   │
│   Our new website is being built.│  │   Creating environments of        │
│   Please get in touch:            │  │   exceptional maintenance...      │
│                                   │  │                                   │
│   ┌─────────┐  ┌─────────┐       │  │   ┌─────────┐  ┌─────────┐       │
│   │Brisbane │  │Melbourne│       │  │   │Brisbane │  │Melbourne│       │
│   │         │  │         │       │  │   │         │  │         │       │
│   │Address  │  │Address  │       │  │   │Address  │  │Address  │       │
│   │Phone    │  │Phone    │       │  │   │Phone    │  │Phone    │       │
│   │Email    │  │Email    │       │  │   │Email    │  │Email    │       │
│   └─────────┘  └─────────┘       │  │   └─────────┘  └─────────┘       │
│                                   │  │                                   │
│                                   │  │   Strategy + Design + Construct   │
│                                   │  │                                   │
└───────────────────────────────────┘  └───────────────────────────────────┘
   ✅ Fast & Simple                       ✅ Brand-Aligned & Premium
   ✅ 1-2 hour implementation              ✅ Rubicon Style Guide Compliant
   ✅ Universal compatibility              ✅ Subtle animations
   ⚠️  Generic feel                        ✅ Full brand experience
   ⚠️  Missed brand opportunity            ⚠️  Requires premium imagery


═══════════════════════════════════════════════════════════════════

📋 DEPLOYMENT DECISION TREE

               ┌─────────────────────────┐
               │  Need a placeholder     │
               │  page RIGHT NOW?        │
               └───────────┬─────────────┘
                           │
                 ┌─────────┴─────────┐
                 │                   │
              YES                   NO
                 │                   │
                 ▼                   ▼
    ┌────────────────────┐   ┌──────────────────┐
    │  Launch in < 2     │   │  Extended hold   │
    │  weeks?            │   │  period (4-8wks)?│
    └─────────┬──────────┘   └────────┬─────────┘
              │                       │
           YES│         NO            │
              │          │            │
              ▼          ▼            ▼
        ┌─────────┐ ┌──────────┐ ┌──────────┐
        │ OPTION  │ │ HYBRID:  │ │ OPTION B │
        │    A    │ │ A now,   │ │ PREMIUM  │
        │ SIMPLE  │ │ B later  │ │          │
        └─────────┘ └──────────┘ └──────────┘


═══════════════════════════════════════════════════════════════════

🚀 GITHUB PAGES DEPLOYMENT FLOW

┌──────────────┐
│ Local Files  │
│              │
│ landing/     │
│  simple/     │  ←─── OR ───→  landing/
│  brand/      │                 brand/
└──────┬───────┘
       │
       │ Step 12: Copy chosen option
       ▼
┌──────────────┐
│   /docs/     │
│  index.html  │
│  styles.css  │
│  assets/     │
└──────┬───────┘
       │
       │ git commit & push
       ▼
┌──────────────┐
│   GitHub     │
│  Repository  │
│  (branch)    │
└──────┬───────┘
       │
       │ GitHub Pages build (2-3 min)
       ▼
┌──────────────┐
│  🌍 LIVE!    │
│              │
│ https://     │
│ github.io/   │
│ Rubicon...   │
└──────────────┘


═══════════════════════════════════════════════════════════════════

⚙️ TECH STACK COMPARISON

╔══════════════════════════════════════════════════════════════════╗
║                       MAIN SITE vs LANDING                       ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                  ║
║  MAIN WEBSITE (React)          LANDING PAGES (Under Const.)     ║
║  ├─ React 19.2.0               ├─ Pure HTML5                    ║
║  ├─ TypeScript                 ├─ Pure CSS3                     ║
║  ├─ Vite build tool            ├─ No build process              ║
║  ├─ 21 TSX components          ├─ 2 standalone pages            ║
║  ├─ Complex routing            ├─ Single page each              ║
║  ├─ Google Genai               ├─ No JavaScript                 ║
║  └─ Production in progress     └─ Production ready TODAY        ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝


═══════════════════════════════════════════════════════════════════

📁 FILE SIZE METRICS

Option A (Simple):
├─ index.html .......... 2.4 KB
├─ styles.css .......... 2.7 KB
└─ assets/ ............. ~300 KB (images)
   TOTAL ............... ~305 KB
   Load Time ........... <1 second

Option B (Brand):
├─ index.html .......... 4.1 KB
├─ styles.css .......... 8.7 KB
├─ Google Fonts ........ ~50 KB
└─ assets/ ............. ~500 KB (images)
   TOTAL ............... ~563 KB
   Load Time ........... <2 seconds

Documentation:
├─ README.md ..................... 4.7 KB
├─ OPTIONS.md .................... 6.5 KB
├─ DEV_NOTES_UNDER_CONSTRUCTION ... 10.2 KB
├─ GIT_WORKFLOW_16_STEPS.md ....... 15.3 KB
└─ MASTER_SUMMARY.md .............. 15.2 KB
   TOTAL DOCS .................... 51.9 KB


═══════════════════════════════════════════════════════════════════

✅ COMPLETION CHECKLIST

Pre-Deployment:
☐  Assets added to simple/assets/
☐  Assets added to brand/assets/
☐  Tested Option A locally
☐  Tested Option B locally
☐  Directors chose Option A or B

Git Operations:
☐  Created feature/under-construction-landing branch
☐  Committed all files
☐  Pushed to GitHub
☐  Tagged v1.0-under-construction

Deployment:
☐  Copied chosen option to /docs
☐  Configured GitHub Pages
☐  Verified live site works
☐  Tested on mobile devices
☐  Tested on desktop browsers

Handover:
☐  Shared docs with Joe (developer)
☐  Notified Steve Harvey
☐  Notified Richard Butler
☐  DNS/redirects configured

Final Sign-Off:
☐  Client approval received
☐  Site performance verified
☐  All documentation complete
☐  Ready for full site development


═══════════════════════════════════════════════════════════════════

🎯 SUCCESS = ALL BOXES CHECKED ✅

```

---

**This visual guide shows the complete architecture, workflow, and decision-making process for the Rubicon Under Construction landing pages.**

**📍 Pro Tip**: Print or bookmark this diagram for quick reference during implementation.
