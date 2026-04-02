# Feature Specification: 3D Wireframe Gallery Portfolio

**Feature Branch**: `003-wireframe-gallery`
**Created**: 2026-04-02
**Status**: Draft
**Input**: User description: "Immersive 3D personal portfolio inspired by activetheory.net. Treat the site as a game engine. Spatial, cinematic, interactive. Infinite Conveyor Z-axis gallery with wireframe Specimen Box cards, Draft Shader sculptures, The Dive click-in animation, 3D spatial text detail view, and slingshot exit animation."

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Cinematic Site Entrance (Priority: P1)

A visitor arrives at the portfolio URL. The screen opens in total darkness. Over the next few seconds a vast perspective grid materialises from the centre outward, geometric wireframe shapes fade in with a glitch-blur effect, and the navigation interface assembles itself — each UI element visibly drawing its own border. The visitor feels like they have just powered on a spacecraft's display system.

**Why this priority**: First impressions define whether the visitor stays. This entrance establishes the entire artistic premise and immediately communicates a level of craft that no other section can recover if missed.

**Independent Test**: Load the site fresh and observe the entrance sequence — darkness, grid draw-in, shape glitch-reveal, HUD assembly — then verify the gallery is fully navigable afterward.

**Acceptance Scenarios**:

1. **Given** a visitor loads the portfolio URL, **When** the page finishes loading, **Then** the screen is completely dark before any visual element appears.
2. **Given** the entrance begins, **When** the grid draws in, **Then** lines emanate outward from a central vanishing point and fade with distance.
3. **Given** the grid is visible, **When** the shapes reveal, **Then** each wireframe sculpture fades in with a brief visual glitch or blur artefact.
4. **Given** shapes are visible, **When** the HUD assembles, **Then** each navigation UI element draws its own border from corner to corner before becoming interactive.
5. **Given** a visitor has a reduced-motion preference enabled, **When** the site loads, **Then** the entrance is skipped and all content is immediately visible with no animation.

---

### User Story 2 - Gallery Scroll Navigation (Priority: P1)

A visitor browses the portfolio by scrolling (mouse wheel, touch swipe, or click-drag). The camera travels forward along a straight path through a gallery of floating wireframe shapes — each representing a project. Scrolling feels heavy and cinematic, like a film dolly being pushed through a physical space. When the visitor stops scrolling, the camera smoothly snaps to the nearest project. A mini-map in the corner shows their current position along the full gallery.

**Why this priority**: Navigation is the backbone of the experience. Without reliable gallery traversal none of the project content is accessible. This is co-P1 with the entrance.

**Independent Test**: Scroll through the entire gallery from first to last project using all three input methods (wheel, touch, drag) — verify smooth inertial traversal, snap-to-project on stop, mini-map tracking, and camera-tilt-toward behaviour.

**Acceptance Scenarios**:

1. **Given** a visitor is in the gallery, **When** they scroll with the mouse wheel, **Then** the viewpoint moves forward or backward along the gallery path with heavy inertial damping that decelerates gradually.
2. **Given** a visitor is on a touch device, **When** they swipe, **Then** the camera responds identically to mouse wheel scrolling.
3. **Given** a visitor is on a desktop device, **When** they click and drag, **Then** the camera responds identically to scrolling.
4. **Given** a visitor stops providing scroll input, **When** the momentum decays, **Then** the camera snaps to the nearest project position within 1 second.
5. **Given** the visitor is in the gallery, **When** they look at the mini-map, **Then** they see their current position represented as a dot on a simplified top-down view of the full gallery spine.
6. **Given** the camera is in motion past a project, **When** it passes, **Then** the camera briefly tilts to face the project before re-centring on the forward path.
7. **Given** a visitor scrolls at high speed, **When** scroll velocity peaks, **Then** the floating dust particles elongate into motion streaks, reinforcing the sense of speed.
8. **Given** the visitor is at the first or last project, **When** they scroll beyond the boundary, **Then** the camera clamps at the boundary project and does not scroll into an empty void.

---

### User Story 3 - Project Card Interaction (Priority: P2)

A visitor pauses near a project card (Specimen Box). They see a wireframe sculpture — a unique geometric primitive specific to that project — inside a glowing holographic container. Moving their cursor near the shape causes the glow to intensify and the geometry to distort subtly, as if the cursor exerts a gravitational pull. The project title and metadata are readable. A short description slides out from behind a vertical divider on hover.

**Why this priority**: Cards are the primary discovery mechanism. Hover interaction builds anticipation and communicates that each project is unique before the visitor commits to a dive. This builds on gallery navigation (P1).

**Independent Test**: Navigate to any project card and hover/interact — verify idle oscillation, glow response on cursor approach, description reveal, title and metadata readability, and scale-forward hover effect.

**Acceptance Scenarios**:

1. **Given** a visitor views a project card at rest, **When** observing it, **Then** the wireframe sculpture breathes with a slow, low-amplitude oscillation and the container has a dim pulsing stroke brighter at corners than at midpoints.
2. **Given** a visitor moves their cursor near a card, **When** the cursor approaches, **Then** the container glow intensifies, the cursor ring expands, and wireframe lines nearest the cursor bend slightly toward it.
3. **Given** a visitor hovers over a card, **When** hover state activates, **Then** a short project description slides out from behind a 1-pixel vertical divider line.
4. **Given** a visitor views any card, **When** reading it, **Then** the project title is displayed in a large outlined (unfilled) typeface alongside metadata: a sequential project ID, year, and role label in a small monospace typeface.
5. **Given** a visitor hovers over a card, **When** the hover is active, **Then** the card scales up slightly and pushes forward toward the viewer in depth.

---

### User Story 4 - Project Dive (Click-In Animation) (Priority: P2)

A visitor clicks on a project card. The gallery fades away: the HUD disappears, all other cards vanish, and the selected shape moves to the centre of the screen. The camera then rockets forward into the shape — the wireframe lines grow and pass around the viewer as if flying through a cage. The holographic container shatters. The camera decelerates into a slow orbital rotation around the now-large sculpture. The visitor has "dived in" to explore the project.

**Why this priority**: The dive is the signature interaction — the portfolio's defining moment. It converts passive gallery browsing into active project engagement. Without it the site is a standard scroll gallery.

**Independent Test**: Click any project card and verify the complete dive sequence — gallery fade, shape centering, fly-in, container shatter, orbital settle — all within 3 seconds and without visual breakdowns.

**Acceptance Scenarios**:

1. **Given** a visitor clicks a project card, **When** the click registers, **Then** all other cards, the HUD, and labels fade out within half a second.
2. **Given** the gallery has faded, **When** the selected shape centres, **Then** the camera begins accelerating forward toward the shape.
3. **Given** the camera flies into the shape, **When** it reaches the sculpture, **Then** the wireframe lines appear to scale up and pass the viewer on all sides.
4. **Given** the camera reaches the shape's centre, **When** the transition occurs, **Then** the holographic container visually breaks apart with corner fragments detaching and drifting outward, and a brief blur hides the view switch.
5. **Given** the dive completes, **When** the camera settles, **Then** it enters a gentle continuous orbital rotation around the expanded sculpture.
6. **Given** a visitor has dived into any project, **When** they look at the corner of the screen, **Then** a "Back" button is always visible and accessible.

---

### User Story 5 - Project Detail View (Priority: P2)

After diving in, the visitor explores detailed project information that exists as floating text around the expanded wireframe sculpture. The project title, description, role, technologies, and key stats float at different depths, each connected to the sculpture by thin hand-drawn leader lines. Scrolling through the detail view rotates the environment to reveal each content section from a new vantage point. Hovering over text causes nearby sculpture geometry to pulse and shift colour.

**Why this priority**: This is where recruiters and hiring managers read the content that determines whether to reach out. Legibility and navigability are non-negotiable. This builds on the dive (P2).

**Independent Test**: Dive into a project and scroll through all content sections — verify all text is readable, leader lines connect to geometry, text faces the camera correctly, each scroll step reveals a new section, and the live URL (if present) is accessible.

**Acceptance Scenarios**:

1. **Given** a visitor has dived into a project, **When** the detail view loads, **Then** they see the project title, description, role, technologies, and key achievements positioned around the sculpture.
2. **Given** text is positioned in the scene, **When** the camera orbits or the visitor navigates, **Then** each text element always faces the camera with a slight organic lag.
3. **Given** a visitor reads the detail text, **When** viewing it at standard screen distance, **Then** all text is legible — body text at a comfortable minimum reading size for digital screens, headings larger.
4. **Given** text appears in the detail view, **When** it assembles, **Then** the characters visibly draw themselves stroke-by-stroke over approximately half a second.
5. **Given** a visitor hovers over a text block, **When** hovering, **Then** that text vibrates slightly and the connected sculpture geometry pulses or shifts colour.
6. **Given** a visitor scrolls while in the detail view, **When** a scroll step occurs, **Then** the environment rotates to a new orientation revealing the next content section.
7. **Given** a project has a live URL, **When** the visitor views the detail, **Then** the URL is visible and navigates to the live project when activated.

---

### User Story 6 - Exit and Return to Gallery (Priority: P2)

A visitor clicks "Back" to return from a project detail view to the gallery. The text un-draws itself as letterstrokes retract, leader lines snap back into the sculpture's vertices, and the camera slingshots backward. The viewport widens dramatically during the retreat creating a fish-eye warp effect. The camera overshoots the gallery landing point and spring-snaps back. The gallery reappears and the previously visited project is now visibly dimmer than the others.

**Why this priority**: Exit completes the interaction arc. A jarring or disorienting exit breaks the visitor's trust and may cause them to leave before seeing other projects.

**Independent Test**: Exit from any dived project and verify — text retraction, leader-line snap, slingshot motion with fish-eye warp, overshoot spring, and ghost-dimming of the visited card — all within 2 seconds.

**Acceptance Scenarios**:

1. **Given** a visitor clicks Back, **When** the exit initiates, **Then** leader lines retract into their connected vertices and text character-strokes un-draw back to their origin points.
2. **Given** the exit animation begins, **When** the camera retreats, **Then** it briefly leans forward (anticipation hold) before accelerating backward.
3. **Given** the camera is retreating, **When** in motion, **Then** the viewport widens significantly producing a fish-eye warp, and colour channels briefly separate into a chromatic blur effect.
4. **Given** the camera reaches the gallery zone, **When** it lands, **Then** it overshoots the target position slightly and springs back with an elastic settle.
5. **Given** the visitor has returned to the gallery, **When** they view all cards, **Then** the previously visited card appears noticeably dimmer than unvisited cards.

---

### User Story 7 - Post-Processing Visual Polish (Priority: P3)

The entire visual experience is enhanced by a set of cinematic post-processing effects: a soft glow emanates from bright geometry edges; fast scrolling produces colour-channel separation and motion trails; dark vignette corners frame every scene; a periodic horizontal light bar sweeps the view; and distant gallery shapes are blurred while the nearest shape stays in sharp focus.

**Why this priority**: These effects elevate the experience from "impressive 3D site" to "cinematic game engine" quality. They are pure polish — the core experience is fully functional without them and they must degrade gracefully on lower-end hardware.

**Independent Test**: Browse the gallery and scroll at varying speeds on a capable desktop device — verify glow on geometry edges, motion blur on fast scroll, depth-based blur on distant shapes, vignette corners, and periodic light bar sweep.

**Acceptance Scenarios**:

1. **Given** a visitor views any bright geometric edge, **When** looking at it, **Then** a soft glow extends slightly beyond the edge into the surrounding dark void.
2. **Given** a visitor scrolls quickly, **When** scroll velocity is high, **Then** the view blurs and colour channels separate into ghost trails behind moving elements.
3. **Given** a visitor views the gallery, **When** comparing the nearest and farthest shapes, **Then** shapes further away are visibly blurred while the nearest shape remains in sharp focus.
4. **Given** a visitor views any scene, **When** looking at the screen edges, **Then** dark vignette corners frame the view consistently.
5. **Given** the visitor is idle, **When** observing the scene for several seconds, **Then** a faint horizontal light bar sweeps across the scene at regular intervals.
6. **Given** a visitor uses a mouse on desktop, **When** moving the cursor, **Then** a custom ring cursor follows their movement, expanding over interactive elements and transforming into a drag icon over draggable areas.
7. **Given** post-processing causes the frame rate to fall below acceptable levels, **When** the degradation is detected, **Then** visual effects are automatically reduced while core content remains fully visible and navigable.

---

### Edge Cases

- What happens when a visitor scrolls rapidly past all projects without stopping? The camera must clamp at the first and last project without drifting into empty space.
- What happens when a visitor resizes the browser window mid-experience? The scene must refit to the new viewport without requiring a page reload.
- What happens when the visitor's device cannot render 3D graphics? A static 2D fallback must display all project content in a readable, accessible format.
- What happens when a project has no live URL? The detail view must gracefully omit the link without leaving an empty placeholder or broken element.
- What happens when a visitor deep-links directly to a project? The site must load, position the gallery at that project's position, and offer the dive without requiring manual navigation.
- What happens on a low-powered device? Visual effects (particles, post-processing) must reduce gracefully while the core gallery and project content remain accessible and functional.
- What happens if the visitor clicks "Back" while the dive animation is still in progress? The animation must be interruptible and the exit must play from the current state back to the gallery.
- What happens on a very wide viewport (ultrawide) or portrait tablet? Geometry and UI must remain centred and proportional rather than stretching to fill extreme aspect ratios.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The gallery MUST render each portfolio project as a distinct wireframe geometric sculpture inside a holographic container, displayed at equal intervals along a single forward-axis traversal path, alternating left and right of the centreline.
- **FR-002**: The gallery MUST support three equivalent navigation input methods: mouse wheel scroll, touch swipe, and click-drag — all mapping to a single camera progress variable.
- **FR-003**: The camera MUST decelerate with heavy inertial damping after scroll input stops and snap to the nearest project within 1 second of momentum decay.
- **FR-004**: Wireframe sculptures MUST render as edges-only geometry with no solid fills; edges MUST appear brighter at their centres and fade toward their endpoints.
- **FR-005**: Each wireframe sculpture MUST exhibit three distinct interactive states: idle (slow breathing oscillation, low frequency, small amplitude), hover (rapid tight oscillation with intensified glow), and clicked (all oscillation stops instantly, lines become perfectly straight).
- **FR-006**: Project cards MUST display the project title in a large outlined typeface alongside metadata: a sequential project identifier, year, and role label in a small monospace typeface.
- **FR-007**: Hovering over a project card MUST reveal a short project description by sliding it out from behind a vertical divider line.
- **FR-008**: Clicking a project card MUST trigger the full dive sequence: gallery fade-out → shape centering → camera fly-in → container shatter with fragment detachment → orbital camera settle.
- **FR-009**: The project detail view MUST display all project content (title, description, role, technologies, achievements, and optional URL) as text elements positioned around the expanded sculpture, each connected to the sculpture by thin leader lines.
- **FR-010**: Detail view text elements MUST always face the camera (billboard behaviour) with a slight organic lag during camera motion.
- **FR-011**: Detail view text MUST visibly assemble character-by-character (stroke-draw effect) over approximately 500 milliseconds when first appearing.
- **FR-012**: The detail view MUST be navigable by scroll, where each scroll step rotates the environment to a new vantage point revealing the next content section.
- **FR-013**: Clicking "Back" from the detail view MUST trigger the full exit sequence: text retraction → leader-line snap → anticipation hold → slingshot retreat with fish-eye viewport warp and chromatic blur → overshoot spring landing.
- **FR-014**: Previously visited project cards MUST appear visibly dimmer than unvisited cards after the visitor returns to the gallery.
- **FR-015**: The gallery MUST display a mini-map showing the visitor's current position as a dot along a simplified top-down view of the full gallery spine.
- **FR-016**: The site entrance MUST begin in complete darkness and reveal in sequence: perspective grid drawing outward from centre, wireframe shapes fading in with glitch-blur, then HUD elements assembling by drawing their own borders.
- **FR-017**: The cursor on desktop devices MUST be replaced by a custom ring cursor that expands on hover over interactive elements and transforms into a drag icon over draggable areas.
- **FR-018**: Post-processing visual effects MUST automatically reduce on devices where they cause the frame rate to fall below 30 frames per second.
- **FR-019**: All portfolio project data (title, slug, description, role, technologies, achievements, URLs, assigned shape type) MUST be stored in editable data files, not hardcoded in visual components.
- **FR-020**: The site MUST support direct deep-linking to individual projects via URL path, loading the gallery positioned at the linked project.
- **FR-021**: The site MUST honour reduced-motion system preferences by suppressing all animations while keeping all content fully accessible.
- **FR-022**: The site MUST provide a complete 2D fallback experience displaying all project content in a readable, keyboard-navigable format when 3D rendering is unavailable.
- **FR-023**: The 3D environment MUST render three distinct visual layers: (1) background environment with perspective grid and dust particles, (2) wireframe sculptures with spatial text, (3) fixed 2D HUD elements.
- **FR-024**: The background dust particles MUST elongate into motion streaks proportional to scroll velocity.
- **FR-025**: The gallery camera MUST apply a subtle continuous low-frequency rotation noise to simulate an organic hand-held feel during idle viewing.

### Key Entities

- **Project (Specimen)**: A portfolio piece with a title, URL slug, sequential project ID, year, role, company, short description, full description, technology list, key achievements list, optional live URL, and an assigned geometric shape type (e.g., cube, sphere, tetrahedron, torus).
- **Gallery**: The ordered collection of all project specimens positioned along the traversal path, tracking which specimens have been visited and the current camera progress position (0–1).
- **Content Section**: A discrete block of project information within the detail view (e.g., description, technologies, achievements) — each section maps to a unique spatial vantage point within the orbital camera path.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: The entrance sequence (darkness to fully interactive gallery) completes within 4 seconds on a standard broadband connection.
- **SC-002**: Camera snap-to-project after scroll stop completes within 1 second of scroll momentum decaying to zero.
- **SC-003**: The full dive animation (card click to orbital camera settle) completes within 3 seconds on mid-range hardware (devices from the last 3 years with integrated or entry-level dedicated graphics).
- **SC-004**: The full exit animation (Back click to gallery spring settle) completes within 2 seconds.
- **SC-005**: 100% of project data fields (title, description, role, technologies, achievements) are visible and legible in the detail view for every project.
- **SC-006**: The experience maintains a minimum of 30 frames per second during normal gallery browsing on mid-range hardware.
- **SC-007**: All three navigation input methods (scroll, swipe, drag) produce identical gallery traversal results when tested in the same session.
- **SC-008**: The 2D fallback displays all project content correctly and is fully navigable using keyboard-only input.
- **SC-009**: 8 out of 10 test viewers describe the visual experience as "cinematic" or "impressive" in qualitative peer review.
- **SC-010**: Average session duration exceeds 90 seconds, indicating the experience retains visitor engagement beyond initial gallery entry.

## Assumptions

- Desktop browsers (Chrome 90+, Firefox 90+, Safari 15+, Edge 90+) with hardware-accelerated graphics are the primary target; mobile is a supported secondary experience with reduced visual effects.
- Each project is assigned one geometric shape type as a design-time decision stored in the project data file — there is no runtime shape randomisation.
- The portfolio owner's project data is stored in static data files with no server-side CMS or external data source required.
- The gallery contains between 5 and 10 projects; extreme scale (50+ specimens) is not a design target for this version.
- No audio is included in this experience.
- The dark colour scheme (#050505 background, cyan-primary geometry, paper-white text) is the only supported visual theme; no light mode or theme switching is required for this version.
- Performance adaptation (reducing particle count, disabling post-processing) is an acceptable degradation path on lower-end devices — graceful degradation is preferred over hard failure.
- The portfolio owner will replace all placeholder project and contact data before deployment.
- Deep-link routing assumes a static host capable of serving single-page application paths (e.g., Vercel, Netlify).
