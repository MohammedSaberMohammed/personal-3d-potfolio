# Quickstart: 3D Wireframe Gallery Portfolio

**Branch**: `003-wireframe-gallery` | **Date**: 2026-04-02

---

## Prerequisites

- Node.js ≥18.17
- pnpm ≥8.x
- A browser with WebGL 2 support (Chrome, Firefox, Safari 15+, Edge)

---

## Local Setup

```bash
git checkout 003-wireframe-gallery
pnpm install
pnpm dev
# Open http://localhost:3000
```

---

## Verification Scenarios

Work through these in order after each implementation phase.

### Scenario 1: Entrance Sequence

1. Open `http://localhost:3000` in a fresh browser tab (no cache)
2. **Expect**: Screen is completely black for ~300ms
3. **Expect**: Grid lines animate outward from the centre vanishing point over ~1.5s
4. **Expect**: 6 wireframe shapes glitch-fade in, one by one
5. **Expect**: HUD elements (mini-map, project counter, top-left name) draw their borders and become visible
6. **Expect**: Total entrance ≤4 seconds
7. Enable `prefers-reduced-motion` in OS/browser settings, reload → all content visible immediately with no animation

### Scenario 2: Gallery Scroll Navigation

1. After entrance, use mouse wheel to scroll forward
2. **Expect**: Camera advances along Z-axis with heavy inertial damping (feels like a film dolly)
3. **Expect**: Floating dust particles elongate into streaks at high scroll velocity
4. Stop scrolling
5. **Expect**: Camera snaps to nearest Specimen Box within 1 second
6. **Expect**: Mini-map dot moves to reflect position
7. Try swipe on a touch device → identical behaviour
8. Try click-drag → identical behaviour
9. Scroll to first/last project and continue → camera clamps, does not go further

### Scenario 3: Project Card Interaction

1. Position camera so one Specimen Box is centred
2. **Expect**: Wireframe sculpture breathes slowly (0.5 Hz oscillation)
3. Move cursor toward the box
4. **Expect**: Container glow intensifies, cursor ring expands
5. **Expect**: Wireframe lines bend slightly toward cursor
6. Hover fully over box
7. **Expect**: Short description slides out from behind vertical divider line
8. **Expect**: Project title, ID (e.g. "001"), year, and role all visible
9. **Expect**: Card scales up ~1.05× and pushes forward on Z

### Scenario 4: The Dive

1. Click a Specimen Box
2. **Expect**: All other cards and HUD fade out within 0.5s
3. **Expect**: Selected shape moves to screen centre
4. **Expect**: Camera accelerates forward; wireframe lines pass viewer on all sides
5. **Expect**: Container shatters (8 corner fragments drift outward, brief blur)
6. **Expect**: Camera settles into slow orbital rotation around the expanded sculpture
7. **Expect**: Total dive ≤3 seconds
8. **Expect**: "Back" button always visible in the corner

### Scenario 5: Project Detail View

1. After dive, observe the detail view
2. **Expect**: Project title, description, role, technologies, and achievements all visible as floating text
3. **Expect**: Each text block faces the camera (billboards) with slight lag
4. **Expect**: Thin leader lines connect text to sculpture geometry
5. **Expect**: Text assembles via stroke-draw over ~500ms when section first appears
6. Scroll/swipe within detail view
7. **Expect**: Environment rotates to reveal next content section from a new vantage point
8. Hover cursor over a text block
9. **Expect**: Text vibrates; connected sculpture geometry pulses or shifts colour
10. If project has a URL, verify link is visible and opens in new tab

### Scenario 6: Exit to Gallery

1. Click "Back"
2. **Expect**: Text un-draws (strokes retract), leader lines snap back into sculpture vertices
3. **Expect**: Camera leans forward briefly (anticipation), then slingshots backward
4. **Expect**: Viewport widens to fish-eye warp; colour channels separate briefly
5. **Expect**: Camera overshoots gallery landing point then springs back elastically
6. **Expect**: Gallery and HUD re-appear
7. **Expect**: The previously visited card is visibly dimmer than other cards
8. **Expect**: Total exit ≤2 seconds

### Scenario 7: Post-Processing Effects (Desktop, Capable GPU)

1. Look at any bright wireframe edge
2. **Expect**: Soft glow extends beyond the edge
3. Scroll rapidly
4. **Expect**: Motion blur and colour-channel separation (ghost trails)
5. Compare nearest vs farthest Specimen Box
6. **Expect**: Distant boxes are blurred (depth of field)
7. Look at screen corners
8. **Expect**: Dark vignette frames the view
9. Wait idle 5+ seconds
10. **Expect**: A faint horizontal light bar sweeps across the scene

### Scenario 8: 2D Fallback

1. Open browser DevTools → Rendering panel → disable hardware acceleration (or use a device without WebGL)
2. Reload
3. **Expect**: A clean 2D portfolio displays all 6 projects with full data
4. Verify keyboard-only navigation works (Tab, Enter)

### Scenario 9: Deep-Link

1. Navigate directly to `http://localhost:3000/projects/najiz`
2. **Expect**: Site loads, gallery is positioned at the Najiz Specimen Box
3. **Expect**: Dive option is immediately available

---

## Running Tests

```bash
# Type-check
pnpm tsc --noEmit

# Lint
pnpm lint

# Build
pnpm build

# E2E (requires running dev server)
pnpm dev &
pnpm test:e2e
```

---

## Key Environment Variables

None required for local development. All data is static.

```bash
# .env.local (optional overrides)
NEXT_PUBLIC_ENABLE_POSTFX=true     # Force-enable post-processing (for testing)
NEXT_PUBLIC_SKIP_ENTRANCE=false    # Set to 'true' to skip entrance during development
```
