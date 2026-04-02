# Feature Specification: Guided Space Journey Portfolio

**Feature Branch**: `002-guided-space-journey`
**Created**: 2026-04-02
**Status**: Draft
**Input**: User description: "Active Theory-inspired guided space journey. Dark, cinematic, atmospheric. The visitor pilots a ship through your career universe — each section is a destination. Content is readable and scales on approach. The experience is calm, relaxing, and retains visitors through curiosity."

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Cinematic First Impression (Priority: P1)

A visitor lands on the portfolio for the first time. They are greeted by a dark, atmospheric space environment with a glowing central orb. The portfolio owner's name appears smoothly (all at once, not letter-by-letter), along with their role and a subtle prompt to scroll. The environment feels alive — gentle particle motion, distant nebula clouds, and a convincing galaxy backdrop create an immediate "wow" moment that communicates both technical skill and creative taste.

**Why this priority**: First impressions determine whether a visitor stays or bounces. This is the entry point for every user type (recruiters, CTOs, peers). If this doesn't captivate within 3 seconds, nothing else matters.

**Independent Test**: Can be fully tested by loading the site and observing the hero section renders correctly with name display, atmospheric backdrop, and scroll prompt — delivers immediate visual impact and communicates identity.

**Acceptance Scenarios**:

1. **Given** a visitor loads the site on a desktop browser, **When** the loading completes, **Then** they see a glowing central orb, the owner's full name displayed prominently, role title, and a subtle scroll prompt — all within a convincing deep-space environment with visible galaxy, nebula clouds, and floating dust particles.
2. **Given** a visitor loads the site, **When** the hero section renders, **Then** the name appears all at once with a smooth scale-in animation (not a letter-by-letter spelling effect).
3. **Given** a visitor with reduced-motion preferences, **When** they load the site, **Then** all animations are disabled or minimized while content remains fully visible and accessible.

---

### User Story 2 - Section-Based Guided Navigation (Priority: P1)

A visitor scrolls, clicks navigation dots, or swipes (on mobile) to travel between five distinct sections: Origin (hero), Timeline, Projects, Skills, and Contact. The camera flies cinematically to each destination with smooth transitions. Each section snaps into place — the visitor always arrives at a clean, intentional viewpoint. Clicking a navigation dot flies directly to that section.

**Why this priority**: Navigation is the backbone of the entire experience. Without reliable, intuitive section-to-section travel, no content is accessible. This is co-P1 with the hero because a beautiful hero with broken navigation is useless.

**Independent Test**: Can be fully tested by scrolling through all 5 sections and clicking each navigation dot — verifies camera movement, section snapping, and destination arrival for every section.

**Acceptance Scenarios**:

1. **Given** a visitor is viewing any section, **When** they scroll down, **Then** the camera flies smoothly to the next section and snaps to a clean viewpoint within 1.5 seconds.
2. **Given** a visitor is viewing any section, **When** they click a navigation dot on the left side, **Then** the camera flies directly to the corresponding section.
3. **Given** a visitor on a touch device, **When** they swipe up or down, **Then** the site navigates to the next or previous section respectively.
4. **Given** a camera transition is in progress, **When** the visitor scrolls or clicks another destination, **Then** the current transition gracefully redirects to the new destination without jarring interruptions.
5. **Given** any section is active, **When** the visitor looks at the navigation overlay, **Then** the current section's dot is highlighted and labeled, showing their position in the journey.

---

### User Story 3 - Project Exploration as Planetary Stops (Priority: P2)

When a visitor reaches the Projects section, they can cycle through individual projects. Each project is represented as a planet in 3D space. The camera flies to each planet as a dedicated stop. Upon arrival, a detailed info panel slides in showing the project name, role, description, technologies used, and key achievements — all in readable, properly sized text. The visitor can navigate between projects using arrows, scroll, or swipe.

**Why this priority**: Projects are the primary content recruiters and CTOs evaluate. Making each project a distinct, immersive stop ensures no project gets lost in a crowd. However, this builds on top of the navigation system (P1).

**Independent Test**: Can be fully tested by navigating to the Projects section and cycling through all projects — verifies camera fly-to each planet, info panel content display, and sub-navigation between projects.

**Acceptance Scenarios**:

1. **Given** a visitor arrives at the Projects section, **When** the first project loads, **Then** the camera flies to the first planet and a detail panel slides in from the side with project name, role, description, technologies, and achievements.
2. **Given** a visitor is viewing a project, **When** they click a next/previous arrow or scroll/swipe within the section, **Then** the camera flies to the next/previous planet and the info panel updates with that project's content.
3. **Given** a visitor is viewing a project panel, **When** they read the content, **Then** all text is legible at standard reading distance — minimum effective font size equivalent to 14px for body text, 24px for headings.
4. **Given** a project has a live URL, **When** the visitor views its panel, **Then** a "View Project" link is visible and functional.
5. **Given** a visitor hovers over or approaches a planet, **When** the camera is within interaction range, **Then** the planet scales up slightly and shows a visual affordance (glow, label) indicating interactivity.

---

### User Story 4 - Skills Constellation Map (Priority: P2)

When a visitor reaches the Skills section, they see their skills displayed as a constellation star map. Each skill group (e.g., "Frontend Core", "Architecture & Systems") forms a distinct constellation — stars connected by glowing lines. Individual skill names are visible on approach or hover. Star brightness indicates proficiency level; star size indicates years of experience. The overall effect is a beautiful, readable star chart that communicates technical breadth at a glance.

**Why this priority**: Skills demonstrate technical range. The constellation metaphor makes an otherwise dry skills list visually memorable and fits the space theme naturally. Co-P2 with projects because both are core content.

**Independent Test**: Can be fully tested by navigating to the Skills section — verifies all 7 skill groups render as distinct constellations with connecting lines, skill names appear on interaction, and visual hierarchy (brightness/size) is distinguishable.

**Acceptance Scenarios**:

1. **Given** a visitor arrives at the Skills section, **When** the constellation map renders, **Then** all skill groups are visible as distinct clusters of connected stars with group labels.
2. **Given** a visitor looks at a constellation, **When** they hover over or approach a star, **Then** the individual skill name and proficiency level become visible.
3. **Given** a visitor views the full constellation map, **When** they compare stars across groups, **Then** brighter/larger stars are clearly distinguishable from dimmer/smaller ones, reflecting proficiency and experience.
4. **Given** a visitor scans the skills section, **When** they count the visible constellations, **Then** all skill groups from the portfolio data are represented (currently 7 groups).

---

### User Story 5 - Contact Section with Visible Information (Priority: P2)

When a visitor reaches the Contact section, they see a beacon/station structure in 3D space with a clear overlay displaying contact information: email address, social media links (LinkedIn, GitHub), and location. All contact information is clickable and functional. The section serves as a clear call-to-action to end the journey.

**Why this priority**: The entire journey is pointless if visitors can't contact the portfolio owner. This is the conversion point. Co-P2 because it depends on navigation (P1) but is essential for the site's purpose.

**Independent Test**: Can be fully tested by navigating to the Contact section — verifies all contact links are visible, clickable, and functional (email opens mail client, social links open in new tabs).

**Acceptance Scenarios**:

1. **Given** a visitor arrives at the Contact section, **When** the section loads, **Then** they see a visually distinct 3D beacon structure and an overlay with email, LinkedIn, GitHub links, and location.
2. **Given** a visitor clicks the email link, **When** the click registers, **Then** their default mail client opens with the portfolio owner's email pre-filled.
3. **Given** a visitor clicks a social media link, **When** the click registers, **Then** the corresponding profile opens in a new browser tab.
4. **Given** a visitor is on a mobile device, **When** they view the contact section, **Then** all contact links are tappable with adequate touch target size (minimum 44x44px).

---

### User Story 6 - Realistic Galaxy Environment (Priority: P3)

The entire experience is set against a convincing deep-space environment. Instead of simple dot patterns, the backdrop includes a visible spiral galaxy structure, volumetric nebula clouds with color gradients, an ambient star field with depth variation, and gently drifting dust particles. The atmosphere creates a sense of vast scale and calm immersion.

**Why this priority**: The galaxy backdrop is the stage for everything else. While the experience functions without a photorealistic galaxy (P1/P2 content works regardless), the backdrop quality directly impacts the "wow factor" and perceived professionalism. Ranked P3 because it's a visual enhancement over the functional P1/P2 features.

**Independent Test**: Can be tested by loading the site and visually inspecting the background — verifies spiral galaxy structure is visible, nebula clouds are present with color variation, and dust particles drift gently.

**Acceptance Scenarios**:

1. **Given** a visitor views any section, **When** they look past the foreground content, **Then** they see a multi-layered space environment with a visible spiral galaxy, colored nebula clouds, and ambient star field.
2. **Given** a visitor scrolls through the entire journey, **When** the camera moves between sections, **Then** the galaxy backdrop provides consistent depth and parallax — closer elements move faster than distant ones.
3. **Given** a visitor is idle on any section for 10+ seconds, **When** they watch the background, **Then** subtle animation is visible (dust drift, nebula shimmer) that keeps the scene feeling alive without being distracting.

---

### User Story 7 - Subtle Post-Processing & Polish Effects (Priority: P3)

The visual experience includes subtle cinematic effects: a soft bloom glow on bright elements, barely-perceptible chromatic aberration, edge vignetting, and a custom glowing cursor on desktop. During camera transitions between sections, effects like slight chromatic aberration or motion blur increase momentarily, creating a sense of speed and then settling — like a ship decelerating at its destination.

**Why this priority**: These are the details that separate a "good" 3D site from an "Active Theory-level" site. But they're polish — the experience works without them and they should degrade gracefully on lower-end hardware.

**Independent Test**: Can be tested on a capable desktop device — verifies bloom on bright elements, vignette visible at edges, cursor glow follows mouse, and transition effects ramp during camera flights.

**Acceptance Scenarios**:

1. **Given** a visitor views the site on a capable desktop device, **When** they look at bright elements (sun core, orbit rings), **Then** a subtle glow extends beyond the element's edges.
2. **Given** a visitor triggers a camera transition, **When** the camera is mid-flight, **Then** a subtle visual effect (chromatic shift or blur) is visible that settles as the camera arrives at its destination.
3. **Given** a visitor uses a mouse on a desktop device, **When** they move the cursor, **Then** a custom glowing cursor follows their movement with a trailing ring that enlarges on interactive elements.
4. **Given** a visitor is on a device where post-processing causes frame drops below 30fps, **When** the system detects poor performance, **Then** post-processing effects are automatically disabled while core content remains unaffected.
5. **Given** a visitor on a low-end device, **When** they load the site, **Then** visual quality adapts downward (fewer particles, simpler effects) while maintaining a functional and visually coherent experience.

---

### Edge Cases

- What happens when a visitor rapidly scrolls through all sections? The navigation system must queue or cancel intermediate transitions and land on the final destination cleanly.
- What happens when a visitor resizes the browser mid-experience? The 3D scene and overlays must adapt without breaking layout or requiring a reload.
- What happens when the visitor's device does not support 3D rendering? A 2D fallback portfolio must be shown with all the same content (projects, skills, contact info) in a readable format.
- What happens when a visitor deep-links to a specific project (e.g., `/projects/najiz`)? The site must load, skip to the Projects section, and display that project's panel.
- What happens when contact data is missing or incomplete? The contact section must gracefully hide missing fields rather than showing empty placeholders.
- What happens on a very wide monitor (ultrawide/4K)? Content must remain centered and readable, not stretched to fill extreme aspect ratios.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The site MUST display five distinct navigable sections: Origin (hero), Timeline, Projects, Skills, and Contact.
- **FR-002**: Navigation MUST support four input methods: scroll (with section snapping), click-to-fly (via navigation dots or clickable 3D elements), keyboard (arrow keys up/down for section navigation), and touch swipe (on mobile/tablet).
- **FR-003**: Camera transitions between sections MUST complete within 1.5 seconds with smooth easing — no instant teleportation or jarring cuts.
- **FR-004**: The Projects section MUST present each project as a distinct stop with its own camera position and detail panel, allowing visitors to cycle between projects via arrows, scroll, or swipe.
- **FR-005**: Project detail panels MUST display: project name, role, company/era, description, technology list, key achievements, and optional live URL — all in legible text sizing.
- **FR-006**: The Skills section MUST display all skills as a constellation star map with visual grouping, connecting lines within groups, and visible skill names on interaction.
- **FR-007**: Skill star visual properties (brightness, size) MUST correlate to proficiency level and years of experience respectively.
- **FR-008**: The Contact section MUST display functional contact links (email, LinkedIn, GitHub) with clickable/tappable behavior.
- **FR-009**: Contact information MUST be stored as editable data in a dedicated data file, not hardcoded in components.
- **FR-010**: The hero section MUST display the portfolio owner's name (appearing all at once, not letter-by-letter), role, and tagline.
- **FR-011**: The 3D environment MUST include a multi-layered space backdrop: spiral galaxy structure, nebula clouds, star field, and ambient dust particles.
- **FR-012**: The site MUST provide a 2D fallback experience for devices that cannot render 3D content, displaying all portfolio content in a readable format.
- **FR-013**: All text content (project descriptions, skill names, contact info) MUST be readable at standard viewing distance — body text equivalent to minimum 14px, headings minimum 24px.
- **FR-014**: The site MUST include subtle post-processing effects (bloom, vignette) on capable devices, with automatic degradation on low-performing hardware.
- **FR-015**: Post-processing MUST auto-disable when frame rate drops below 30fps to maintain a smooth experience.
- **FR-016**: The site MUST include a custom glowing cursor on non-touch desktop devices that reacts to interactive elements.
- **FR-017**: Camera transition effects (chromatic shift, blur) MUST increase during flight and settle upon arrival at a section destination.
- **FR-018**: The site MUST support reduced-motion preferences, disabling or minimizing all animations while keeping content fully accessible.
- **FR-019**: The navigation overlay MUST show the current section with a highlighted indicator and provide click-to-fly functionality for all sections.
- **FR-020**: The site MUST NOT include audio or audio toggle functionality.
- **FR-021**: The site MUST use a dark color scheme that evokes a calm, relaxing atmosphere — deep space tones with soft accent colors rather than harsh neon.
- **FR-022**: The timeline section MUST display career eras as orbital rings around the central orb, with labels that scale up to readable size as the camera approaches. Clicking an orbital ring MUST highlight it and display era details (organization, role, period, achievements) in a floating info panel.
- **FR-023**: Content labels and text in the 3D scene MUST scale based on camera distance — becoming larger and more readable as the camera approaches, and fading when far away.
- **FR-024**: The site MUST support deep-linking to specific projects via URL path.
- **FR-025**: On mobile devices, swipe up MUST navigate to the next section and swipe down MUST navigate to the previous section.

### Key Entities

- **Section**: A navigable destination in the journey (Origin, Timeline, Projects, Skills, Contact) with a defined camera position and associated content.
- **Project**: A portfolio piece with name, slug, description, role, company/era, technologies, achievements, visual properties (color, scale), and optional URL.
- **Work Experience / Career Era**: A period of employment with organization name, role, time period, description, achievements, and visual prominence level. Displayed as orbital rings in the Timeline section.
- **Skill Group**: A category of related skills (e.g., "Frontend Core") with a name, color, and spatial position. Contains individual skills.
- **Skill**: An individual technical competency with a name, proficiency level (master/expert/proficient/learning), and years of experience.
- **Contact Info**: The portfolio owner's contact details: email, social media links, location. Stored as editable data.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: 90% of first-time visitors on desktop devices successfully navigate through all 5 sections within 3 minutes (measured by reaching the Contact section).
- **SC-002**: The site loads and becomes interactive (first section fully visible and responsive) within 4 seconds on a standard broadband connection.
- **SC-003**: All section-to-section camera transitions complete within 1.5 seconds with no visible frame drops below 30fps on mid-range hardware.
- **SC-004**: 100% of project detail panels display all required fields (name, role, description, technologies, achievements) in legible text when the visitor arrives at a project stop.
- **SC-005**: All contact links are functional — email opens mail client, social links open correct profiles in new tabs.
- **SC-006**: The site maintains a minimum of 30fps during normal usage on mid-range hardware (defined as devices from the last 3 years with integrated or entry-level dedicated graphics).
- **SC-007**: The 2D fallback renders all portfolio content (projects, skills, contact) correctly on devices without 3D support.
- **SC-008**: Touch navigation (swipe between sections) works reliably on iOS Safari and Android Chrome — the two most common mobile browsers.
- **SC-009**: The visual experience is perceived as "professional and impressive" by 8 out of 10 test viewers (qualitative assessment from peer review).
- **SC-010**: Average session duration exceeds 60 seconds (indicating the experience retains visitor attention beyond the initial impression).

## Assumptions

- Visitors have modern browsers (Chrome 90+, Firefox 90+, Safari 15+, Edge 90+) with hardware acceleration enabled.
- The portfolio targets desktop as the primary platform, with mobile as a supported secondary experience (same 3D scene, touch-optimized controls).
- The existing project and skills data structures are sufficient — no new data needs to be collected from external sources.
- Contact information defaults will be placeholder values that the portfolio owner will replace with real data before deployment.
- The existing 3D portfolio infrastructure (scene graph, state management, camera system) will be refactored rather than rebuilt from scratch.
- No server-side functionality is required — all content is static/client-side.
- The dark color scheme is the only supported theme for this version (no light mode).
- Performance adaptation (reducing visual quality) is acceptable on lower-end devices — the experience should degrade gracefully rather than fail completely.
