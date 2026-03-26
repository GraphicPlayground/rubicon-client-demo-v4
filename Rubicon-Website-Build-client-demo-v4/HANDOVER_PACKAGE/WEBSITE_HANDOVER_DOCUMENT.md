# Rubicon Design + Construct
## Website Handover Document

**To:** Joe (Digital Junkies)  
**From:** Victor Rijken (Graphic Playground)  
**Date:** December 9, 2025  
**Project:** Rubicon Website Visual Refinement & WordPress Implementation

---

## EXECUTIVE SUMMARY

### Purpose of This Handover

This document provides complete specifications for implementing the **final, approved, brand-aligned** version of the Rubicon Design + Construct website into WordPress/Elementor.

**Key Points:**
- ✅ **This is the final approved design** by MD Steve Harvey and CEO Richard Butler
- ✅ **No deviation from this version is permitted**
- ✅ **The site structure remains identical** to the original scope
- ✅ **Only visual execution has been refined** to match Rubicon's brand standards
- ✅ **This is NOT a redesign** – it is the correct execution of the existing direction

### Why This Refinement Was Necessary

The Miro wireframes provided initial **structural guidance only** and were never intended as visual reference. The Media Manager (Victor) rebuilt the site visually because:

1. **Speed & Accuracy** – Faster than 50+ rounds of granular revisions
2. **Brand Alignment** – Ensures 100% compliance with Rubicon Brand Style Guide
3. **Premium Execution** – Matches competitor quality (Paynter Dixon, ONA, COX)
4. **Stakeholder Approval** – Steve and Richard approve this exact version

### Reference URL

**Live Build:** https://graphicplayground.github.io/Rubicon-Website-Build/

---

## WHAT HAS CHANGED

The following elements have been **refined to match Rubicon brand standards:**

### Typography
- ✅ **Georgia Pro Light** for all hero headlines and main titles
- ✅ **Helvetica Now Display Black** for subtitles and section labels
- ✅ Correct font weights for body copy (400-500)
- ✅ Proper hierarchy with serif (headlines) and sans-serif (body)

### Brand Colors
- ✅ **Rubicon Blue:** `#0F43AD`
- ✅ **Rubicon Orange:** `#F28626`
- ✅ **Black:** `#1a1a1a`
- ✅ **White:** `#FFFFFF`
- ✅ Correct application of orange for CTAs, accents, and hover states

### Spacing & Layout
- ✅ Consistent exclusion zones around logo
- ✅ Proper whitespace and breathing room
- ✅ Editorial-style layouts matching Rubicon print collateral
- ✅ Responsive padding for all screen sizes

### Photography Treatment
- ✅ Full-bleed hero images
- ✅ Proper aspect ratios (16:9 for featured images)
- ✅ Subtle overlays for text legibility
- ✅ Ken Burns effect on home page value proposition

### Component Quality
- ✅ Premium glassmorphism on navigation
- ✅ Smooth animations and transitions
- ✅ Consistent card hover effects
- ✅ Professional modal interactions

---

## BRAND SPECIFICATIONS

### Logo Usage

**Primary Logo:** Rubicon Design + Construct  
**File Format:** SVG (vector) or PNG with transparent background  

**Rules:**
- Minimum clear space: Equal to height of "R" in Rubicon
- Never stretch, distort, or rotate
- Always maintain original proportions
- Use white logo on dark backgrounds
- Use dark logo on light backgrounds

### Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| **Rubicon Blue** | `#0F43AD` | Reserved, use sparingly |
| **Rubicon Orange** | `#F28626` | CTAs, links, accents, hover states |
| **Charcoal Black** | `#1a1a1a` | Body text, dark backgrounds |
| **White** | `#FFFFFF` | Light backgrounds, text on dark |

**Orange Applications:**
- All CTA buttons
- Hover states on navigation
- Link hover colors
- Plus symbols (+)
- Active states
- Icon accents

### Typography System

**Headline Font:** Georgia Pro Light  
**Subtitle Font:** Helvetica Now Display Black  
**Body Font:** Helvetica Now (Regular 400, Medium 500)  

**Hierarchy:**
```
H1: Georgia Pro Light, 48-72px, line-height 1.1
H2: Georgia Pro Light, 36-48px, line-height 1.2
H3: Helvetica Now Display Black, 14-18px, uppercase, tracking 0.2em
Body: Helvetica Now Regular, 16-18px, line-height 1.6
Small: Helvetica Now Medium, 10-12px, uppercase, tracking 0.15em
```

### Spacing System

**Base Unit:** 8px  
**Common Spacing:**
- XS: 8px
- SM: 16px
- MD: 24px
- LG: 32px
- XL: 48px
- 2XL: 64px
- 3XL: 96px

**Section Padding:**
- Desktop: 96px top/bottom
- Tablet: 64px top/bottom
- Mobile: 48px top/bottom

---

## DEVELOPER IMPLEMENTATION GUIDE

### What You Need to Do

**JOE:** This is a **pure conversion task**. The structure is identical to the original scope. You're updating styles, spacing, and components only.

### Implementation Steps

#### STEP 1: Apply Global Styles (2-3 hours)

**Task:** Update site-wide typography, colors, and spacing tokens

**Actions:**
- Set Georgia Pro Light as primary headline font
- Set Helvetica Now Display Black for subtitles
- Set Helvetica Now Regular/Medium for body
- Define color variables: Orange `#F28626`, Black `#1a1a1a`
- Create spacing scale (8px base unit)
- Set smooth scroll behavior

**Elementor Settings:**
- Theme Style → Typography → Set font families
- Theme Style → Colors → Define color palette
- Settings → Custom CSS for spacing variables

---

#### STEP 2: Update Header + Footer (2-3 hours)

**Header (Navbar):**
- Glassmorphic background on scroll
- Text size: 10-11px, uppercase, tracking 0.15em
- Orange background + white text on hover
- "Get in Touch" CTA: Orange bg, white text
- Dropdown for Projects menu
- Sticky positioning, transforms into pill shape on scroll

**Footer:**
- Logo + "exceptional" tagline below
- Contact info with orange hover on phone numbers
- City names with orange hover
- Orange plus symbols (+)
- Navigation links with orange hover

**Existing Assets:**
- All logos already in WordPress Media Library
- Reuse existing URLs

---

#### STEP 3: Implement Pages Using Component Library (8-10 hours)

Each page uses predefined components. Reference live build for exact layout.

**HOME PAGE:**
1. Hero Section (full-bleed slideshow)
2. Partners Marquee (scrolling logos)
3. Stakes Section ("The stakes are high")
4. Value Prop Home (Ken Burns background effect)
5. Portfolio Grid (6 featured projects, 2 rows)
6. Contact Section

**STRATEGY PAGE:**
- Dark hero with floating orange +
- 3 stacking sections (sticky scroll effect)
- Phase 1: Strategy + Vision
- Phase 2: Project Planning
- Phase 3: Construction + Delivery
- CTA button: "Contact" (orange style)

**DESIGN PAGE:**
- Service description layout
- Image + text two-column sections
- LayoutShell consistent padding

**CONSTRUCT PAGE:**
- Process breakdown
- Visual elements matching brand
- LayoutShell consistent padding

**PROJECTS PAGE:**
- Full grid of all projects
- Hover effects: orange overlay
- Modal trigger on click

**ABOUT PAGE:**
- Company story
- Team values
- LayoutShell consistent padding

**CONTACT PAGE:**
- Contact form
- Two Google Maps (grayscale, side-by-side)
- World map background visible

---

#### STEP 4: Replace Image Placeholders (1-2 hours)

**All image URLs are already in WordPress.**

**Source:** `/data/mockData.ts` contains all URLs

Example:
```
Hero Images:
- Club Southside: https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Southside-001.webp
- Bribie RSL: https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Bribie-RSL-09-scaled.webp
```

**Action:** Copy URLs from mockData.ts directly into Elementor image fields

---

#### STEP 5: QA Pass (2-3 hours)

**Checklist:**
- [ ] Typography matches brand guide
- [ ] Colors are exact (#F28626 orange, #1a1a1a black)
- [ ] Spacing is consistent
- [ ] Hover states work (orange backgrounds/text)
- [ ] Navigation glassmorphism works
- [ ] Mobile responsive on all pages
- [ ] Images load correctly
- [ ] Modals open/close smoothly
- [ ] Forms are functional
- [ ] Maps display correctly (grayscale)

---

#### STEP 6: Under Construction Page (1 hour)

**Requirements:**
- Use **brightened Gympie RSL exterior image** as background
- Simple overlay with:
  - Rubicon logo
  - "Under Construction" headline (Georgia Pro Light)
  - "Coming Soon" subtext
  - Email contact link
  - Orange accent color

---

#### STEP 7: Final Launch Sequence (1 hour)

1. Final QA review
2. Client approval (Steve + Richard)
3. Set Under Construction live
4. Prepare for full launch
5. Photography shoot scheduled for January

---

## TIMELINE ESTIMATE

| Task | Hours | Notes |
|------|-------|-------|
| Global Styles | 2-3 | Fonts, colors, spacing |
| Header + Footer | 2-3 | Navbar + Footer components |
| Page Implementation | 8-10 | All 7 pages using components |
| Image URLs | 1-2 | Copy from mockData.ts |
| QA Pass | 2-3 | Cross-browser, responsive |
| Under Construction | 1 | Simple landing page |
| Launch Prep | 1 | Final review |
| **TOTAL** | **17-23 hours** | Approx 3-4 business days |

---

## ASSET REFERENCE

### Logo Files
- **Location:** WordPress Media Library
- **Format:** SVG (preferred) or PNG
- **Usage:** Header (responsive color), Footer (white)

### Color Tokens
```css
--rubicon-orange: #F28626;
--rubicon-blue: #0F43AD;
--rubicon-dark: #1a1a1a;
--rubicon-white: #FFFFFF;
--rubicon-glass: rgba(255, 255, 255, 0.4);
```

### Typography
- **Georgia Pro** (Light, Regular)
- **Helvetica Now** (Regular, Medium, Display Black)

### Image URLs
All URLs documented in `mockData.ts` – reuse existing WordPress URLs

---

## COMPONENT SPECIFICATIONS

See separate document: `COMPONENT_SPECIFICATIONS.md`

---

## FINAL CHECKLIST FOR JOE

Before handing back the build:

- [ ] All fonts match brand guide
- [ ] All colors are exact (no approximations)
- [ ] Orange hover states work everywhere
- [ ] Glassmorphic navbar transforms on scroll
- [ ] All images load from correct URLs
- [ ] Mobile responsive (test iPhone, iPad, Desktop)
- [ ] Project modals open/close correctly
- [ ] Contact form is functional
- [ ] Maps display (grayscale, two columns)
- [ ] Footer content matches spec
- [ ] Under Construction page ready
- [ ] SEO meta tags in place
- [ ] Page load speed optimized

---

**Questions? Contact:**  
Victor Rijken  
victor@graphicplayground.com.au  
Graphic Playground
