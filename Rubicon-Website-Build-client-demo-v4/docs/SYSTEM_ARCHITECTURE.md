# System Architecture & Design System

## 1. Tech Stack
- **Framework:** React 18.
- **Styling:** Tailwind CSS (Utility-first).
- **Icons:** Lucide React.
- **AI:** Google GenAI SDK (Dynamic content generation in Modals).

## 2. Component Architecture

### Global Routing
The app uses a `currentView` state in `App.tsx` to manage navigation without page reloads.
- **Home:** Landing Page.
- **Strategy / Design / Construct:** Specialized sub-pages.
- **Projects:** Portfolio Grid.

### Navigation Logic
The Navbar exposes 5 key interactions:
1.  **HOME:** Resets view to 'home', scrolls to top.
2.  **APPROACH:** Sets view to 'strategy'.
3.  **PROJECTS:** Hover dropdown allows direct access to project modals or the full portfolio view.
4.  **ABOUT:** Scrolls to the Team section (`#team`) on the Home view.
5.  **CONTACT:** Scrolls to the Contact section (`#contact`) on the Home view.

### Specialized Layouts
*   **Sticky Stack (Design Page):** Uses `position: sticky; top: 0` to create a layering card effect for the 3 Design Phases.
*   **Critical Path (Construct Page):** A vertical timeline with connected nodes.
*   **Masonry Grid (Portfolio):** CSS Grid with `col-span` and `row-span` classes to create editorial layouts.

## 3. Design System Implementation

### Navigation Physics
*   **Scroll Detection:** `useEffect` hook tracks `window.scrollY`.
*   **Visual Transformation:**
    *   `scrollY < 20`: Transparent Background.
    *   `scrollY > 20`: **Light Glass** (`rgba(255, 255, 255, 0.25)`) + `backdrop-filter: blur(16px)`.
    *   *Note:* Text remains White in all states. Dropdown matches this physics.

### Animation Physics
*   **Standard Transition:** `duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]`.
*   **Hero Fade:** `duration-[1500ms]` for Ken Burns effect.
*   **Hover States:** `duration-300` for color fills.

## 4. Data Layer
*   **Source:** `data/mockData.ts`.
*   **Structure:** Arrays of objects (`projectsData`, `teamMembers`, `partners`).
*   **Asset Management:** Toggle `USE_REAL_IMAGES` to switch between placeholder Unsplash images and real WordPress uploads.