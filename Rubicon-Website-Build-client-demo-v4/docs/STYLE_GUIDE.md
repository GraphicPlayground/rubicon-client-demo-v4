# The Rubicon Standard: Brand Bible & Design System

**Version:** 5.2 (Final Refinement)
**Status:** Definitive Source of Truth
**Aesthetic:** Cinematic Structuralism

---

## 1. Brand Essence

We do not just build; we orchestrate environments. The aesthetic is "Black Tie Construction."
*   **The Vibe:** "Cinematic Structuralism". 5-star hotel lobbies at night. Granite, obsidian, warm accent lighting, and silence.
*   **The Physics:** Everything has weight. Animations are slow (`duration-700`+). Nothing bounces.

---

## 2. Navigation & Layout Rules

### The Navbar (Light Glass)
*   **State A (Top):** Transparent. White Text.
*   **State B (Scrolled):** **Light Glass** (`rgba(255, 255, 255, 0.25)`).
    *   **Blur:** `blur(16px)`
    *   **Saturation:** `saturate(180%)`
    *   *Effect:* A frosted, premium lens effect that blurs the content behind it while keeping the header distinct.
*   **Active State:** The active page link glows **Rubicon Orange**.

### The Hero Section
*   **Alignment:** **Strict Left Alignment**. The Headline, Body Copy, Strategy Line, and Buttons all align to the same left axis.
*   **Strategy Line:** "Strategy + Design + Construct" is framed by **Orange Hairlines** on both the left and right.
*   **Buttons:**
    *   **Primary:** White Background -> Orange Hover.
    *   **Secondary:** Blurred Glass Background (`backdrop-blur-md`) -> White Hover.
    *   **Interaction:** No 3D transform/lift. Pure color transition.

### The Design Page (Sticky Stack)
*   **Pattern:** Uses `position: sticky` and `top: 0`.
*   **Effect:** As the user scrolls, Phase 1 stays fixed, Phase 2 slides over it, then Phase 3 slides over Phase 2. This mimics a deck of cards or architectural blueprints layering.

---

## 3. Color Palette

| Color Name | Hex Code | Usage Rule |
| :--- | :--- | :--- |
| **Rubicon Dark** | `#1a1a1a` | **Primary Canvas (80%).** Backgrounds, Body Text. |
| **Rubicon Orange**| `#F28626` | **The Spark (5%).** Active Nav Links, CTAs, Hairlines, The Plus (+). |
| **Concrete** | `#f5f5f4` | **Texture.** Secondary backgrounds (Process, Stakes). |
| **Pure White** | `#FFFFFF` | **Light.** Text on Dark, Project Cards. |
| **Light Glass** | `rgba(255,255,255,0.25)`| **Navbar.** Scrolled state background. |

---

## 4. Typography Hierarchy

We utilize a strict **Serif (Emotion)** vs. **Sans (Utility)** system.

| Element | Font Family | Weight | Tracking | Transform |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Headline** | Georgia Pro | Light | `-0.03em` | Sentence Case |
| **Page Title** | Georgia Pro | Light | `-0.02em` | Sentence Case |
| **UI LABEL** | Helvetica Now | **Black (900)** | `0.2em` | **UPPERCASE** |
| **Body Copy** | Helvetica Now | Light/Regular | `0` | Sentence Case |
| **Nav Links** | Helvetica Now | Medium | `0.15em` | **UPPERCASE** |

---

## 5. Imagery Rules

*   **Dark Heroes:** Sub-pages (Strategy, Design, Construct) MUST use a dark/dimmed hero image to allow the White Navigation text to pop.
*   **Treatment:** Low key, high contrast.
*   **Bleed:** Images should bleed to the edge of the container or screen.

---

## 6. Components

*   **Buttons:** Rectangular, `rounded-sm`.
*   **Modals:** Full-screen overlays with `backdrop-blur-xl`.
*   **Forms:** Minimalist underline inputs.

---
*This document supersedes all previous style guides.*