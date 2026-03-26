# Rubicon Website - Visual Layout Reference

**Quick visual reference for page layouts and component structures**

---

## HOME PAGE LAYOUT

```
┌─────────────────────────────────────────────────────────────┐
│                        NAVBAR                               │
│  [Logo] [Home] [Approach] [Projects] [About] [Contact] [CTA]│
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                     HERO SECTION                            │
│                  (Full-screen slideshow)                    │
│                                                             │
│  Strategy + Design + Construct                              │
│  Creating environments that captivate & inspire             │
│                                                             │
│                  [Background: Rotating images]              │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│             PARTNERS MARQUEE                                │
│  [Logo] [Logo] [Logo] [Logo] [Logo] [Logo] [Logo]          │
│  ← ← ← Infinite scroll ← ← ←                               │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                   STAKES SECTION                            │
│                                                             │
│  The stakes are high              [Transparent Image]       │
│  with your project                                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│              VALUE PROPOSITION HOME                         │
│                                                             │
│  ┌────────────────┬────────────────────┐                   │
│  │   80%          │                    │                   │
│  │   ─────────    │  [Ken Burns        │                   │
│  │   delivered    │   Background       │                   │
│  │   before we    │   Image with       │                   │
│  │   build        │   Scale Effect]    │                   │
│  │                │                    │                   │
│  └────────────────┴────────────────────┘                   │
│                                                             │
│  PHASE 1  +  PHASE 2  +  PHASE 3  +  PHASE 4               │
│   50%        30%         20%           ∞                    │
│  Strategy   Design     Construct   Partnership             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                  PORTFOLIO GRID                             │
│                                                             │
│  ┌──────────┬──────┬──────┐                                │
│  │          │      │      │                                │
│  │ Project 1│Proj 2│Proj 3│                                │
│  │ (Large)  │      │      │                                │
│  │          ├──────┴──────┤                                │
│  │          │   Project 4 │                                │
│  ├──────────┼──────┬──────┤                                │
│  │ Project 5│Proj 6│      │                                │
│  └──────────┴──────┴──────┘                                │
│                                                             │
│            [View All Projects Button]                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                  CONTACT SECTION                            │
│                                                             │
│          Let's Build Something Exceptional                  │
│       Ready to transform your vision into reality?          │
│                                                             │
│                [Get in Touch Button]                        │
│                                                             │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                      FOOTER                                 │
│  ┌──────┬──────────┬──────────┬──────────┐                 │
│  │ Logo │  Links   │ Brisbane │Melbourne │                 │
│  │  +   │  Nav     │ Contact  │ Contact  │                 │
│  │ Text │          │          │          │                 │
│  └──────┴──────────┴──────────┴──────────┘                 │
└─────────────────────────────────────────────────────────────┘
```

---

## STRATEGY PAGE LAYOUT (STACKING SECTIONS)

```
┌─────────────────────────────────────────────────────────────┐
│                        NAVBAR                               │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                   DARK HERO SECTION                         │
│                    (Background: #1a1a1a)                    │
│                                                         +   │
│  THE FOUNDATION                                    [Float] │
│                                                             │
│  We build business cases,                                   │
│  not just buildings.                                        │
│                                                             │
│  Most projects fail not in construction, but in conception. │
│                                                             │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│         PHASE 1: STRATEGY + VISION (Sticky z-10)            │
│         (Background: White)                                 │
│                                                             │
│  ┌──────────────────────┬──────────────────────┐           │
│  │ Bringing Bold Ideas  │                      │           │
│  │ to Life              │   [16:9 Image]       │           │
│  │                      │   Hover: Scale 1.05  │           │
│  │ Phase 1: Strategy    │                      │           │
│  │ + Vision             │                      │           │
│  │                      │                      │           │
│  │ [Description text]   │                      │           │
│  └──────────────────────┴──────────────────────┘           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│      PHASE 2: PROJECT PLANNING (Sticky z-20)                │
│      (Background: Light Gray #f5f5f4)                       │
│                                                             │
│  ┌──────────────────────┬──────────────────────┐           │
│  │ Vision. Strategy.    │                      │           │
│  │ Execution.           │   [16:9 Image]       │           │
│  │                      │                      │           │
│  │ Phase 2: Project     │                      │           │
│  │ Planning             │                      │           │
│  │                      │                      │           │
│  │ [Description text]   │                      │           │
│  └──────────────────────┴──────────────────────┘           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│   PHASE 3: CONSTRUCTION + DELIVERY (Sticky z-30)            │
│   (Background: White)                                       │
│                                                             │
│  ┌──────────────────────┬──────────────────────┐           │
│  │ Beyond the Blueprint │                      │           │
│  │                      │   [16:9 Image]       │           │
│  │ Phase 3:             │                      │           │
│  │ Construction +       │                      │           │
│  │ Delivery             │                      │           │
│  │                      │                      │           │
│  │ [Description text]   │                      │           │
│  │                      │                      │           │
│  │ [Contact Button]     │                      │           │
│  └──────────────────────┴──────────────────────┘           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                      FOOTER                                 │
└─────────────────────────────────────────────────────────────┘
```

---

## PROJECTS PAGE LAYOUT

```
┌─────────────────────────────────────────────────────────────┐
│                        NAVBAR                               │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                    PAGE HEADER                              │
│                                                             │
│                    Our Projects                             │
│            Environments that captivate & inspire            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                  FULL PROJECT GRID                          │
│                  (All 10 Projects)                          │
│                                                             │
│  ┌──────┬──────┬──────┐                                    │
│  │Proj 1│Proj 2│Proj 3│                                    │
│  ├──────┼──────┼──────┤                                    │
│  │Proj 4│Proj 5│Proj 6│                                    │
│  ├──────┼──────┼──────┤                                    │
│  │Proj 7│Proj 8│Proj 9│                                    │
│  ├──────┼──────┼──────┤                                    │
│  │Proj10│      │      │                                    │
│  └──────┴──────┴──────┘                                    │
│                                                             │
│  Each card:                                                 │
│  - 16:9 aspect ratio                                        │
│  - Hover: Orange overlay (90%)                              │
│  - Title + Category appear                                  │
│  - Click: Opens modal                                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                      FOOTER                                 │
└─────────────────────────────────────────────────────────────┘
```

---

## PROJECT MODAL LAYOUT

```
┌─────────────────────────────────────────────────────────────┐
│                     DARK BACKDROP                           │
│  (rgba(0,0,0,0.95) + blur)                                  │
│                                                             │
│  ┌───────────────────────────────────────────────────┐ [X] │
│  │          GLASSMORPHIC MODAL PANEL                 │     │
│  │  (rgba(255,255,255,0.4) + blur(10px))             │     │
│  │                                                    │     │
│  │  ┌──────────────────────────────────────────────┐ │     │
│  │  │                                              │ │     │
│  │  │         HERO IMAGE SECTION                   │ │     │
│  │  │      (Ken Burns Effect: Scale 1→1.1)         │ │     │
│  │  │                                              │ │     │
│  │  │  Project Title                               │ │     │
│  │  │  📍 Location    📅 Year                      │ │     │
│  │  │                                              │ │     │
│  │  └──────────────────────────────────────────────┘ │     │
│  │                                                    │     │
│  │  ┌──────────────────────────────────────────────┐ │     │
│  │  │ THUMBNAIL STRIP                              │ │     │
│  │  │ [Img][Img][Img][Img][Img] → [Start Project] │ │     │
│  │  └──────────────────────────────────────────────┘ │     │
│  │                                                    │     │
│  └────────────────────────────────────────────────────┘     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## CONTACT PAGE LAYOUT

```
┌─────────────────────────────────────────────────────────────┐
│                        NAVBAR                               │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                    PAGE HEADER                              │
│                                                             │
│                   Get in Touch                              │
│              Let's build something exceptional              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                  CONTACT FORM SECTION                       │
│                                                             │
│  ┌───────────────────────────────────────────────┐         │
│  │ Name: [________________]                      │         │
│  │ Email: [________________]                     │         │
│  │ Phone: [________________]                     │         │
│  │ Message: [_____________________________]      │         │
│  │          [_____________________________]      │         │
│  │          [_____________________________]      │         │
│  │                                               │         │
│  │         [Submit Button - Orange BG]           │         │
│  └───────────────────────────────────────────────┘         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                   MAPS SECTION                              │
│      (World map background visible behind)                  │
│                                                             │
│  ┌─────────────────────┬─────────────────────┐             │
│  │  BRISBANE OFFICE    │ MELBOURNE OFFICE    │             │
│  │                     │                     │             │
│  │ [Google Map]        │ [Google Map]        │             │
│  │ (Grayscale filter)  │ (Grayscale filter)  │             │
│  │                     │                     │             │
│  │ Address overlay     │ Address overlay     │             │
│  │                     │                     │             │
│  └─────────────────────┴─────────────────────┘             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                      FOOTER                                 │
└─────────────────────────────────────────────────────────────┘
```

---

## NAVBAR STATES

### Default State (Top of Page)
```
┌─────────────────────────────────────────────────────────────┐
│  [Logo]  Home  Approach  Projects ▼  About  Contact  [CTA] │
│  White text on transparent background                       │
└─────────────────────────────────────────────────────────────┘
```

### Scrolled State (Glassmorphic Pill)
```
          ┌──────────────────────────────────┐
          │ [Logo] Nav [Nav] [Nav] [CTA]    │
          │ Dark text on glass background    │
          │ Blur + transparency effect       │
          └──────────────────────────────────┘
```

### Mobile State (Hamburger Menu Open)
```
┌─────────────────────────────────────────┐
│ FULL SCREEN OVERLAY (Dark)              │
│                                      +  │
│ [Logo]                            [X]   │
│                                         │
│ ─────                                   │
│ 01 Home                                 │
│ 02 Approach                             │
│ 03 Projects                             │
│ 04 About                                │
│ 05 Contact                              │
│                                         │
│                                         │
│ Get Connected                           │
│ contact@rubiconconstruct.com.au         │
│ 07 3267 2400                            │
│                                         │
└─────────────────────────────────────────┘
```

---

## FOOTER STRUCTURE

```
┌─────────────────────────────────────────────────────────────┐
│  Background: Charcoal Black (#1a1a1a)                       │
│  Text: White / White 60% opacity                            │
│                                                             │
│  ┌──────────┬───────────┬────────────┬────────────┐        │
│  │ [LOGO]   │  LINKS    │  BRISBANE  │ MELBOURNE  │        │
│  │          │           │            │            │        │
│  │exceptiona│ Home      │ Brisbane + │ Melbourne +│        │
│  │          │ Approach  │ [Address]  │ [Address]  │        │
│  │Creating  │ Projects  │ [Phone] +  │ [Phone] +  │        │
│  │environme │ About     │ [Email]    │ [Email]    │        │
│  │nts that  │ Contact   │            │            │        │
│  │captivate │           │            │            │        │
│  │& inspire │           │            │            │        │
│  │          │           │            │            │        │
│  │strategy, │           │            │            │        │
│  │design and│           │            │            │        │
│  │construct │           │            │            │        │
│  │          │           │            │            │        │
│  └──────────┴───────────┴────────────┴────────────┘        │
│                                                             │
│  All + symbols are orange (#F28626)                         │
│  City names, phone numbers: Orange hover                    │
│  Navigation links: Orange hover                             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## RESPONSIVE BREAKPOINTS

### Desktop (> 1024px)
```
┌────────────────────────────────────────┐
│  Full multi-column layouts             │
│  Large typography                      │
│  96px section padding                  │
│  Hover effects active                  │
└────────────────────────────────────────┘
```

### Tablet (640px - 1024px)
```
┌─────────────────────────┐
│ 2-column grids          │
│ Medium typography       │
│ 64px section padding    │
│ Touch-friendly targets  │
└─────────────────────────┘
```

### Mobile (< 640px)
```
┌──────────────┐
│ Single column│
│ Stacked      │
│ Smaller text │
│ 48px padding │
│ Full-width   │
│ Hamburger nav│
└──────────────┘
```

---

## COLOR USAGE MAP

```
Orange (#F28626)
├── All CTA buttons (background)
├── All hover states (background or text)
├── Navigation active states
├── Plus symbols (+)
├── Icon accents
├── Links on hover
└── Project overlay on hover

Black (#1a1a1a)
├── Body text
├── Headings
├── Dark backgrounds
├── Footer background
└── Modal backdrop

White (#FFFFFF)
├── Light backgrounds
├── Text on dark backgrounds
├── Button text on orange
└── Logo (on dark backgrounds)
```

---

**END OF VISUAL REFERENCE GUIDE**

Use these diagrams alongside the detailed specifications in other documents.
