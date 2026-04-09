# Data Model: Neon District — 3D Cyberpunk Portfolio

**Feature**: 004-neon-district-portfolio | **Date**: 2026-04-09

## Entities

### District

Represents a themed zone in the cyberpunk city.

| Field         | Type                                             | Description                                                                                      |
| ------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| id            | string (enum)                                    | Unique identifier: `neon-plaza`, `the-forge`, `the-archive`, `the-mainframe`, `the-signal-tower` |
| name          | string                                           | Display name (e.g., "Neon Plaza")                                                                |
| icon          | string                                           | Emoji icon for minimap/HUD                                                                       |
| description   | string                                           | Short tagline for the district                                                                   |
| bounds        | { min: [number, number], max: [number, number] } | AABB boundaries on the XZ plane                                                                  |
| spawnPoint    | [number, number, number]                         | Default entry position (x, y, z)                                                                 |
| interactables | string[]                                         | IDs of interactive elements in this district                                                     |
| modelPath     | string                                           | Path to the GLB model file                                                                       |
| ambientColor  | string                                           | District-specific ambient light tint                                                             |

**Relationships**: Contains many InteractiveElements. Referenced by PlayerState.visitedDistricts.

---

### InteractiveElement

A clickable/activatable object within a district.

| Field             | Type                     | Description                                           |
| ----------------- | ------------------------ | ----------------------------------------------------- | ------------- | ------------ | ------------------ | ------------- |
| id                | string                   | Unique identifier (e.g., `forge-terminal-najiz`)      |
| districtId        | string                   | Parent district ID                                    |
| type              | enum                     | `holographic-terminal`                                | `data-pillar` | `skill-node` | `contact-terminal` | `cv-terminal` |
| position          | [number, number, number] | World position (x, y, z)                              |
| interactionRadius | number                   | Activation proximity distance (default: 2.0)          |
| contentKey        | string                   | Key to look up content in the corresponding data file |
| xpReward          | number                   | XP awarded on first interaction (default: 50)         |
| label             | string                   | Floating label text shown on proximity                |

**Relationships**: Belongs to one District. References a ContentItem via contentKey. Referenced by PlayerState.interactedElements.

---

### Project (ContentItem)

A portfolio project displayed in The Forge.

| Field        | Type     | Description                     |
| ------------ | -------- | ------------------------------- |
| id           | string   | Unique slug (e.g., `najiz`)     |
| name         | string   | Project name                    |
| tagline      | string   | One-line description            |
| description  | string   | Full project description        |
| techStack    | string[] | Technologies used               |
| role         | string   | Mohammed's role on the project  |
| achievements | string[] | Key quantified achievements     |
| url          | string?  | Public link (if available)      |
| color        | string   | Hex color for the terminal glow |
| icon         | string   | Emoji or icon identifier        |

**Validation**: Must have at least 1 achievement. techStack must not be empty.

---

### WorkExperience (ContentItem)

A career entry displayed in The Archive.

| Field        | Type                         | Description                                         |
| ------------ | ---------------------------- | --------------------------------------------------- | ----------------- |
| id           | string                       | Unique slug (e.g., `moj-ksa`)                       |
| company      | string                       | Organization name                                   |
| role         | string                       | Job title                                           |
| period       | { start: string, end: string | "Present" }                                         | Employment period |
| location     | string                       | City, Country                                       |
| description  | string                       | Role summary                                        |
| achievements | string[]                     | Key accomplishments                                 |
| isCurrent    | boolean                      | True for current position (pulses magenta)          |
| color        | string                       | Hex color — cool blue for past, magenta for current |

**Validation**: period.start required. achievements must not be empty.

**State Transitions**: None — static data. Visual state determined by `isCurrent`.

---

### SkillGroup (ContentItem)

A cluster of related skills displayed in The Mainframe.

| Field  | Type    | Description                           |
| ------ | ------- | ------------------------------------- |
| id     | string  | Unique slug (e.g., `frontend-core`)   |
| name   | string  | Category name (e.g., "Frontend Core") |
| skills | Skill[] | Individual skills in this group       |

### Skill (nested)

| Field       | Type   | Description                                  |
| ----------- | ------ | -------------------------------------------- |
| name        | string | Skill name (e.g., "React")                   |
| proficiency | number | 1-10 scale — determines node size/brightness |
| years       | number | Years of experience                          |

**Validation**: proficiency must be 1-10. At least 1 skill per group.

---

### Achievement

A badge earned by meeting specific conditions.

| Field       | Type                          | Description                                                           |
| ----------- | ----------------------------- | --------------------------------------------------------------------- |
| id          | string                        | Unique identifier (e.g., `first-steps`)                               |
| name        | string                        | Display name (e.g., "First Steps")                                    |
| icon        | string                        | Emoji badge icon                                                      |
| description | string                        | How to unlock                                                         |
| condition   | (state: GameState) => boolean | Pure function evaluating unlock status                                |
| xpBonus     | number                        | Bonus XP on unlock (0 for most — XP comes from the triggering action) |

**Relationships**: Referenced by PlayerState.achievements.

---

### PlayerState (Runtime — Zustand Store)

The visitor's game state, persisted to localStorage.

| Field              | Type          | Description                                                |
| ------------------ | ------------- | ---------------------------------------------------------- |
| xp                 | number        | Total XP earned (0-2000+)                                  |
| level              | number        | Current level (1-5)                                        |
| levelTitle         | string        | Current level name (Visitor → Architect)                   |
| visitedDistricts   | Set\<string\> | District IDs entered at least once                         |
| interactedElements | Set\<string\> | InteractiveElement IDs activated                           |
| achievements       | Set\<string\> | Achievement IDs unlocked                                   |
| easterEggs         | Set\<string\> | Easter egg IDs discovered                                  |
| sessionStartTime   | number        | Timestamp of session start (for "Rain Walker" achievement) |

**State Transitions**:

```
Level 1 (Visitor, 0 XP)
  └─ earn 300 XP → Level 2 (Explorer)
      └─ earn 700 XP → Level 3 (Investigator)
          └─ earn 1200 XP → Level 4 (Agent)
              └─ earn 2000 XP → Level 5 (Architect)
```

**Persistence**: Serialized to localStorage via Zustand persist middleware. Sets serialized as arrays.

---

### PerformanceTier (Runtime)

Device capability classification determined on mount.

| Field             | Type    | Description                                    |
| ----------------- | ------- | ---------------------------------------------- | ------ | ------------------- | ------------ |
| tier              | 1       | 2                                              | 3      | 4                   | Current tier |
| label             | string  | "High"                                         | "Mid"  | "Mobile"            | "Fallback"   |
| postProcessing    | boolean | Enable post-processing effects                 |
| rainParticleCount | number  | 1000                                           | 500    | 100                 | 0            |
| reflections       | "ssr"   | "cubemap"                                      | "none" | Reflection strategy |
| shadows           | boolean | Enable shadow maps                             |
| textureQuality    | "high"  | "compressed"                                   | "low"  | Texture resolution  |
| lodBias           | number  | Level of detail bias (0 = highest, 2 = lowest) |

---

### PersonalInfo

Static personal data for HUD and Quick View.

| Field       | Type                                | Description                            |
| ----------- | ----------------------------------- | -------------------------------------- |
| name        | string                              | "Mohammed Saber"                       |
| title       | string                              | "Senior Frontend Engineer & Tech Lead" |
| tagline     | string                              | Short compelling hook                  |
| email       | string                              | Contact email                          |
| socialLinks | { platform: string, url: string }[] | GitHub, LinkedIn, etc.                 |
| cvUrl       | string                              | Path to downloadable CV PDF            |

---

### SiteMeta

SEO and metadata.

| Field       | Type   | Description                     |
| ----------- | ------ | ------------------------------- |
| title       | string | Page title                      |
| description | string | Meta description                |
| ogImage     | string | Open Graph image path           |
| url         | string | Canonical URL                   |
| jsonLd      | object | Structured data (Person schema) |

---

## Entity Relationship Summary

```
District (5)
  └── has many InteractiveElements
        └── references ContentItem (Project | WorkExperience | SkillGroup)

PlayerState (1 per visitor)
  ├── tracks visitedDistricts → District.id
  ├── tracks interactedElements → InteractiveElement.id
  ├── tracks achievements → Achievement.id
  └── tracks easterEggs → string[]

PerformanceTier (1 per session)
  └── determines visual config for all canvas components

PersonalInfo (1) → displayed in HUD, Neon Plaza, Quick View
SiteMeta (1) → consumed by Next.js metadata API
```
