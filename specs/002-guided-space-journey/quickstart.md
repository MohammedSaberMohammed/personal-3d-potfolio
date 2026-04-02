# Quickstart: Guided Space Journey Portfolio

**Branch**: `002-guided-space-journey` | **Date**: 2026-04-02

## Integration Scenarios

### Scenario 1: Section Navigation (Primary Flow)

A visitor opens the site and navigates through all 5 sections.

**Flow**:

1. Page loads → `PortfolioShell` renders → loading screen shows
2. WebGL detected → `Universe` mounts → `SpaceEnvironment` + `SunCore` render
3. Loading completes → hero section visible (section index 0)
4. Visitor scrolls down (wheel event intercepted) → `useSectionSnap` debounces → calls `store.flyToSection(1)`
5. `CameraRig` reads `activeSection=1` → GSAP animates camera to Timeline position over 1.2s
6. `store.transitionPhase` cycles: idle → accelerating → decelerating → idle
7. `PostFX` reads `transitionPhase` → ramps chromatic aberration during flight
8. Repeat for sections 2-4

**Key contracts**:

- `useSectionSnap` hook handles wheel + keyboard (ArrowUp/Down, PageUp/Down) input → writes to store
- `useSwipeNavigation` hook handles touch input → writes to store
- `NavOverlay` click → writes to store
- `CameraRig` reads from store → drives camera
- All communication via Zustand — no direct coupling

---

### Scenario 2: Project Planet Cycling

A visitor is in the Projects section and cycles through individual planets.

**Flow**:

1. Visitor arrives at Projects section (section index 2)
2. Camera flies to first planet → `store.activePlanetIndex = 0`
3. `ProjectPanel` slides in with project 0's details
4. Visitor scrolls down → `useSectionSnap` detects "within projects" → calls `store.flyToPlanet(1)`
5. Camera flies to planet 1 → `ProjectPanel` updates with project 1's details
6. Visitor scrolls past last planet (index 5) → triggers `store.flyToSection(3)` (skills)
7. Visitor scrolls before first planet → triggers `store.flyToSection(1)` (timeline)

**Key contracts**:

- `useSectionSnap` checks `activeScene === 'projects'` to decide: planet navigation vs. section navigation
- `flyToPlanet(index)` reads pre-computed camera positions from `cameraPath.ts`
- `ProjectPanel` reads `activePlanetIndex` + `projects[activePlanetIndex]` from store/data

---

### Scenario 3: Deep-Link to Project

A visitor follows a link like `/projects/najiz`.

**Flow**:

1. Next.js route renders `ProjectPage` with `slug="najiz"`
2. `PortfolioShell` receives `initialProjectSlug="najiz"`
3. After loading → finds project index for "najiz" (e.g., 0)
4. Calls `store.flyToSection(2)` then `store.flyToPlanet(0)`
5. Camera flies to Najiz planet → `ProjectPanel` shows Najiz details

---

### Scenario 4: Low-Performance Device Adaptation

A visitor on a low-end device experiences frame drops.

**Flow**:

1. Site loads normally with full PostFX
2. `PerformanceMonitor` (drei) tracks FPS over 3-second windows
3. FPS drops below 30 for 3 consecutive checks
4. `PerformanceMonitor.onDecline` → calls `store.setPostFXEnabled(false)`
5. `PostFX` component reads `postFXEnabled` → unmounts `EffectComposer`
6. Scene renders without post-processing → FPS recovers
7. If FPS recovers above 45 sustained → optionally re-enable (configurable)

---

### Scenario 5: Mobile Touch Navigation

A visitor on a mobile device navigates via swipe.

**Flow**:

1. `useSwipeNavigation` hook registers `touchstart`/`touchend` listeners
2. Swipe up (delta Y > 50px) → `store.nextSection()`
3. Swipe down (delta Y > 50px) → `store.prevSection()`
4. Within projects section: swipe cycles planets instead
5. `CursorGlow` auto-disables (detects `pointer: coarse`)
6. Touch on planets/stars → R3F pointer events work as normal

---

## Data File Setup

### Contact Data (new file needed)

Create `data/contact.ts`:

```typescript
export const contactInfo: ContactInfo = {
  email: 'mohammed@example.com',
  location: 'Riyadh, Saudi Arabia',
  socialLinks: [
    { platform: 'github', url: 'https://github.com/username', label: 'GitHub' },
    { platform: 'linkedin', url: 'https://linkedin.com/in/username', label: 'LinkedIn' },
  ],
  resumeUrl: undefined, // Optional: add URL to downloadable CV
};
```

### Existing Data (no changes required)

- `data/experience.ts` — 4 career eras (unchanged)
- `data/projects.ts` — 6 projects (unchanged)
- `data/skills.ts` — 7 skill groups (unchanged)
- `data/achievements.ts` — 6 achievements (unchanged)
