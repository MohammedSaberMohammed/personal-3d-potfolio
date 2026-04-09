# Feature Specification: Neon District — 3D Cyberpunk Portfolio (V3)

**Feature Branch**: `004-neon-district-portfolio`
**Created**: 2026-04-09
**Updated**: 2026-04-09 (V3 — scroll-driven UX pivot)
**Status**: In Progress
**Input**: Notion spec "Neon District — 3D Cyberpunk Portfolio Spec" V3

## V3 Change Summary

V3 pivots from interactive RPG (WASD movement, E-key interaction, slide-in panels) to a **scroll-driven cinematic journey**. All content is directly visible on scroll — no hidden panels, no Quick View button. The page IS the portfolio. GSAP ScrollTrigger drives cinematic reveals, parallax, and staggered animations.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Scroll Through the Cyberpunk City (Priority: P1)

A visitor lands on the portfolio and is greeted by a cinematic camera fly-in to a neon cyberpunk city. As they scroll, the camera moves through 5 distinct city sections, each revealing professional content directly in the viewport with GSAP-powered animations. The 3D city skyline parallaxes behind the content. No clicks needed — just scroll.

**Why this priority**: This IS the core experience. Without scroll-driven content reveal, there is no portfolio.

**Independent Test**: Load site, scroll from top to bottom. All 5 content sections (Hero, Projects, Experience, Skills, Contact) appear and animate in sequence. Camera moves through city. Character walks along path synced to scroll.

**Acceptance Scenarios**:

1. **Given** a visitor loads the site, **When** the scene initializes, **Then** a cinematic camera fly-in reveals Neon Plaza with the owner's name animating in with a glitch text effect.
2. **Given** a visitor scrolls down, **When** they reach 100vh, **Then** the Projects section pins and project cards stagger in from left/right with neon border draw animations.
3. **Given** a visitor continues scrolling, **When** each section enters view, **Then** content animates in with GSAP ScrollTrigger (scrub: 1, smooth scroll-linked), and the 3D background parallaxes at different speeds.
4. **Given** a visitor scrolls through all sections, **When** they reach the Contact section at ~600vh, **Then** contact links animate in with typewriter effect and the antenna pulses.

---

### User Story 2 - View All Professional Content Inline (Priority: P1)

All professional content — projects, experience, skills, contact — is rendered directly in the scroll flow as styled HTML sections overlaid on the 3D scene. No interaction required beyond scrolling.

**Why this priority**: Content visibility IS the product. Visitors must see everything without clicking.

**Independent Test**: Scroll through entire page. Verify all 6 projects, 4 experience entries, 7 skill groups, and contact info are visible and readable.

**Acceptance Scenarios**:

1. **Given** the Projects section is active, **When** it pins on scroll, **Then** 6 project cards are visible with name, tagline, tech stack chips, role, and neon border animations.
2. **Given** the Experience section is active, **When** timeline pillars grow upward, **Then** 4 role cards slide in with company, role, period, achievements. Current role pulses magenta.
3. **Given** the Skills section is active, **When** nodes float in, **Then** 7 skill groups display as a constellation with animated connecting lines. Proficiency shown by node size.
4. **Given** the Contact section is active, **When** links animate in, **Then** email, social links, and contact form are accessible.

---

### User Story 3 - Gamification via Scroll Progress (Priority: P2)

Visitors earn XP as they scroll through sections. The XP bar and achievement badges persist in the HUD overlay. Achievements unlock based on scroll depth and time spent.

**Why this priority**: Gamification drives engagement but the portfolio works without it.

**Independent Test**: Scroll through sections → XP bar fills. Reach section thresholds → achievements unlock.

**Acceptance Scenarios**:

1. **Given** a visitor scrolls into a new section, **When** the section enters view, **Then** +100 XP is awarded and the XP bar animates.
2. **Given** a visitor has scrolled through all sections, **When** they reach the bottom, **Then** achievements like "The Builder", "Historian", "Full Stack" unlock based on content viewed.
3. **Given** a visitor has been on the site for 3+ minutes, **When** the timer triggers, **Then** the "Rain Walker" achievement unlocks.

---

### User Story 4 - Contact Form Submission (Priority: P2)

The Contact section at the bottom of the scroll journey contains an inline contact form styled as a data extraction terminal.

**Why this priority**: Conversion goal, but site provides value without it.

**Acceptance Scenarios**:

1. **Given** a visitor reaches the Contact section, **When** they fill in name/email/message, **Then** submission triggers antenna signal animation and +200 XP.

---

### User Story 5 - Hidden Easter Eggs (Priority: P3)

Same 5 easter eggs (Konami code, hidden alley, rooftop, DevTools, Night Shift) — triggered by key sequences, time of day, or DevTools.

---

### User Story 6 - Performance Adaptation (Priority: P2)

Same 4-tier graceful degradation. Scroll-driven experience works at all tiers.

---

### Edge Cases

- What if the visitor resizes during scroll? ScrollTrigger must recalculate pins and positions.
- What about JavaScript disabled? Static HTML with essential content must be accessible.
- What about prefers-reduced-motion? Disable all non-essential animations, show content immediately.
- Mobile touch scrolling must work smoothly with pinned sections.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: System MUST render a 3D cyberpunk city skyline as a parallax background behind scrollable HTML content sections.
- **FR-002**: System MUST implement GSAP ScrollTrigger with scrub: 1 for smooth scroll-linked animations on all content sections.
- **FR-003**: System MUST pin each content section (Projects, Experience, Skills, Contact) during its scroll range with anticipatePin: 1.
- **FR-004**: System MUST animate project cards with staggered entrance, neon SVG border draw, and tech tag cascade.
- **FR-005**: System MUST animate experience timeline with growing pillars, sliding role cards, and glowing connector lines.
- **FR-006**: System MUST animate skill nodes as a floating constellation with elastic entrance and animated connecting lines.
- **FR-007**: System MUST animate contact section with typewriter effect and antenna signal pulse.
- **FR-008**: System MUST move a character along a predefined path synced to scroll position.
- **FR-009**: System MUST shift background colors, fog density, and rain intensity between sections.
- **FR-010**: System MUST change neon sign text per active section.
- **FR-011**: System MUST implement parallax layers at 0.3x, 0.6x, and 1.0x scroll speeds.
- **FR-012**: System MUST render XP bar and achievement badges in a persistent HUD overlay.
- **FR-013**: System MUST award XP based on scroll depth (section entry = +100 XP).
- **FR-014**: System MUST provide a contact form with rate limiting, honeypot, and visual confirmation.
- **FR-015**: System MUST auto-detect performance tier and apply 4-tier visual degradation.
- **FR-016**: System MUST render atmospheric effects (rain, fog, neon flicker, data particles) scaled by tier.
- **FR-017**: System MUST implement 5 hidden easter eggs.
- **FR-018**: System MUST persist visitor progress (XP, achievements) in localStorage.
- **FR-019**: System MUST display all content without requiring any interaction beyond scrolling.

### Key Entities

Same as before: District, Player State, Achievement, Content Item, Performance Tier.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Average visitor session duration exceeds 2 minutes.
- **SC-002**: Scroll depth > 70% of visitors reach the Contact section.
- **SC-003**: Site loads and becomes interactive within 5 seconds on Tier 2 device.
- **SC-004**: Maintains target frame rate per tier during scroll.
- **SC-005**: All professional content accessible through the scroll journey.
- **SC-006**: Contact form submissions successfully delivered.
- **SC-007**: Site functional on Chrome, Firefox, Safari, Edge, iOS Safari, Android Chrome.

## Assumptions

- Same as before, plus: GSAP ScrollTrigger is the primary animation driver.
- Content is rendered as HTML overlaid on the 3D canvas, not inside the canvas.
- The character walks a predefined spline path, not player-controlled.
- No WASD movement, no E-key interaction, no slide-in panels, no Quick View.
