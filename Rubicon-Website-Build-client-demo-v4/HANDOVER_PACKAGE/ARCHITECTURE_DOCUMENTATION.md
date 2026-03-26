# Rubicon Design + Construct - Website Architecture Documentation

**Project Name:** Rubicon Design + Construct  
**Version:** 0.0.0  
**Last Updated:** December 9, 2025  
**Built By:** Graphic Playground

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Architecture Overview](#architecture-overview)
5. [Page Layouts & Navigation](#page-layouts--navigation)
6. [Components Reference](#components-reference)
7. [Data Layer](#data-layer)
8. [Styling System](#styling-system)
9. [Build & Deployment](#build--deployment)
10. [Development Workflow](#development-workflow)

---

## 1. Project Overview

The Rubicon Design + Construct website is a premium single-page application (SPA) built to showcase the company's expertise in **Strategy**, **Design**, and **Construct** services. The site features:

- **Client-side routing** without page reloads
- **Modal-based project galleries** for portfolio items
- **Dynamic view switching** between different service pages
- **Premium animations** including Ken Burns effects, fade-ins, and glassmorphism
- **Responsive design** optimized for mobile, tablet, and desktop (up to 27-inch displays)

---

## 2. Technology Stack

### Core Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.2.0 | UI library for component-based architecture |
| **TypeScript** | 5.8.2 | Type-safe JavaScript for enhanced developer experience |
| **Vite** | 6.2.0 | Build tool and development server |
| **Lucide React** | 0.555.0 | Icon library for UI elements |
| **Tailwind CSS** | CDN (latest) | Utility-first CSS framework |
| **@google/genai** | 1.30.0 | Google Generative AI integration |

### Fonts
- **Inter** - Sans-serif font for body text and UI elements
- **Noto Serif** - Serif font for headings and emphasis

### Build Tools
- **@vitejs/plugin-react** - Official Vite plugin for React
- **@types/node** - TypeScript definitions for Node.js

---

## 3. Project Structure

```
Rubicon-Website-Build/
│
├── components/               # React components (21 files)
│   ├── About.tsx            # About page
│   ├── Construct.tsx        # Construct service page
│   ├── Contact.tsx          # Contact section (home)
│   ├── ContactPage.tsx      # Dedicated contact page
│   ├── Design.tsx           # Design service page
│   ├── Footer.tsx           # Site footer
│   ├── Hero.tsx             # Homepage hero section
│   ├── LayoutShell.tsx      # Consistent padding/width wrapper
│   ├── Logo.tsx             # Brand logo component
│   ├── Navbar.tsx           # Main navigation bar
│   ├── Partners.tsx         # Partner logos section
│   ├── Portfolio.tsx        # Featured projects (home)
│   ├── Process.tsx          # Process explanation (archived)
│   ├── ProjectModal.tsx     # Project detail modal
│   ├── Projects.tsx         # All projects page
│   ├── Stakes.tsx           # "The stakes are high" section
│   ├── Strategy.tsx         # Strategy service page with stacking sections
│   ├── Team.tsx             # Team members section
│   ├── Testimonials.tsx     # Client testimonials (archived)
│   ├── ValueProp.tsx        # Value proposition (service pages)
│   └── ValuePropHome.tsx    # Value proposition (home with Ken Burns)
│
├── data/
│   └── mockData.ts          # Project data, testimonials, team members
│
├── hooks/
│   └── useScrollAnimation.ts # Custom scroll animation hook
│
├── dist/                    # Production build output
├── docs/                    # Documentation assets (9 files)
├── node_modules/            # Dependencies
│
├── App.tsx                  # Main application component & routing logic
├── index.tsx                # React root renderer
├── index.html               # HTML entry point with Tailwind config
├── types.ts                 # TypeScript type definitions
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Project dependencies
└── README.md                # Project readme

```

---

## 4. Architecture Overview

### Single-Page Application (SPA) Architecture

The Rubicon website uses a **client-side routing** pattern without external routing libraries. All navigation is handled via React state management.

#### Core Architecture Components:

1. **App.tsx** - Central orchestrator
   - Manages view state (`currentView`)
   - Handles browser history API
   - Contains routing logic
   - Renders appropriate page components

2. **View Switching**
   ```typescript
   type ViewName = 'home' | 'strategy' | 'design' | 'construct' | 'projects' | 'about' | 'contact'
   ```

3. **State Management**
   - `currentView`: Controls which page is displayed
   - `selectedProject`: Controls project modal visibility
   - Browser history integration for back/forward navigation

#### Key Architectural Patterns:

- **Component Composition** - Modular, reusable components
- **Prop Drilling** - Navigation handlers passed down through props
- **Conditional Rendering** - Different views rendered based on state
- **Layout Shells** - Consistent spacing via `LayoutShell` wrapper
- **Modal Pattern** - Overlay modals for project details

---

## 5. Page Layouts & Navigation

### Site Map

```
Home (/)
├── Hero Section
├── Partners Marquee
├── Stakes ("The stakes are high")
├── Value Proposition (with Ken Burns effect)
├── Portfolio (6 featured projects)
└── Contact Section

Strategy (/strategy)
└── Stacking slide sections with CTA

Design (/design)
└── Service overview with visual elements

Construct (/construct)
└── Construction capabilities showcase

Projects (/projects)
└── Complete project portfolio grid

About (/about)
└── Company information and values

Contact (/contact)
└── Contact form with embedded maps
```

### Page Components Breakdown

| Page | Route | Component | Key Features |
|------|-------|-----------|--------------|
| **Home** | `/` | Multiple | Hero, Partners, Stakes, ValuePropHome, Portfolio (6 items), Contact |
| **Strategy** | `/strategy` | `Strategy.tsx` | Stacking sections with sticky positioning, CTA button |
| **Design** | `/design` | `Design.tsx` | Service description with visual hierarchy |
| **Construct** | `/construct` | `Construct.tsx` | Construction process and capabilities |
| **Projects** | `/projects` | `Projects.tsx` | Full project grid with modal interactions |
| **About** | `/about` | `About.tsx` | Company story and team values |
| **Contact** | `/contact` | `ContactPage.tsx` | Contact form with Google Maps (2 locations, grayscale) |

### Global Components

| Component | Usage | Location |
|-----------|-------|----------|
| **Navbar** | Site-wide navigation | Top of every page |
| **Footer** | Site-wide footer | Bottom of every page |
| **ProjectModal** | Project details overlay | Triggered by project clicks |

---

## 6. Components Reference

### Layout Components

#### **LayoutShell.tsx**
- **Purpose:** Provides consistent horizontal padding and max-width across all sections
- **Usage:** Wraps section content to match Hero margins
- **Props:** `children: ReactNode`

#### **Navbar.tsx**
- **Purpose:** Main navigation with glassmorphic styling
- **Features:**
  - Dropdown menus for services
  - Sticky positioning
  - Hover effects (orange background with white text)
  - "Get in Touch" CTA button
  - Responsive hamburger menu (mobile)
- **Props:** `onNavigate`, `onOpenProject`, `currentView`

#### **Footer.tsx**
- **Purpose:** Site-wide footer with contact info and navigation
- **Features:**
  - Logo with tagline "exceptional"
  - Contact information (phone numbers with orange hover)
  - City locations (orange hover)
  - Orange plus symbols (+)
  - Navigation links (orange hover)
- **Props:** `onNavigate`

### Home Page Components

#### **Hero.tsx**
- **Purpose:** Homepage hero section with headline and CTA
- **Features:**
  - Large headline: "Strategy + Design + Construct"
  - Background imagery
  - Animated text reveals
  - Navigation integration
- **Props:** `onNavigate`

#### **Partners.tsx**
- **Purpose:** Scrolling marquee of partner logos
- **Features:**
  - Infinite scroll animation
  - Duplicate logo set for seamless loop
- **Props:** None

#### **Stakes.tsx**
- **Purpose:** Attention-grabbing section emphasizing project importance
- **Features:**
  - Dynamic headline sizing
  - "The stakes are high" - single line
  - "with your project" - matched sizing
  - Transparent background image
- **Props:** None

#### **ValuePropHome.tsx**
- **Purpose:** Home-specific value proposition with visual impact
- **Features:**
  - Ken Burns effect on background (scales to 80%, stops)
  - Two-column layout
  - IntersectionObserver triggers animation on scroll
  - Custom copy for homepage
- **Props:** `onNavigate`

#### **Portfolio.tsx**
- **Purpose:** Featured projects showcase (6 projects, 2 rows)
- **Features:**
  - Grid layout (3 columns on medium+)
  - Project cards with hover effects (orange overlay)
  - "View All Projects" button → links to `/projects`
  - Modal trigger on click
- **Props:** `onProjectClick`, `onNavigate`

#### **Contact.tsx**
- **Purpose:** Contact section on homepage
- **Features:**
  - Quick contact information
  - CTA to full contact page
- **Props:** None

### Service Page Components

#### **Strategy.tsx**
- **Purpose:** Strategy service page with stacking slide effect
- **Features:**
  - Multiple sections with `position: sticky`
  - Layered z-index stacking
  - "Contact" button styled to match Navbar's "Get in Touch"
  - Links to `#contact`
- **Props:** `onNavigate`

#### **Design.tsx**
- **Purpose:** Design service overview
- **Features:**
  - Service descriptions
  - Visual hierarchy
  - LayoutShell integration
- **Props:** None

#### **Construct.tsx**
- **Purpose:** Construction capabilities showcase
- **Features:**
  - Process breakdown
  - Visual elements
  - LayoutShell integration
- **Props:** None

### Secondary Page Components

#### **Projects.tsx**
- **Purpose:** Full portfolio grid displaying all projects
- **Features:**
  - Grid layout
  - Hover effects matching Portfolio.tsx
  - Modal integration
  - LayoutShell integration
- **Props:** `onProjectClick`

#### **About.tsx**
- **Purpose:** Company information and values
- **Features:**
  - Company story
  - Team values
  - LayoutShell integration
- **Props:** None

#### **ContactPage.tsx**
- **Purpose:** Dedicated contact page with forms and maps
- **Features:**
  - Contact form
  - Two Google Maps (grayscale, side-by-side)
  - Addresses from Footer.tsx
  - World map background visible
  - LayoutShell integration
- **Props:** None

### Utility Components

#### **ProjectModal.tsx**
- **Purpose:** Display detailed project information in overlay
- **Features:**
  - Backdrop animation (`fadeIn`)
  - Panel animation (`slideUpFade`)
  - Gallery images
  - Project metadata (location, year, description, challenge, solution)
  - Close button
- **Props:** `project: Project | null`, `isOpen: boolean`, `onClose: () => void`

#### **Logo.tsx**
- **Purpose:** Reusable brand logo
- **Features:**
  - Consistent sizing
  - SVG-based
- **Props:** Optional sizing props

#### **ValueProp.tsx**
- **Purpose:** Value proposition for service pages
- **Features:**
  - Statistics: 50%, 30%, 20%, ∞
  - Phase labels: Phase 1, Phase 2, Phase 3, Phase 4
  - Orange hairline separators
  - Plus symbols (orange, evenly spaced)
  - "delivered before we build" styling
- **Props:** None

### Archived Components (Not Currently in Use)

#### **Team.tsx**
- **Purpose:** Team member portraits and bios
- **Features:**
  - Team member cards (fully visible without scrolling)
  - Enhanced font size for descriptive text
  - Name, role, description display
- **Status:** Available but not rendered in current app

#### **Testimonials.tsx**
- **Purpose:** Client testimonials
- **Status:** Available but not rendered in current app

#### **Process.tsx**
- **Purpose:** Process explanation
- **Status:** Available but not rendered in current app

---

## 7. Data Layer

### **data/mockData.ts**

Central data file containing all dynamic content:

#### Project Data Structure
```typescript
interface Project {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  size?: string;           // Grid layout size
  location?: string;       // Project location
  year?: string;          // Project year
  description?: string;   // Project overview
  challenge?: string;     // Challenge statement
  solution?: string;      // Solution description
  gallery?: string[];     // Additional images
}
```

#### Testimonial Data Structure
```typescript
interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  location?: string;
}
```

#### Team Member Data Structure
```typescript
interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  quote: string;
  imageUrl: string;
}
```

#### Hero Slide Data Structure
```typescript
interface HeroSlide {
  id: number;
  name: string;
  url: string;
  alt: string;
}
```

---

## 8. Styling System

### Color Palette

| Name | Hex Code | Usage |
|------|----------|-------|
| **Rubicon Orange** | `#F28626` | Primary brand color, CTAs, hover states, accents |
| **Rich Black** | `#1a1a1a` | Text, backgrounds |
| **Stone 100** | `#f5f5f4` | Light backgrounds, subtle sections |
| **Glass** | `rgba(255, 255, 255, 0.85)` | Glassmorphic navbar |

### Typography

- **Headings:** Noto Serif (mimics Georgia Pro)
- **Body Text:** Inter (mimics Helvetica Now)
- **Font Weights:** 300, 400, 500, 600, 700

### Custom Animations

Defined in `index.html` Tailwind configuration:

| Animation | Duration | Effect |
|-----------|----------|--------|
| `fade-in-up` | 0.75s | Element fades in and slides up |
| `fade-in-delayed` | 0.75s (0.2s delay) | Delayed fade-in-up |
| `float` | 8s (infinite) | Gentle floating motion |
| `slide-down` | 0.5s | Slides element down from top |
| `scale-reveal` | 1.8s | Subtle scale from 110% to 100% |
| `modal-backdrop` | 0.5s | Modal backdrop fade-in |
| `modal-panel` | 0.6s | Modal panel slide-up with fade |
| `marquee` | 40s (infinite) | Continuous horizontal scroll |
| `pulse-glow` | 2s (infinite) | Pulsing glow effect |

### Responsive Breakpoints

Following Tailwind CSS defaults:

- **sm:** 640px
- **md:** 768px
- **lg:** 1024px
- **xl:** 1280px
- **2xl:** 1536px

### Design Principles

1. **Glassmorphism** - Navbar uses blur and transparency
2. **Premium Aesthetics** - Rich colors, smooth gradients, micro-animations
3. **Consistent Spacing** - LayoutShell ensures uniform margins
4. **Hover Interactions** - Orange highlights on interactive elements
5. **Smooth Scrolling** - Defined in `index.html` CSS
6. **Custom Scrollbar** - Styled with orange hover state

---

## 9. Build & Deployment

### Development Server

```bash
npm run dev
```

- Starts Vite dev server on `http://0.0.0.0:3000`
- Hot module replacement (HMR) enabled
- TypeScript type checking

### Production Build

```bash
npm run build
```

- Creates optimized bundle in `/dist`
- Minifies JavaScript and CSS
- Tree-shaking for smaller bundle size
- Base path: `/Rubicon-Website-Build/`

### Preview Production Build

```bash
npm run preview
```

- Serves production build locally for testing

### Deployment Configuration

- **Base Path:** `/Rubicon-Website-Build/` (configured in `vite.config.ts`)
- **Output:** `/dist` directory
- **Environment Variables:** Loaded from `.env.local` (GEMINI_API_KEY)

---

## 10. Development Workflow

### File Organization Best Practices

1. **Components** - All `.tsx` components in `/components`
2. **Data** - Centralized in `/data/mockData.ts`
3. **Types** - Shared types in `/types.ts`
4. **Hooks** - Custom hooks in `/hooks`

### Adding a New Page

1. Create new component in `/components/[PageName].tsx`
2. Add routing case in `App.tsx` → `renderContent()`
3. Update `ViewName` type in `types.ts`
4. Add navigation link in `Navbar.tsx`
5. Update `Footer.tsx` navigation if needed
6. Wrap content with `<LayoutShell>` for consistency

### Adding a New Project

1. Open `/data/mockData.ts`
2. Add new project object to `projectsData` array
3. Include all required fields: `id`, `title`, `category`, `imageUrl`
4. Add optional fields for modal: `location`, `year`, `description`, `challenge`, `solution`, `gallery`

### Modifying Styles

1. **Global Styles** - Edit `index.html` (Tailwind config or `<style>` tag)
2. **Component Styles** - Use Tailwind utility classes in component JSX
3. **Custom Animations** - Add to `index.html` → `tailwind.config` → `animation` and `keyframes`

### Testing Navigation

1. Click through all navbar links
2. Test browser back/forward buttons
3. Verify URL updates correctly
4. Check scroll-to-top on page changes

---

## Summary

This **Rubicon Design + Construct** website is a production-ready, premium single-page application built with modern web technologies. The architecture prioritizes:

- **Performance** - Vite build tool, optimized React components
- **Maintainability** - TypeScript, modular components, centralized data
- **User Experience** - Smooth animations, responsive design, intuitive navigation
- **Scalability** - Easy to add new pages, projects, and features

### Key Strengths

✅ **Type-safe** with TypeScript  
✅ **Component-based** architecture for reusability  
✅ **Centralized data** for easy content updates  
✅ **Consistent styling** via LayoutShell and Tailwind  
✅ **Premium animations** and visual effects  
✅ **SEO-friendly** HTML structure  
✅ **Responsive** across all device sizes  

---

**For questions or support, contact:**  
Graphic Playground  
victor@graphicplayground.com.au

**Last Updated:** December 9, 2025
