# Data Model: Guided Space Journey Portfolio

**Branch**: `002-guided-space-journey` | **Date**: 2026-04-02

## Entities

### ContactInfo (NEW)

Represents the portfolio owner's contact details displayed in the Contact section.

| Field       | Type         | Description                                      |
| ----------- | ------------ | ------------------------------------------------ |
| email       | string       | Primary email address (displayed as mailto link) |
| location    | string       | City/country display text                        |
| socialLinks | SocialLink[] | External profile links (reuses existing type)    |
| resumeUrl   | string?      | Optional URL to downloadable CV/resume           |

**Relationships**: Standalone entity. Referenced by ContactOverlay and ContactBeacon components.

**File**: `data/contact.ts` (new file)

---

### SocialLink (EXISTING — no changes)

| Field    | Type                                           | Description         |
| -------- | ---------------------------------------------- | ------------------- |
| platform | 'github' \| 'linkedin' \| 'twitter' \| 'email' | Platform identifier |
| url      | string                                         | Full URL to profile |
| label    | string                                         | Display text        |

---

### Section (IMPLICIT — formalized in store)

Represents a navigable destination in the journey.

| Field          | Type        | Description                                                 |
| -------------- | ----------- | ----------------------------------------------------------- |
| id             | SectionName | 'hero' \| 'timeline' \| 'projects' \| 'skills' \| 'contact' |
| index          | number      | 0-4, order in the journey                                   |
| cameraPosition | [x, y, z]   | World-space camera target position                          |
| cameraLookAt   | [x, y, z]   | World-space camera look-at target                           |

**Relationships**: Each section contains one or more content entities (projects, skills, etc.)

**File**: `lib/cameraPath.ts` (updated with per-section + per-planet positions)

---

### Project (EXISTING — no data changes, presentation changes)

Existing `Project` interface remains unchanged. The presentation changes are:

- Each project now gets a dedicated camera stop (camera position computed from planet position)
- Project details displayed in `ProjectPanel` (HTML overlay) instead of `ProjectModal`

---

### SkillGroup + Skill (EXISTING — enhanced for constellation)

Existing interfaces remain unchanged. Visual mapping:

- `nebulaPosition` ('near' | 'mid' | 'far') → constellation region placement
- `skill.level` → star emissive intensity (master=brightest, learning=dimmest)
- `skill.yearsOfExperience` → star mesh scale
- `skillGroup.color` → constellation color

---

### WorkExperience (EXISTING — no changes)

No data changes. Presentation remains as orbital rings with distance-based label scaling.

---

### Store State (UPDATED)

The Zustand store gains new fields and loses audio:

| Field             | Type                                       | Change                | Description                                                            |
| ----------------- | ------------------------------------------ | --------------------- | ---------------------------------------------------------------------- |
| scrollProgress    | number                                     | REMOVED               | Replaced by discrete activeSection — no continuous scroll value needed |
| activeSection     | number                                     | NEW                   | Current section index (0-4), drives camera target lookup               |
| activePlanetIndex | number                                     | NEW                   | Current planet index within projects section (0-5)                     |
| isTransitioning   | boolean                                    | NEW                   | True during camera fly-to animation                                    |
| transitionPhase   | 'idle' \| 'accelerating' \| 'decelerating' | NEW                   | PostFX reads this for chromatic aberration ramp                        |
| postFXEnabled     | boolean                                    | NEW                   | Auto-disabled on low FPS                                               |
| selectedEra       | string \| null                             | NEW                   | Currently highlighted era in timeline (set by OrbitRing click)         |
| activeScene       | SectionName                                | KEEP                  | Derived from activeSection                                             |
| cameraTarget      | {x,y,z}                                    | KEEP                  | Updated by flyToSection/flyToPlanet                                    |
| frameloop         | string                                     | REMOVED               | Always "always" now                                                    |
| isLoading         | boolean                                    | KEEP                  | Loading screen visibility                                              |
| is3DMode          | boolean                                    | KEEP                  | WebGL support flag                                                     |
| selectedProject   | string \| null                             | KEEP                  | Currently focused project slug                                         |
| isModalOpen       | boolean                                    | RENAMED → isPanelOpen | Project panel visibility                                               |
| isAudioEnabled    | boolean                                    | REMOVED               | Audio feature removed                                                  |

**New Actions**:

- `flyToSection(index: number)` — triggers camera transition to section
- `flyToPlanet(index: number)` — triggers camera transition to planet within projects
- `setTransitionPhase(phase)` — called by CameraRig during transitions
- `setPostFXEnabled(enabled)` — called by PerformanceMonitor
- `selectEra(id)` / `clearEra()` — timeline ring click highlight
- `nextSection()` / `prevSection()` — increment/decrement with bounds

**Removed Actions**:

- `updateScrollState()` — no longer scroll-driven
- `setFrameloop()` — always "always"
- `toggleAudio()` — audio removed
