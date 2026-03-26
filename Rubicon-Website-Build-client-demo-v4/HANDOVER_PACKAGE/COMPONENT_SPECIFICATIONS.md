# Rubicon Website - Component Library Specifications

**Reference Build:** https://graphicplayground.github.io/Rubicon-Website-Build/

---

## NAVIGATION COMPONENTS

### Navbar (Header)

**Behavior:**
- Starts transparent at page top
- Transforms on scroll (20px threshold):
  - Becomes glassmorphic pill shape
  - Width reduces to 90% max-width
  - Background: `rgba(255, 255, 255, 0.4)` with `blur(10px)`
  - Border: `1px solid rgba(255, 255, 255, 0.2)`

**Typography:**
- Font: Helvetica Now Medium
- Size: 10-11px
- Style: UPPERCASE
- Letter-spacing: 0.15em

**Colors:**
- Default (scrolled): Dark text on glass background
- Default (top): White text on transparent
- Hover: Orange background (#F28626) + white text
- Active: Orange text

**Structure:**
```
[Logo] [Home] [Approach] [Projects ▼] [About] [Contact] [Get in Touch CTA]
```

**Projects Dropdown:**
- Glass background matching navbar
- All project names listed
- "View All Projects" button at bottom
- Hover: Orange background + white text
- Same text size as main nav

**CTA Button "Get in Touch":**
- Background: Orange (#F28626)
- Text: White, uppercase, bold
- Hover: Black background + white text
- Border: 1px solid (matches background color)
- Padding: 12px 24px
- Border-radius: 2px

**Mobile:**
- Hamburger menu icon
- Full-screen dark overlay on open
- Large serif text for menu items
- Orange accent color

---

### Footer

**Layout:** 4-column grid on desktop, stacked on mobile

**Column 1: Brand**
- Rubicon logo (white)
- "exceptional" text below logo (Georgia Pro Light, 18px)
- Tagline: "Creating environments that captivate & inspire"
- Second line: "strategy, design and construct"

**Column 2: Navigation**
- Links: Home, Approach, Projects, About, Contact
- Hover: Orange color
- Text: 11px, uppercase, tracking 0.15em

**Column 3: Contact - Brisbane**
- City name: "Brisbane" (hover: orange)
- Address
- Phone (hover: orange)
- Email

**Column 4: Contact - Melbourne**
- City name: "Melbourne" (hover: orange)
- Address  
- Phone (hover: orange)
- Email

**Plus Symbols:**
- All "+" symbols are orange (#F28626)
- Used as separators

**Background:** Charcoal black (#1a1a1a)  
**Text Color:** White / White 60% opacity

---

## PAGE SECTIONS

### Hero Section (Home Page)

**Image Slideshow:**
- Full-bleed background images
- Auto-rotate every 6 seconds
- Crossfade transition (1s duration)
- Images:
  1. Club Southside
  2. Bribie RSL
  3. Gympie RSL
  4. Longbeach RSL

**Content Overlay:**
- Gradient: `linear-gradient(to top, rgba(0,0,0,0.7), transparent)`
- Headline: "Strategy + Design + Construct"
  - Font: Georgia Pro Light
  - Size: 72px desktop, 48px mobile
  - Color: White
  - Line-height: 1.1
- Subheadline: Brand tagline
  - Font: Helvetica Now Regular
  - Size: 18px
  - Color: White 80%

**CTA Buttons:**
- Primary: Orange background, white text
- Secondary: White border, white text
- Hover: Scale 1.05, smooth transition

**Spacing:**
- Padding: 96px top/bottom (desktop)
- Min height: 85vh

---

### Partners Marquee

**Behavior:**
- Infinite horizontal scroll
- Duplicate logo set for seamless loop
- Animation: Linear, 40s duration
- No gaps or jumps

**Logo Treatment:**
- Grayscale by default
- Full color on hover
- Uniform height: 60px
- Auto width maintaining aspect ratio

**Background:** White  
**Spacing:** 48px top/bottom padding

---

### Stakes Section

**Headline:**
- "The stakes are high" (single line)
- Font: Georgia Pro Light
- Size: 96px+ (dynamically sized)
- Color: Black

**Second Line:**
- "with your project"
- Font: Georgia Pro Light  
- Size: Matches first headline
- Color: Black 60% opacity

**Image:**
- Transparent background
- Positioned right side
- Size: Auto-scale maintaining proportions

**Background:** White  
**Spacing:** 96px top/bottom

---

### Value Proposition (Home Page)

**Split Layout:** 60/40 split (text/image)

**Left Column - Statistics:**
- Large "80%" headline (Georgia Pro, 120px+)
- Orange horizontal rule separator
- "delivered" text (Helvetica Now Display Black, 48px)
- "before we build" (Helvetica Now Regular, 48px, 60% opacity)
- Body copy (Helvetica Now Regular, 18px)

**Right Column - Background Image:**
- Ken Burns Effect: Scale from 100% to 110% over 8s, then stop
- Trigger: IntersectionObserver (20% threshold)
- Overlay: 10% black tint

**Infographic Row:**
- 4 items: Phase 1 (50%) + Phase 2 (30%) + Phase 3 (20%) + Phase 4 (∞)
- Orange "+" symbols between items
- Phase labels: Orange, 12px, uppercase, bold
- Percentages: Large serif numbers
- Labels: Helvetica Now Display Black, uppercase
- Descriptions: Regular weight, 16px

**Background:** White  
**Spacing:** 96px top/bottom

---

### Portfolio Grid (Home Page)

**Grid Layout:**
- 3 columns on desktop
- 2 rows (6 projects total)
- Masonry/varied heights

**Project Cards:**
- Image: 16:9 aspect ratio
- Overlay on hover: Orange (#F28626) at 90% opacity
- Title appears on hover: White, Georgia Pro Light, 32px
- Category: White 80%, Helvetica Now, 14px, uppercase
- Transition: 500ms ease

**"View All Projects" Button:**
- Center aligned below grid
- Orange background, white text
- Links to /projects page
- Hover: Black background

**Background:** White  
**Spacing:** 96px top/bottom

---

### Strategy Page - Stacking Sections

**Hero Section:**
- Dark background (#1a1a1a)
- Floating orange "+" (animated)
- Headline: "We build business cases, not just buildings"
  - Font: Georgia Pro Light, 60px, white
  - Italic accent: 60% opacity
- Subheadline: White 75%, 18px

**Phase Sections:**
- Sticky positioning (`position: sticky`)
- Stack on scroll with z-index layering
- Alternating backgrounds: White, Light gray (#f5f5f4), White

**Phase Layout (Each):**
- Two columns (50/50)
- Left: Text content
  - Label: 10px uppercase, tracking 0.3em, 70% opacity
  - Headline: Georgia Pro Light, 48px
  - Orange "+" in headline
  - Body: 18px, leading-relaxed
- Right: Image
  - 16:9 aspect ratio
  - Hover: Scale 1.05 (1s duration)
  - Subtle overlay: 10% black

**Phase 3 CTA:**
- "Contact" button (matches navbar "Get in Touch" style)
- Links to contact page

---

### Contact Page

**Form Section:**
- Standard contact form
- Fields: Name, Email, Phone, Message
- Submit button: Orange, white text
- Validation: Required fields

**Maps Section:**
- Two columns (50/50)
- Each column: Embedded Google Map
- Filter: Grayscale
- Locations:
  - Brisbane office
  - Melbourne office
- Background: World map image (subtle, behind maps)

**Spacing:** 96px top/bottom

---

## MODAL COMPONENTS

### Project Modal

**Structure:**
- Full-screen overlay
- Backdrop: Dark (#1a1a1a) 95% opacity + blur
- Panel: Glassmorphic card
  - Background: `rgba(255, 255, 255, 0.4)`
  - Blur: 10px
  - Border: 1px white 20% opacity

**Hero Image:**
- Full-width top section
- Ken Burns effect: Scale 100% to 110% over 8s
- Auto-rotate through gallery every 6s
- Gradient overlay bottom: Black 90% to transparent

**Project Info (Overlay on image):**
- Title: Georgia Pro Light, 36px, white
- Location icon + text: Orange
- Year icon + text: Orange

**Thumbnail Strip (Bottom):**
- Horizontal scroll
- Thumbnails: 80px × 60px
- Active thumbnail: Orange border, subtle glow
- Inactive: White border 10% opacity
- Hover: White border 30% opacity

**Close Button:**
- Top right corner
- White X icon
- Hover: Orange color
- Size: 32px

**"Start Your Project" CTA:**
- Bottom right
- Orange text
- Arrow icon
- Links to contact page

---

## ANIMATION SPECIFICATIONS

### Fade In Up
```css
@keyframes fadeInUp {
  0% { opacity: 0; transform: translateY(30px); }
  100% { opacity: 1; transform: translateY(0); }
}
```
Duration: 750ms  
Easing: cubic-bezier(0.25, 0.46, 0.45, 0.94)

### Ken Burns Effect
```css
@keyframes kenBurns {
  0% { transform: scale(1); }
  100% { transform: scale(1.1); }
}
```
Duration: 8000ms  
Easing: linear

### Glassmorphism Transition
Property: background, backdrop-filter, width, border-radius  
Duration: 800ms  
Easing: cubic-bezier(0.4, 0, 0.2, 1)

### Hover Scale
Transform: scale(1.05)  
Duration: 1000ms  
Easing: ease-out

---

## RESPONSIVE BREAKPOINTS

```css
/* Mobile */
@media (max-width: 640px) { }

/* Tablet */
@media (min-width: 641px) and (max-width: 1024px) { }

/* Desktop */
@media (min-width: 1025px) { }

/* Large Desktop */
@media (min-width: 1920px) { }
```

**Mobile Adjustments:**
- Stack all columns vertically
- Reduce font sizes by 30-40%
- Increase padding/spacing
- Hide certain decorative elements
- Full-width images

---

## INTERACTION STATES

### Links
- Default: Inherit color
- Hover: Orange (#F28626)
- Transition: 300ms ease

### Buttons
- Default: Orange background, white text
- Hover: Black background, white text, scale 1.02
- Active: Slightly darker
- Transition: 500ms ease

### Cards
- Default: No overlay
- Hover: Orange overlay 90%, content visible, scale 1.05
- Transition: 500ms ease

### Images
- Default: No transform
- Hover: Scale 1.05
- Transition: 1000ms ease-out

---

## LOADING STATES

### Images
- Placeholder: Light gray background
- Fade in on load (500ms)

### Page Transitions
- Scroll to top on navigation
- Smooth scroll behavior enabled

---

**End of Component Specifications**
