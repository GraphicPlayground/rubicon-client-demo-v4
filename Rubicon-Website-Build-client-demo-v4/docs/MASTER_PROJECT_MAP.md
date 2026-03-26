# Rubicon Design + Construct: Master Context Map

**Version:** 5.3 (Context Transfer Edition)
**Date:** Current Session
**Status:** Phase 4.2 - Final Refinement & Handover
**Aesthetic:** "Cinematic Structuralism"

---

## 1. Project Overview & Identity
Rubicon Design + Construct is a high-fidelity SPA (Single Page Application) for an architectural firm. It replaces a standard brochure site with an editorial, motion-heavy experience.

*   **The Vibe:** "Cinematic Structuralism." Think Christopher Nolan meets Architectural Digest. Heavy physics, strict alignment, luxury negative space.
*   **The Stack:** React 18, Tailwind CSS, Lucide Icons, Google GenAI SDK (for Concept Modals).
*   **Routing:** Custom state-based routing (`currentView` in `App.tsx`) to avoid page reloads and maintain the SPA feel.

---

## 2. Design System Rules (The "Bible")

### A. Color Palette
| Name | Hex | Usage |
| :--- | :--- | :--- |
| **Rubicon Dark** | `#1a1a1a` | **Primary.** Backgrounds, Body Text. |
| **Rubicon Orange**| `#F28626` | **Accent.** Active States, Hairlines, The "+". |
| **Pure White** | `#FFFFFF` | **Text.** Used on Dark backgrounds. |
| **Light Glass** | `rgba(255, 255, 255, 0.25)` | **Navbar Only.** Scrolled state background. |

### B. Typography
*   **Headings:** `Georgia Pro` (Serif). Light weight. Tight tracking (`-0.03em`).
*   **UI Labels:** `Helvetica Now` (Sans). **BLACK** weight. Uppercase. Wide tracking (`0.2em`).
*   **Body:** `Helvetica Now` (Sans). Light/Regular.

### C. Layout Physics
1.  **Navbar (Light Glass):** 
    *   **Pre-Scroll:** Transparent. Aligned with Page Grid.
    *   **Post-Scroll:** Transforms to `rgba(255, 255, 255, 0.25)` with `backdrop-filter: blur(16px)`.
    *   **Hover:** Items turn Orange.
    *   **Active:** Current Page items remain Orange.
2.  **Hero Section:** Strict **Left Alignment**. Text and Buttons share a left axis. Strategy line framed by **Orange Hairlines**.
3.  **Design Page:** **Sticky Stack** layout. 3 Phases layer over each other using `position: sticky`.

---

## 3. Architecture & Routing

### `App.tsx` (The Router)
Manages `currentView` state:
*   `'home'`: Renders Hero, Partners, Stakes, ValueProp, Process, Portfolio, Team, Testimonials, Contact.
*   `'strategy'`: Renders specialized Strategy component.
*   `'design'`: Renders specialized Design component (Sticky Stack).
*   `'construct'`: Renders specialized Construct component (Timeline).
*   `'projects'`: Renders full Projects Grid.

### `Navbar.tsx` (The Controller)
*   **Menu Items:** HOME, APPROACH (-> Strategy), PROJECTS (Dropdown), ABOUT (-> #team), CONTACT (-> #contact).
*   **Dropdown:** Hovering "PROJECTS" reveals a glass menu to access specific projects or the full grid.

### `ProjectModal.tsx` (The Feature)
*   A full-screen modal that opens when a project is clicked.
*   **AI Integration:** If a project has no gallery images, it uses Gemini API (`gemini-2.5-flash-image`) to generate a concept visualization on the fly.

---

## 4. Component Inventory

| File | Purpose | Key Logic |
| :--- | :--- | :--- |
| `components/Navbar.tsx` | Main Navigation | Light Glass Physics, Active State Logic, Dropdown. |
| `components/Hero.tsx` | Landing Page Intro | Ken Burns Slideshow, Left-Align Layout. |
| `components/Strategy.tsx`| Sub-page | Dark Hero, Split Feature, 4-Pillar Grid. |
| `components/Design.tsx` | Sub-page | Dark Hero, **Sticky Stack** 3-Phase Layout. |
| `components/Construct.tsx`| Sub-page | Dark Hero, Critical Path Timeline. |
| `components/Projects.tsx` | Sub-page | Full Portfolio Grid (Masonry feel). |
| `components/ProjectModal.tsx`| Overlay | Details, Gallery, AI Generation. |
| `components/Partners.tsx` | Home Section | Infinite CSS Marquee. |
| `components/ValueProp.tsx` | Home Section | Intersection Observer animated counters. |
| `data/mockData.ts` | Data Layer | Central source of truth for all text/images. |

---

## 5. Next Steps / To-Do

1.  **Deployment:** Finalize build and deploy to Netlify.
2.  **Handover:** Export `mockData.ts` and asset links for the WordPress/Elementor developer (Joe Brown).
3.  **Final Polish:** Ensure all mobile breakpoints are pixel-perfect (specifically the Sticky Stack on Design page).

---
*Use this document to prime the next AI session.*