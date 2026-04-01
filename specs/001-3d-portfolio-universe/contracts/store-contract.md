# Store Contract: Portfolio State

**Branch**: `001-3d-portfolio-universe` | **Date**: 2026-04-01

## Purpose

The Zustand store is the **sole communication channel** between the 3D
Canvas Layer and the 2D UI Overlay Layer (Constitution Article III S3.1).
Neither layer may import from the other. All cross-layer coordination
flows through this store.

## State Shape

| Field                | Type                                                          | Default     | Updated By                             | Read By                             |
| -------------------- | ------------------------------------------------------------- | ----------- | -------------------------------------- | ----------------------------------- |
| `activeScene`        | `'hero' \| 'timeline' \| 'projects' \| 'skills' \| 'contact'` | `'hero'`    | CameraRig (canvas), NavOverlay (ui)    | Both layers                         |
| `selectedProject`    | `string \| null`                                              | `null`      | PlanetNode (canvas), ProjectModal (ui) | Both layers                         |
| `cameraTarget`       | `[number, number, number]`                                    | `[0, 0, 0]` | NavOverlay (ui), scroll handler        | CameraRig (canvas)                  |
| `isProjectModalOpen` | `boolean`                                                     | `false`     | PlanetNode (canvas), ProjectModal (ui) | UI layer                            |
| `scrollProgress`     | `number` (0–1)                                                | `0`         | Scroll handler (hook)                  | CameraRig (canvas), NavOverlay (ui) |
| `isAudioEnabled`     | `boolean`                                                     | `false`     | AudioToggle (ui)                       | Audio manager                       |
| `is3DMode`           | `boolean`                                                     | `true`      | WebGL detection (hook)                 | Root layout                         |
| `isLoading`          | `boolean`                                                     | `true`      | Universe (canvas)                      | LoadingScreen (ui)                  |

## Actions

| Action              | Signature                | Behavior                                     |
| ------------------- | ------------------------ | -------------------------------------------- |
| `setActiveScene`    | `(scene) => void`        | Updates active scene, triggers nav highlight |
| `selectProject`     | `(slug \| null) => void` | Sets selected project and opens/closes modal |
| `setCameraTarget`   | `(target) => void`       | Updates camera target for GSAP transition    |
| `setScrollProgress` | `(progress) => void`     | Updates scroll progress (0–1 normalized)     |
| `toggleAudio`       | `() => void`             | Toggles audio on/off                         |
| `set3DMode`         | `(enabled) => void`      | Switches between 3D and 2D fallback          |
| `setLoading`        | `(loading) => void`      | Controls loading screen visibility           |

## Invariants

1. `selectProject(slug)` MUST also set `isProjectModalOpen = true`.
   `selectProject(null)` MUST set `isProjectModalOpen = false`.
2. `scrollProgress` MUST be clamped to [0, 1].
3. `is3DMode` MUST only be set once during initialization (after WebGL
   detection). It MUST NOT change after initial mount.
4. `activeScene` MUST update automatically as `scrollProgress` crosses
   section boundaries.
