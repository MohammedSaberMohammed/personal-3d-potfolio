# Feature Specification: 3D Portfolio Universe

**Feature Branch**: `001-3d-portfolio-universe`
**Created**: 2026-04-01
**Status**: Draft
**Input**: User description: "Build a cinematic 3D personal portfolio website for Mohammed Saber Mohammed, a Senior Frontend Engineer and Tech Lead with 8+ years of experience at the Ministry of Justice KSA. The site is a navigable galaxy universe where the visitor explores the career as a 3D space -- career eras are orbital rings, projects are clickable planet nodes, and skills float as a nebula. The experience should be entertaining, visually stunning, and demonstrate elite-level frontend capability through the medium itself."

## Clarifications

### Session 2026-04-01

- Q: What is the primary navigation model -- scroll-driven camera, click-nav only, or scroll-only? → A: Scroll-driven camera is the primary navigation; the floating click-nav overlay serves as a supplementary shortcut for jumping between sections.
- Q: On mobile devices that can render 3D, should there be a simplified "lite 3D" variant, full 3D, or always 2D? → A: Auto-switch based on performance benchmark -- full 3D if the device passes, otherwise 2D fallback. No separate "lite 3D" variant.
- Q: Is ambient audio part of the experience, and if so, is it opt-in or auto-playing? → A: Ambient audio is included, muted by default (opt-in). A visible unmute toggle in the UI lets visitors enable it.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Cinematic First Impression (Priority: P1)

A recruiter or hiring manager lands on the portfolio site for the first time. They are immediately immersed in a dark, cinematic 3D space. The owner's name assembles from floating particles into readable text, accompanied by a professional title and a brief tagline. The scene feels polished and premium -- signaling elite technical capability without the visitor having to click anything. A loading screen appears briefly while the 3D scene initializes, ensuring no blank or broken state.

**Why this priority**: The first 3 seconds determine whether a visitor stays or leaves. This scene establishes the entire brand and creative direction. Without a compelling hero, no other section matters.

**Independent Test**: Can be fully tested by loading the site URL in a browser and verifying that the hero scene renders within 3 seconds, the name assembles from particles, and the title/tagline are legible.

**Acceptance Scenarios**:

1. **Given** the visitor opens the site for the first time, **When** the page loads, **Then** they see a styled loading screen that transitions smoothly into the 3D hero scene.
2. **Given** the 3D scene has loaded, **When** the hero animation plays, **Then** the owner's name assembles from floating particles into legible text within 2 seconds.
3. **Given** the hero scene is visible, **When** the visitor reads the screen, **Then** they see the name "Mohammed Saber Mohammed", the title "Senior Frontend Engineer & Tech Lead", and a punchy tagline.
4. **Given** the hero scene is active, **When** the visitor looks at the background, **Then** they see a deep-space environment with stars and ambient lighting that conveys depth and sophistication.

---

### User Story 2 - Career Timeline Exploration (Priority: P2)

A visitor wants to understand Mohammed's career progression. They scroll down from the hero scene, and the camera smoothly flies through space to the timeline section, where they see concentric orbital rings representing four career eras. Each ring is labeled with the role, organization, and time period. More recent eras are visually more prominent (larger, brighter). The visitor can hover over or click each orbit to see additional details about that career stage.

**Why this priority**: Career history is the most critical content for recruiters after the initial impression. It tells the story of professional growth and establishes credibility.

**Independent Test**: Can be fully tested by navigating to the timeline section and verifying that all 4 career eras are visible, labeled correctly, and interactive.

**Acceptance Scenarios**:

1. **Given** the visitor navigates to the timeline section, **When** the scene renders, **Then** they see 4 distinct orbital rings arranged concentrically around a central glowing core.
2. **Given** the orbital rings are visible, **When** the visitor reads the labels, **Then** each ring displays: the role title, the organization name, and the time period (2016-2019, 2019-2020, 2020-2022, 2022-Present).
3. **Given** the orbital rings are visible, **When** the visitor compares the rings, **Then** the outermost ring (current role at Ministry of Justice) is the largest, brightest, and most visually prominent.
4. **Given** a visitor hovers over an orbital ring, **When** the hover state activates, **Then** the ring visually highlights (glow or color shift) and the cursor changes to indicate interactivity.

---

### User Story 3 - Project Deep Dive (Priority: P3)

A visitor wants to learn about specific projects. They see 6 planet-like nodes positioned along the career orbital rings. Each planet has a distinct visual identity (size, color, texture) that reflects the project's character. Clicking a planet opens a detail panel showing the project description, key achievements, Mohammed's role, and links to live projects where available.

**Why this priority**: Project details are the concrete evidence that backs the career narrative. They provide the proof points that convert interest into interview invitations.

**Independent Test**: Can be fully tested by clicking each of the 6 planet nodes and verifying that each opens a detail panel with complete project information.

**Acceptance Scenarios**:

1. **Given** the visitor is in the project/timeline section, **When** the scene renders, **Then** they see 6 distinct planet nodes positioned along the orbital rings.
2. **Given** the planet nodes are visible, **When** the visitor identifies each planet, **Then** each has a unique visual identity: Najiz (largest, blue), SAIP (gold), Mnar (teal), Tanafos (orange), GDPT Licenses (grey-green), NPM Packages (purple).
3. **Given** a visitor hovers over a planet, **When** the hover state activates, **Then** the planet shows a glow effect, the project name appears as a label, and the cursor changes to indicate it is clickable.
4. **Given** a visitor clicks a planet, **When** the detail panel opens, **Then** it displays: project name, description, key achievements with quantified metrics, Mohammed's specific role, technologies used, and a link to the live project if publicly available.
5. **Given** a detail panel is open, **When** the visitor clicks a close button or clicks outside the panel, **Then** the panel closes smoothly and the visitor returns to the project view.

---

### User Story 4 - Skills Discovery (Priority: P4)

A visitor wants to understand Mohammed's technical breadth and depth. They navigate to the skills section, which displays as a nebula or cloud-like zone in 3D space. Skills are grouped into meaningful clusters (e.g., Frontend Core, State Management, Architecture, Styling, Backend Awareness, Performance, Leadership) and float as readable labels within the nebula. The visual density and prominence of each cluster conveys relative expertise strength.

**Why this priority**: Skills provide the keyword-matching and breadth evidence recruiters use to qualify candidates. Important but supplementary to career and project evidence.

**Independent Test**: Can be fully tested by navigating to the skills section and verifying all 7 skill groups are visible with their individual skill labels.

**Acceptance Scenarios**:

1. **Given** the visitor navigates to the skills section, **When** the scene renders, **Then** they see a nebula-like zone with floating skill labels.
2. **Given** the skills section is visible, **When** the visitor reads the labels, **Then** they see 7 skill groups: Frontend Core, State Management, Architecture, Styling, Backend Awareness, Performance, and Leadership.
3. **Given** a skill group is visible, **When** the visitor examines it, **Then** each group lists its individual skills (e.g., Frontend Core shows JS/TS, React, Vue, Next.js).
4. **Given** the visitor views the nebula, **When** they compare clusters, **Then** the visual treatment (brightness, size, position) reflects relative expertise strength -- core frontend skills are the most prominent.

---

### User Story 5 - Contact & Connection (Priority: P5)

A visitor has decided they want to reach out to Mohammed. They navigate to the contact section, styled as a "docking station" in the 3D space. The section provides clear, accessible links to email, LinkedIn, GitHub, and any other professional channels. The contact experience is simple, direct, and does not require the visitor to fill out a long form.

**Why this priority**: Contact is the conversion point. Without it, all prior engagement is wasted. It is lower priority because its design is simpler, but it is mandatory.

**Independent Test**: Can be fully tested by navigating to the contact section and verifying that all contact links are visible, clickable, and point to correct destinations.

**Acceptance Scenarios**:

1. **Given** the visitor navigates to the contact section, **When** the scene renders, **Then** they see a clean "docking station" zone with clearly labeled contact options.
2. **Given** the contact links are visible, **When** the visitor reads them, **Then** they see at minimum: email address, LinkedIn profile, and GitHub profile.
3. **Given** a visitor clicks a contact link, **When** the link activates, **Then** it opens the appropriate external channel (email client, LinkedIn page, GitHub profile) in a new tab.

---

### User Story 6 - Graceful 2D Fallback (Priority: P6)

A visitor accesses the portfolio from a device or browser that does not support 3D rendering (old mobile phones, feature phones, browsers with disabled hardware acceleration). Instead of seeing a broken or blank page, they receive a polished, fully functional 2D version of the portfolio that contains all the same content: hero section, career timeline, project details, skills, and contact information. The 2D version is independently designed -- not a degraded or broken version of the 3D experience.

**Why this priority**: Ensures no visitor is excluded. The 2D fallback protects against device fragmentation and accessibility needs. Lower priority because it serves a minority of visitors, but it is non-negotiable for production readiness.

**Independent Test**: Can be fully tested by disabling 3D rendering support in the browser (or using a device without it) and verifying that the full 2D portfolio loads with all content sections.

**Acceptance Scenarios**:

1. **Given** a visitor's device does not support 3D rendering, **When** the site detects this, **Then** it renders the 2D fallback automatically without user intervention.
2. **Given** the 2D fallback is rendered, **When** the visitor browses the site, **Then** they can access all content sections: hero, career timeline, projects, skills, and contact.
3. **Given** the 2D fallback is rendered, **When** the visitor views the design, **Then** the 2D version looks polished and intentionally designed -- not broken or incomplete.
4. **Given** the visitor is on a device with borderline 3D performance, **When** the site evaluates device capability, **Then** it benchmarks performance and chooses the appropriate mode (3D or 2D) automatically.

---

### User Story 7 - Site Navigation (Priority: P3)

A visitor wants to jump directly to a specific section without scrolling through the entire 3D experience. While scroll-driven camera movement is the primary navigation method, a floating navigation overlay provides supplementary shortcut access with clear labels for each section (Hero, Timeline, Projects, Skills, Contact). Clicking a navigation item triggers a smooth camera transition to the corresponding scene section. The navigation overlay is always visible regardless of the visitor's current scroll position.

**Why this priority**: Non-linear navigation is critical for returning visitors and users who want to jump to specific content. It supplements the scroll-driven camera as a shortcut. Shares P3 priority with Project Deep Dive as both are essential for usability.

**Independent Test**: Can be fully tested by clicking each navigation item and verifying the camera transitions to the correct section.

**Acceptance Scenarios**:

1. **Given** the visitor is anywhere in the 3D experience, **When** they look for navigation, **Then** a floating overlay is visible with labeled links to each section.
2. **Given** the visitor clicks a navigation item, **When** the transition plays, **Then** the camera smoothly flies to the corresponding scene section within 1.5 seconds.
3. **Given** a visitor has scrolled deep into the experience, **When** they click "Hero" in the navigation, **Then** the camera returns to the hero scene smoothly.

---

### User Story 8 - Key Achievements Showcase (Priority: P2)

A visitor wants to see quantified proof of Mohammed's impact. Key achievements -- such as "40% reduction in production support tickets", "3 cross-functional squads led simultaneously", "20+ microfrontend apps", and "40+ shared components" -- are prominently displayed with visual emphasis throughout the experience. These metrics are not buried in project descriptions but are featured as standout visual elements.

**Why this priority**: Quantified achievements are the strongest persuasion tool for senior-level hiring. They share P2 with Career Timeline because they are equally critical for establishing credibility.

**Independent Test**: Can be fully tested by browsing the site and verifying that all 6 key achievement metrics are visible and visually emphasized.

**Acceptance Scenarios**:

1. **Given** the visitor browses the portfolio, **When** they encounter achievement metrics, **Then** each metric is displayed with visual emphasis (larger text, animation, highlight) that distinguishes it from regular content.
2. **Given** the visitor has seen the full experience, **When** they recall the content, **Then** they have encountered all 6 key achievements: 40% ticket reduction, 3 squads led, 20+ microfrontend apps, 40+ shared components, CI/CD pipeline reliability, and standardized micro-frontend architecture.

---

### User Story 9 - Ambient Audio Experience (Priority: P6)

A visitor wants to enhance the cinematic feel of the portfolio with ambient sound. The site includes subtle space-themed ambient audio (e.g., soft electronic ambience, gentle cosmic tones). Audio is muted by default -- the visitor sees a visible audio toggle in the UI and can choose to unmute. Once enabled, the audio plays continuously as the visitor scrolls through the experience. The visitor can mute again at any time.

**Why this priority**: Audio elevates the cinematic experience but is entirely optional. It shares P6 with the 2D fallback because it is a polish feature that enhances but does not block core functionality.

**Independent Test**: Can be fully tested by clicking the unmute toggle and verifying ambient audio plays, then clicking mute and verifying it stops.

**Acceptance Scenarios**:

1. **Given** the visitor lands on the site, **When** the page loads, **Then** no audio plays and the audio toggle is visible in a muted state.
2. **Given** the audio is muted, **When** the visitor clicks the unmute toggle, **Then** ambient audio begins playing.
3. **Given** the audio is playing, **When** the visitor clicks the mute toggle, **Then** audio stops immediately.
4. **Given** the audio is playing, **When** the visitor navigates between sections, **Then** the audio continues uninterrupted.

---

### Edge Cases

- What happens when the visitor's browser supports 3D but their device has very low GPU performance? The site MUST detect low performance via a brief benchmark and gracefully switch to the 2D fallback rather than rendering a choppy 3D experience.
- What happens when the visitor has `prefers-reduced-motion` enabled? All non-essential animations MUST be disabled. The site MUST remain fully functional and navigable without motion.
- What happens when the 3D scene fails to load due to a network error mid-stream? The site MUST display a user-friendly error state with a retry option, and offer the 2D fallback as an alternative.
- What happens when a visitor tries to deep-link directly to a specific project (e.g., sharing a URL to the Najiz project)? The site MUST support direct URL access to individual project views.
- What happens when the visitor resizes the browser window? The 3D scene and all UI overlays MUST adapt responsively without breaking layout or clipping content.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The site MUST display a cinematic 3D hero scene with Mohammed's name assembling from floating particles, his title, and a tagline.
- **FR-002**: The site MUST render 4 concentric orbital rings representing career eras, each labeled with role, organization, and time period.
- **FR-003**: The site MUST display 6 clickable planet nodes (Najiz, SAIP, Mnar, Tanafos, GDPT Licenses, NPM Packages) with distinct visual identities along the orbital rings.
- **FR-004**: Each planet MUST open a detail panel on click showing: project name, description, key achievements, Mohammed's role, technologies used, and external link (if available).
- **FR-005**: The site MUST display a skills nebula section with 7 skill groups (Frontend Core, State Management, Architecture, Styling, Backend Awareness, Performance, Leadership) and their individual skills.
- **FR-006**: The site MUST provide a contact section with working links to email, LinkedIn, and GitHub at minimum.
- **FR-007**: The site MUST prominently feature 6 quantified achievements with visual emphasis throughout the experience.
- **FR-008**: The site MUST provide a floating navigation overlay as a supplementary shortcut, allowing direct access to any section from any scroll position.
- **FR-017**: Scrolling MUST be the primary navigation method, driving smooth camera movement through the 3D space along a defined path from Hero through Timeline, Projects, Skills, to Contact.
- **FR-009**: The site MUST detect 3D rendering capability and device performance via an automated benchmark, rendering the full 3D experience if the device passes or the polished 2D fallback if it does not. No intermediate "lite 3D" variant exists.
- **FR-010**: The site MUST disable non-essential animations when `prefers-reduced-motion` is detected while remaining fully functional.
- **FR-011**: The site MUST support deep-linking to individual project views via URL.
- **FR-012**: All interactive 3D objects MUST have hover states (visual glow/highlight and cursor change) to indicate interactivity.
- **FR-013**: The site MUST display a styled loading screen while the 3D scene initializes -- never a blank or broken page.
- **FR-014**: Camera transitions between sections MUST be smooth and complete within 1.5 seconds.
- **FR-015**: The site MUST be responsive across desktop, tablet, and mobile viewports.
- **FR-016**: All text content MUST be in English.
- **FR-018**: The site MUST include ambient audio that is muted by default, with a visible toggle in the UI for the visitor to opt in. Audio MUST persist across section navigation and respect the visitor's mute/unmute preference for the session.

### Key Entities

- **Career Era**: Represents a period in Mohammed's professional history. Attributes: role title, organization name, time period (start year - end year or "Present"), orbit position (inner to outer). 4 total career eras.
- **Project**: Represents a specific major project. Attributes: name, description, planet visual identity (size, color), key achievements (quantified), Mohammed's role, technologies used, external URL (optional). 6 total projects.
- **Skill Group**: Represents a category of related skills. Attributes: group name, list of individual skills, relative prominence level. 7 total groups.
- **Personal Info**: Represents Mohammed's identity and contact details. Attributes: full name, title, tagline, email, LinkedIn URL, GitHub URL, additional social links.
- **Achievement**: Represents a quantified accomplishment. Attributes: metric value, description, visual emphasis level. 6 total achievements.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: The 3D scene MUST render and become interactive within 3 seconds on a modern desktop with a mid-range graphics processor.
- **SC-002**: The site MUST score 90 or higher on Lighthouse Performance, Accessibility, and Best Practices audits.
- **SC-003**: 100% of visitors on unsupported devices MUST receive the functional 2D fallback with all content accessible -- never a blank or broken page.
- **SC-004**: All 6 project detail panels MUST be accessible within 2 clicks from the initial landing.
- **SC-005**: The initial page load (before 3D scene) MUST display meaningful content (loading screen with branding) within 1.5 seconds.
- **SC-006**: The site MUST be fully navigable via keyboard for all interactive elements (navigation links, project planets, contact links).
- **SC-007**: 100% of visitors with `prefers-reduced-motion` enabled MUST have a fully functional experience with no non-essential animations.
- **SC-008**: The site MUST render correctly on the latest 2 versions of Chrome, Safari, Firefox, and Edge on desktop.
- **SC-009**: All 4 career eras, 6 projects, 7 skill groups, and 6 key achievements MUST be represented and accessible in both 3D and 2D modes.

## Assumptions

- Visitors have a modern browser (released within the last 2 years) and a stable internet connection.
- The target audience primarily uses desktop devices; mobile is secondary but must not be a broken experience. Mobile devices receive either the full 3D experience (if the device passes a performance benchmark) or the 2D fallback -- there is no intermediate "lite 3D" variant.
- All portfolio content (career history, project details, skills, achievements) is static and does not require a CMS or database -- content is updated by the site owner directly.
- No user authentication or login is required -- the site is fully public.
- Analytics and tracking, if any, require explicit user consent and are out of scope for the initial build.
- Contact links direct to external platforms (email client, LinkedIn, GitHub) -- no contact form is required for the initial version.
- The owner will provide any required personal photographs, project screenshots, or 3D model assets before implementation begins.
- The 2D fallback is a distinct, independently designed experience -- not a stripped-down version of the 3D scene.
