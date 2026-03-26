# Developer Notes: Under Construction State

**For**: Joe @ Digital Junkies (Elementor/WordPress Developer)  
**From**: Victor Rijken @ Graphic Playground  
**Date**: December 9, 2025  
**Project**: Rubicon Design + Construct Website Rebuild

---

## 🎯 Context: Why This Branch Exists

### The Situation

The **main** Rubicon website (visible at `https://graphicplayground.github.io/Rubicon-Website-Build/`) is a fully designed and developed React/TypeScript site that represents the approved final visual direction.

**However**, the full site launch is on hold for two reasons:

1. **New photography is being commissioned** for all projects
2. **Directors (Steve Harvey & Richard Butler) want to review final site** with real images before public launch

In the meantime, we need a **temporary "Under Construction" landing page** to replace the current WordPress/Elementor site while this work is completed.

---

## 📁 What This Branch Contains

**Branch Name**: `feature/under-construction-landing`

This branch contains **two standalone HTML landing pages**:

### Option A: Simple Under Construction
- **Location**: `/landing/simple/`
- **Purpose**: Minimal holding page requested by directors
- **Tech**: Pure HTML + CSS, no frameworks
- **Use Case**: Quick placeholder, 1-2 week timeline

### Option B: Premium Brand-Aligned Landing
- **Location**: `/landing/brand/`
- **Purpose**: Full brand experience following Rubicon Style Guide
- **Tech**: Pure HTML + CSS, subtle animations
- **Use Case**: Extended holding period (4-8+ weeks), brand building

---

## 🚫 What You Should NOT Touch

### The Main Website Code (Root Directory)

Everything in the **root directory** of the repo is the **final React website**:
- `/components/` — React components (Hero, Portfolio, Strategy, etc.)
- `/App.tsx` — Main application
- `/index.html` — Entry point for React site
- `/vite.config.ts` — Build configuration

**⚠️ DO NOT modify, copy, or reference these files for the Under Construction work.**

They represent the **future state** of the website, which will go live once:
1. New photography is complete
2. Directors give final approval
3. You replicate the design in Elementor/WordPress

---

## 🎨 Your Mission: Replicate Landing Pages in Elementor

### What We Need From You

Once **directors select either Option A or Option B**, you will need to:

1. **Study the HTML/CSS structure** in the chosen option
2. **Replicate the layout exactly** in Elementor
3. **Replace placeholder images** with final photography (when provided)
4. **Maintain brand compliance** (colors, typography, spacing)

### Why Standalone HTML Instead of React?

The Under Construction pages are intentionally **separate from the main React site** because:
- They're temporary (a few weeks max)
- They need to work on current WordPress hosting (no React build process)
- They're simpler for you to replicate in Elementor
- They can be deployed independently without affecting the main site

---

## 📐 Design Specifications

### Brand Assets & Guidelines

#### Colors (Rubicon Style Guide)
```css
--rubicon-black: #1a1a1a;
--rubicon-orange: #ff6633;
--rubicon-white: #ffffff;
--rubicon-grey-light: #f5f5f5;
--rubicon-grey-medium: #8a8a8a;
```

#### Typography
- **Headings**: Georgia Pro Light (fallback: Georgia, serif)
- **Body Text**: Roboto Light 300 (fallback: Helvetica Neue)
- **Letter Spacing**: Tight on headlines (-0.02em), loose on labels (0.15em)

#### Spacing System (8px Grid)
```css
--spacing-xs: 8px;
--spacing-sm: 16px;
--spacing-md: 24px;
--spacing-lg: 40px;
--spacing-xl: 60px;
--spacing-xxl: 80px;
```

#### Logo Usage
- **Exclusion zone**: Minimum 40px clear space on all sides
- **Color variants**: Black on light backgrounds, white on dark backgrounds
- **Never**: Stretch, distort, or change colors

### Image Specifications

#### Option A: Simple Version
- **Hero Image**: 1920x1080px minimum, JPG format
- **Suggested**: Gympie Aquatic Centre exterior shot
- **Quality**: Web-optimized (150-300 KB max)

#### Option B: Brand Version
- **Hero Background**: 2560x1440px minimum, JPG format
- **Suggested**: Dramatic architectural shot (interior or exterior)
- **Quality**: Higher quality acceptable (400-600 KB), will be background
- **Treatment**: Dark overlay applied via CSS (don't pre-darken)

---

## 🔧 Elementor Replication Guide

### Option A: Simple Layout

**Elementor Structure:**
1. **Section 1**: Logo
   - Container: Center-aligned
   - Image widget: Logo (max-width 320px)
   
2. **Section 2**: Hero Image
   - Background: None
   - Image widget: Hero photo (full-width)
   
3. **Section 3**: Content
   - Heading widget: "Under Construction" (Georgia, 4rem)
   - Text Editor: Supporting paragraph
   
4. **Section 4**: Contact Grid
   - Columns: 2 columns (stacks on mobile)
   - Heading + Text widgets for each office

### Option B: Premium Layout

**Elementor Structure:**
1. **Background Section** (Full-height):
   - Background Type: Image
   - Image: Hero architecture photo
   - Overlay: Linear gradient (rgba(26,26,26,0.75) to rgba(26,26,26,0.85))
   - Background Attachment: Fixed (for parallax effect)

2. **Foreground Container** (Flex column, centered):
   - Logo section (image + tagline)
   - Divider (orange, 60px wide)
   - Headline: "Be Exceptional"
   - Subheadline: "Coming soon" message
   - Positioning statement
   - Contact grid (2 columns)

3. **Animation Settings**:
   - Entrance: Fade In Up
   - Duration: 1000ms
   - Delay: Stagger by section (0ms, 300ms, 600ms, etc.)

---

## 📋 Step-by-Step Elementor Workflow

### Phase 1: Setup (When Option is Selected)
1. Receive confirmation from Victor/Steve/Richard on which option
2. Receive final hero image(s) from photography team
3. Upload hero images to WordPress media library
4. Create new Elementor page: "Under Construction"

### Phase 2: Build Layout
1. **Study the HTML** in `/landing/simple/` or `/landing/brand/`
2. **Replicate section by section** using Elementor widgets
3. **Match typography** using Elementor's font controls
4. **Apply brand colors** from Rubicon Style Guide
5. **Set responsive breakpoints** (mobile 768px, tablet 1024px)

### Phase 3: Quality Assurance
1. **Desktop test**: Chrome, Firefox, Safari (27-inch display)
2. **Tablet test**: iPad Pro (landscape and portrait)
3. **Mobile test**: iPhone (Safari) and Android (Chrome)
4. **Load time**: Ensure page loads in under 2 seconds
5. **Links**: Verify phone numbers open dialer, emails open mail client

### Phase 4: Handover Checks
1. Send preview link to Victor for design QA
2. Send preview link to Steve/Richard for approval
3. Receive final sign-off
4. Update DNS/redirects as needed
5. Go live

---

## ⚠️ Critical Reminders

### DO:
✅ Use the HTML/CSS files as a **pixel-perfect reference**  
✅ Maintain exact typography hierarchy  
✅ Keep orange (#ff6633) for all brand accents  
✅ Ensure mobile responsiveness  
✅ Test on real devices before handover  
✅ Ask Victor if anything is unclear  

### DON'T:
❌ Change colors, fonts, or spacing arbitrarily  
❌ Add creative flourishes not in the reference design  
❌ Use placeholder images in the final version  
❌ Skip QA on mobile devices  
❌ Touch any code in the root directory of the repo  

---

## 📞 Communication & Handover

### Your Contact:
**Victor Rijken**  
Graphic Playground  
victor@graphicplayground.com.au

### Stakeholders Who May Review:
- **Steve Harvey** (Managing Director) — Final approval
- **Richard Butler** (CEO) — Final approval

### Questions You Might Have:

**Q: When will I receive final images?**  
A: Victor will coordinate with the photography team. Expect 1-2 weeks.

**Q: Can I add extra sections (e.g., testimonials)?**  
A: No. Replicate only what's in the chosen option. This is temporary.

**Q: What if directors want changes after I build it?**  
A: Minor tweaks are expected. Major redesigns should go through Victor first.

**Q: How long should this page stay live?**  
A: 4-8 weeks maximum. It's a placeholder until full site launches.

---

## 🚀 Future State: Full Website

### What Happens After This?

Once the Under Construction page is live, the next phase is:

1. **New photography arrives** (4-6 weeks)
2. **Victor updates the React site** with final images
3. **Directors approve the full React site**
4. **Victor hands you the full design** for Elementor replication
5. **You rebuild the entire site** in WordPress/Elementor
6. **Full site goes live**, replacing Under Construction page

**This landing page work is Phase 1.** The full site replication is Phase 2.

---

## 📚 Additional Resources

### Reference Files in This Branch:
- [`README.md`](./README.md) — Overview of branch structure
- [`OPTIONS.md`](./OPTIONS.md) — Comparison of Option A vs B
- `/landing/simple/index.html` — Option A HTML
- `/landing/brand/index.html` — Option B HTML

### Style Guide References:
- Rubicon Brand Style Guide (provided separately by Victor)
- Live reference site: `https://graphicplayground.github.io/Rubicon-Website-Build/`

---

## ✅ Checklist for Go-Live

Before launching the Under Construction page:

- [ ] Option A or B selected by directors
- [ ] Final hero image(s) received and optimized
- [ ] Elementor page built and matches HTML reference
- [ ] Desktop QA complete (Chrome, Firefox, Safari)
- [ ] Tablet QA complete (iPad)
- [ ] Mobile QA complete (iPhone, Android)
- [ ] Victor design QA sign-off received
- [ ] Steve/Richard stakeholder approval received
- [ ] Phone links tested (open dialer)
- [ ] Email links tested (open mail client)
- [ ] Page load time under 2 seconds
- [ ] DNS/redirect configured (if needed)

---

## 🎬 Final Words

Joe,

This work is straightforward but important. The Under Construction page is the **first impression** visitors will have of the new Rubicon brand direction.

Even though it's temporary, it needs to be **exceptional** (see what I did there? 😉).

If anything is unclear or you need assets/clarification, don't hesitate to reach out.

Looking forward to seeing this live!

— Victor

---

**Document Version**: 1.0  
**Last Updated**: December 9, 2025  
**Branch**: `feature/under-construction-landing`
