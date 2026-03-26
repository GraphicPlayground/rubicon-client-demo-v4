# Rubicon Website - Page-by-Page Implementation Guide

**Reference:** https://graphicplayground.github.io/Rubicon-Website-Build/

---

## HOME PAGE

### Component Order

1. **Hero Section** (Full-screen slideshow)
2. **Partners Marquee** (Scrolling logos)
3. **Stakes Section** ("The stakes are high")
4. **Value Proposition Home** (Ken Burns background)
5. **Portfolio Grid** (6 featured projects)
6. **Contact Section** (Quick contact CTA)
7. **Footer** (Site-wide)

---

### 1. Hero Section

**Image Slideshow:**
- **Images (4 total):**
  1. `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Southside-001.webp`
  2. `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Bribie-RSL-09-scaled.webp`
  3. `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Gympie-RSL-01-1-scaled.webp`
  4. `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Longbeach-02-scaled.webp`

**Auto-Rotate:** 6 seconds per image  
**Transition:** Crossfade, 1s duration  
**Sizing:** Full viewport height, object-fit: cover

**Content Overlay:**
- **Gradient:** `linear-gradient(to top, rgba(0,0,0,0.6), transparent)`
- **Position:** Bottom-left
- **Padding:** 96px (desktop), 48px (mobile)

**Headline:**
```
Strategy + Design + Construct
```
- Font: Georgia Pro Light
- Size: 72px (desktop), 48px (tablet), 36px (mobile)
- Color: White
- Line-height: 1.1
- Letter-spacing: -0.02em

**Subheadline:**
```
Creating environments that captivate & inspire
```
- Font: Helvetica Now Regular
- Size: 18px (desktop), 16px (mobile)
- Color: White 80% opacity
- Line-height: 1.6

**Mobile Responsiveness:**
- Stack content
- Reduce font sizes by 40%
- Increase spacing for touch targets
- Full-width buttons

---

### 2. Partners Marquee

**Partner Logos (7 total):**
1. Club Southside: `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Club-Southside.png`
2. Club Sunbury: `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/club-sunbury.png`
3. Darebin RSL: `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Darebin-RSL.png`
4. Diggers Services: `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Diggers-Services.png`
5. Fuller Sports: `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/FULLER-SPORTS-scaled.png`
6. Geelong RSL: `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Geelong-RSL.png`
7. Gympie RSL: `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Gympie-RSL.png`

**Animation:**
- Infinite horizontal scroll
- Duration: 40s linear
- Duplicate set for seamless loop

**Logo Treatment:**
- Grayscale by default
- Full color on hover
- Height: 60px uniform
- Width: Auto (maintain aspect ratio)
- Spacing: 80px between logos

**Background:** White  
**Padding:** 48px top/bottom

---

### 3. Stakes Section

**Headline Layout:**
```
The stakes are high
with your project
```

**First Line ("The stakes are high"):**
- Font: Georgia Pro Light
- Size: Dynamically sized (96px+ on large screens)
- Color: Black (#1a1a1a)
- Single line (no wrap)
- Letter-spacing: -0.02em

**Second Line ("with your project"):**
- Font: Georgia Pro Light
- Size: Matches first line
- Color: Black 60% opacity
- Letter-spacing: -0.02em

**Image:**
- URL: `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/TheStakeAreHigh.webp`
- Position: Right side of text
- Transparent background (preserve transparency)
- Scale: Auto, maintain aspect ratio

**Background:** White  
**Spacing:** 96px top/bottom (desktop), 64px (tablet), 48px (mobile)

---

### 4. Value Proposition Home

**Layout:** Two-column (60/40 split)

**Left Column - Content:**

**Large Stat:**
```
80%
```
- Font: Georgia Pro Bold
- Size: 128px (desktop)
- Color: Black
- Line-height: 0.8

**Horizontal Rule:**
- Color: Orange (#F28626)
- Width: 100%
- Thickness: 2px
- Margin: 32px top/bottom

**Headline:**
```
delivered
before we build
```
- "delivered" – Helvetica Now Display Black, 48px
- "before we build" – Helvetica Now Regular, 48px, 60% opacity

**Body Copy:**
```
We define the vision, analyze market potential, and develop a comprehensive 
roadmap to maximize ROI and ensure project success from the outset.
```
- Font: Helvetica Now Regular
- Size: 18px
- Color: Black 70% opacity
- Line-height: 1.6
- Max-width: 500px

**Right Column - Background Image:**
- Background image (environmental shot)
- Ken Burns Effect:
  - Start: scale(1)
  - End: scale(1.1)
  - Duration: 8s
  - Trigger: IntersectionObserver (20% threshold)
  - Plays once
- Overlay: Black 10% opacity

**Infographic Row (Below):**

**4 Phases with + symbols between:**

```
PHASE 1     +     PHASE 2     +     PHASE 3     +     PHASE 4
  50%              30%              20%               ∞
Strategy         Design         Construct       Partnership
[description]  [description]  [description]   [description]
```

**Phase Label:**
- Font: Helvetica Now Bold
- Size: 12px
- Color: Orange (#F28626)
- Style: UPPERCASE
- Letter-spacing: 0.2em

**Percentage:**
- Font: Georgia Pro Light
- Size: 72px
- Color: Black
- Phase 4: Infinity symbol (Lucide React icon)

**Label:**
- Font: Helvetica Now Display Black
- Size: 20px
- Style: UPPERCASE
- Letter-spacing: 0.2em

**Description:**
- Font: Helvetica Now Regular
- Size: 16px
- Color: Black 70%
- Max-width: 250px

**Plus Symbols:**
- Image: `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/RUBICON_PLUS.png`
- Size: 32px × 32px
- Centered vertically
- Spacing: 16px left/right

**Background:** White  
**Spacing:** 128px top/bottom

---

### 5. Portfolio Grid

**Grid Layout:**
- 3 columns (desktop)
- 2 columns (tablet)
- 1 column (mobile)
- Gap: 24px

**Featured Projects (6 total, first 2 rows):**

**Project 1: Club Southside** (Large - 2 col span, 2 row span)
- Image: `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Southside-001.webp`
- Title: "Club Southside"
- Category: "Hospitality"

**Project 2: Longbeach RSL** (Regular - 1 col, 1 row)
- Image: `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Longbeach-02-scaled.webp`
- Title: "Longbeach RSL"
- Category: "RSL & Community"

**Project 3: Gympie RSL** (Regular - 1 col, 1 row)
- Image: `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Gympie-RSL-01-1-scaled.webp`
- Title: "Gympie RSL"
- Category: "RSL & Community"

**Project 4: Bribie RSL** (Wide - 2 col span, 1 row)
- Image: `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Bribie-RSL-09-scaled.webp`
- Title: "Bribie RSL"
- Category: "RSL & Community"

**Project 5: Club Mulwala** (Regular - 1 col, 1 row)
- Image: `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Club-Malwala-01-scaled.webp`
- Title: "Club Mulwala"
- Category: "Hospitality"

**Project 6: Brothers Leagues Club** (Regular - 1 col, 1 row)
- Image: `https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon_Brothers_Leagues_Club_Cairns-01.webp`
- Title: "Brothers Leagues Club Cairns"
- Category: "Hospitality"

**Card Styling:**
- Aspect ratio: 16:9
- Border-radius: 2px
- Overflow: hidden

**Hover Effect:**
- Orange overlay: #F28626 at 90% opacity
- Title + category fade in (white text)
- Scale: 1.05
- Transition: 500ms ease
- Cursor: pointer

**"View All Projects" Button:**
- Center aligned below grid
- Background: Orange (#F28626)
- Text: White, uppercase, bold
- Padding: 16px 32px
- Border-radius: 2px
- Hover: Black background
- Links to: `/projects` page

**Background:** White  
**Spacing:** 96px top/bottom

---

### 6. Contact Section (Home)

**Layout:** Centered content

**Headline:**
```
Let's Build Something Exceptional
```
- Font: Georgia Pro Light
- Size: 48px
- Color: Black
- Centered

**Body:**
```
Ready to transform your vision into reality?
```
- Font: Helvetica Now Regular
- Size: 18px
- Color: Black 70%
- Centered

**CTA Button:**
```
Get in Touch
```
- Background: Orange (#F28626)
- Text: White, uppercase, bold
- Padding: 16px 48px
- Border-radius: 2px
- Hover: Black background
- Links to: `/contact` page

**Background:** Light gray (#f5f5f4)  
**Spacing:** 96px top/bottom

---

## STRATEGY PAGE

### Component Order

1. **Dark Hero Section**
2. **Phase 1: Strategy + Vision** (Sticky section)
3. **Phase 2: Project Planning** (Sticky section)
4. **Phase 3: Construction + Delivery** (Sticky section with CTA)

---

### 1. Dark Hero Section

**Background:** Charcoal black (#1a1a1a)  
**Gradient Overlay:** `linear-gradient(to bottom-right, #1a1a1a, rgba(0,0,0,0.6))`

**Floating Plus Symbol:**
- Character: "+"
- Font: Georgia Pro Light
- Size: 256px
- Color: Orange with 10% opacity
- Position: Top right (10% from top, 8% from right)
- Animation: Float (gentle up/down motion, 8s infinite)

**Content:**

**Label:**
```
THE FOUNDATION
```
- Font: Helvetica Now Black
- Size: 12px
- Color: Orange (#F28626)
- Style: UPPERCASE
- Letter-spacing: 0.2em

**Headline:**
```
We build business cases,
not just buildings.
```
- Font: Georgia Pro Light
- Size: 60px (desktop), 42px (tablet), 32px (mobile)
- Color: White
- "not just buildings" in italic, 60% opacity
- Line-height: 1.1

**Body:**
```
Most projects fail not in construction, but in conception. We ensure your 
vision is backed by data, market reality, and operational feasibility before 
a single wall is moved.
```
- Font: Helvetica Now Regular
- Size: 18px
- Color: White 75%
- Line-height: 1.6
- Max-width: 600px

**Spacing:** 160px top (for navbar clearance), 96px bottom

---

### 2-4. Phase Sections (Stacking Behavior)

**Technical:** `position: sticky` with z-index layering

**Phase 1:** z-index: 10, background: white  
**Phase 2:** z-index: 20, background: light gray (#f5f5f4)  
**Phase 3:** z-index: 30, background: white

**Each Phase Layout:**

**Two-Column Split (50/50):**

**Left Column:**

**Label:**
- Font: Helvetica Now Medium
- Size: 10px
- Color: Black 70%
- Style: UPPERCASE
- Letter-spacing: 0.3em

**Headline:**
- Font: Georgia Pro Light
- Size: 48px
- Color: Black
- Orange "+" symbol inline

**Body:**
- Font: Helvetica Now Regular
- Size: 18px
- Color: Black 70%
- Line-height: 1.6

**Right Column:**

**Image:**
- Aspect ratio: 16:9
- Border-radius: 2px
- Hover: Scale 1.05 (1s ease-out)
- Overlay: Black 10%

**Phase-Specific Content:**

**Phase 1: Strategy + Vision**
- Label: "Bringing Bold Ideas to Life"
- Headline: "Phase 1: Strategy + Vision"
- Image: `https://rubiconconstruct.com.au/wp-content/uploads/2025/12/Bribie_timelapse.webp`

**Phase 2: Project Planning**
- Label: "Vision. Strategy. Execution."
- Headline: "Phase 2: Project Planning"
- Image: `https://rubiconconstruct.com.au/wp-content/uploads/2025/12/Project_planning.webp`

**Phase 3: Construction + Delivery**
- Label: "Beyond the Blueprint"
- Headline: "Phase 3: Construction + Delivery"
- Image: `https://rubiconconstruct.com.au/wp-content/uploads/2025/12/GympieRSL_timelapse_.webp`
- **CTA Button:** "Contact" (orange style, links to contact page)

**Spacing:** 96px top/bottom per phase

---

## DESIGN PAGE

**Structure:** Similar to Construct page

**Components:**
- Hero section with service description
- Two-column layouts (text + image)
- Consistent LayoutShell padding
- Service breakdown sections

**Styling:** Matches Strategy page patterns

---

## CONSTRUCT PAGE

**Structure:** Process breakdown

**Components:**
- Hero section
- Construction process steps
- Visual elements
- LayoutShell padding throughout

**Styling:** Matches Strategy page patterns

---

## PROJECTS PAGE (All Projects)

**Grid Layout:**
- 3 columns (desktop)
- 2 columns (tablet)
- 1 column (mobile)
- Gap: 24px

**All 10 Projects Displayed:**
1. Club Southside
2. Longbeach RSL
3. Gympie RSL
4. Bribie RSL
5. Club Mulwala
6. Brothers Leagues Club Cairns
7. Caloundra RSL
8. Cheltenham Moorabbin RSL
9. Fuller Sports Club
10. SSA Albury

**Card Hover Effect:**
- Matches portfolio grid (orange overlay at 90%)
- Title + category appear in white
- Scale 1.05
- 500ms transition

**Click Behavior:**
- Opens project modal
- Displays full project details
- Gallery images
- Location, year, description

**Spacing:** 96px top/bottom

---

## ABOUT PAGE

**Structure:**
- Company introduction
- Mission statement
- Values section
- Team preview

**Styling:**
- LayoutShell padding
- Editorial layout
- Consistent typography

**Team Section:**
- Two team members: Richard Butler, Steve Harvey
- Portrait images
- Name, role, bio, quote
- Fully visible without scrolling

---

## CONTACT PAGE

**Form Section:**

**Fields:**
- Name (required)
- Email (required)
- Phone
- Message (required, textarea)

**Submit Button:**
- Background: Orange
- Text: White, uppercase
- Hover: Black background

**Maps Section:**

**Two-Column Layout (50/50):**

**Column 1: Brisbane Office**
- Embedded Google Map
- Grayscale filter
- Address overlay

**Column 2: Melbourne Office**
- Embedded Google Map
- Grayscale filter
- Address overlay

**Background:** Subtle world map image behind both maps

**Addresses (from Footer):**
- **Brisbane:** [Address from footer data]
- **Melbourne:** [Address from footer data]

**Spacing:** 96px top/bottom

---

## MOBILE RESPONSIVENESS RULES

**Breakpoints:**
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

**Mobile Adjustments:**
- All columns stack vertically
- Font sizes reduce 30-40%
- Padding reduces to 48px
- Images full-width
- Navigation becomes hamburger menu
- Buttons full-width with larger touch targets

---

**End of Page-by-Page Guide**
