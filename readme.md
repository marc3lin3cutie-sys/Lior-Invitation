# 📖 Lior's Adventure Invitation — Project Specifications & Blueprint

This repository contains the interactive, magical digital invitation for **Lior's Adventure**. The goal is to deliver a highly polished, responsive, and performance-optimized digital storybook that acts as an immersive journey for guests.

---

## 🎯 Overall Goal
*   **The Experience:** The final application must feel like an interactive, magical children's storybook rather than a simple slideshow or presentation.
*   **Narrative Flow:** Guests should feel like they are actively helping Lior complete his adventure before reaching the celebration.
*   **Polish:** Every interaction, transition, and animation must feel magical, elegant, responsive, and beautifully polished.

---

## 🎨 Visual Preservation (Strict Rule)
> ⚠️ **Do NOT redesign anything.** Preserve the existing vintage, whimsical aesthetic with absolute precision.

*   **Preserve intact:** Every illustration, texture, background image, font pairing, title element, paragraph block, text alignment, decorative ornament, parchment paper effect, color palette, page proportion, spacing setting, margin value, and dropped shadow.
*   **Typography:** Do not substitute fonts. If an exact font cannot be identified, select the closest visually identical web-safe or Google Font equivalent.
*   **Art Assets:** All artwork must remain exactly as provided in the `/assets/` directory.

---

## 📖 Book Behavior & Physics
*   **The Page Turn:** Replace the standard flip transition with a realistic **hardcover book page curl** simulation (using HTML5 Canvas or CSS 3D transforms).
*   **Physical Realism:** The curl must simulate paper thickness, natural paper bending, realistic lighting/shadows casting on adjacent pages, page depth, and a physically accurate easing curve.
*   **Opening/Closing:** The book must open with a realistic hardcover-unfolding animation when loaded.

---

## 🕹️ Navigation & Interaction Conflicts

### Desktop Mechanics
*   **Page Turns:** Only triggered by clicking the designated navigation buttons (Left/Right Arrows) or using the **Left/Right Keyboard Arrow keys**.
*   **Disabled:** Mouse wheel scroll must **not** trigger page flips.

### Mobile Mechanics
*   **Page Turns:** Pages must **only** turn via a deliberate left or right swipe gesture.
*   **Disabled:** Disable all tap-to-flip, corner peeling hot-zones, and accidental page-turning triggers.

### Interaction Guardrails
*   **Conflict Prevention:** While a user is actively interacting with page content (dragging Lior, rubbing the scratch card, clicking a popup/button), **page turning must be completely disabled**.
*   **Event Bubbling:** Pointer events must never bubble up to the global book container while interacting with these page elements.

---

## ✨ Page-Specific Guidelines & Animations

### 1. The Cover Page
*   **Atmosphere:** Add very subtle, drifting floating dust/light particles.
*   **Life:** Give the cover elements a slight breathing animation and a warm, ambient lighting overlay.

### 2. "And Then There Was LIGHT" Page
*   **The Magic:** When this page is active, the word **"LIGHT"** should emit a warm golden glow.
*   **Impact:** The page must brighten briefly, sending a stream of golden particles floating upward, before settling back to normal.
*   **Text Reveal:** Text on story pages should not pop in abruptly; implement a gentle fade, write-in, or soft mask reveal.

### 3. Lior Character (On the Treasure Map)
*   **Asset:** Loads from `assets/lior.png` (Custom transparent character).
*   **Idle Loop:** Features subtle breathing, occasional blinking, a gentle bounce, a slight body sway, and micro-movements on his backpack.
*   **Look-Around:** He should occasionally look left and right every few seconds.
*   **Easter Egg:** Clicking/tapping Lior 7 times without dragging him triggers a wave animation and a vintage speech bubble stating: *"Come with me!"*

### 4. Treasure Map Interactivity (Page 7)
*   **Dragging:** Dragging Lior scales his image up slightly ($1.05\times$ to $1.1\times$), adjusts his shadow projection, and adds a gentle tilt.
*   **Release State:** If dropped outside a valid destination, Lior automatically walks back to his home point.
*   **Path Walking:** When dropped near a destination (Church or Venue), Lior **must not teleport**. Instead, he must dynamically walk along the pre-drawn, curved map paths (using SVG Path coordinates), moving his limbs, bouncing his backpack, and kicking up tiny dust particles.
*   **Map Environment:** The map page must feel alive with subtle CSS animations: drifting clouds, shimmering water reflections, floating leaves, an occasionally flying bird, and a slowly rotating compass.

### 5. Church Destination
*   **Action:** When Lior lands on the Church node, he faces the church, plays a sparkle effect, and an **antique parchment scroll unrolls** (no generic modern popups allowed!).
*   **Parchment Content:** 
    *   Church sketch illustration.
    *   Editable text fields: *Name, Date, Time, and Address*.
    *   Action Buttons: *Open in Google Maps* (link must be editable via `app.js` config) and *Close*.

### 6. Venue Destination (Page 8)
*   **Action:** Upon reaching the venue node, Lior stops, sparkles trigger, and a parchment scroll opens.
*   **Scratch Card Mechanism:**
    *   Displays the cartoon venue illustration overlaid with a gold metallic scratch coating.
    *   Reveals the real-life venue photo beneath as the user scratches.
    *   **Auto-Complete:** Once **70%** of the scratch layer is cleared, the remaining coating dissolves automatically with a sparkle animation, revealing the full photo.
    *   Includes a *View Venue* map link button.

### 7. RSVP Page (Page 9)
*   **Banners:** Both vintage ribbon banners (*Count Me In* and *Sadly, I Cannot Attend*) are clean, textless, and 100% clickable via invisible responsive hotspots.
*   **Acceptance:** Clicking *Count Me In* opens an editable Google Form RSVP link.
*   **Decline:** Clicking *Sadly, I Cannot Attend* triggers the book to slowly close halfway, displays a warm *"Thank you for letting us know!"* message, and then gently re-opens to the current page.

---

## 🎵 Audio Environment
An elegant persistent control toggle manages:
*   Ambient loopable background adventure music.
*   Physical page-flip sound effects.
*   Treasure discover and magic sparkle chimes.
*   A heavy, leather book-closing sound.
*   **Storage:** Stores the user's volume preference locally using `localStorage`.

---

## 📱 Performance & Optimization
*   **Mobile-First:** Fully responsive and touch-optimized layout across iPhone, Android, iPads, and High-DPI Desktops.
*   **Smooth Rendering:** Animations must maintain **60 FPS** on modern devices using `requestAnimationFrame` and CSS Hardware Acceleration (`will-change`).
*   **Assets:** Large image assets must be lazy-loaded. Nearby page elements are preloaded dynamically.