# URL Routes Contract

**Branch**: `001-3d-portfolio-universe` | **Date**: 2026-04-01

## Routes

| Path               | Purpose                         | Behavior                                                                                                           |
| ------------------ | ------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `/`                | Main portfolio experience       | Loads 3D scene (or 2D fallback). Hero section is the initial view.                                                 |
| `/projects/[slug]` | Deep-link to a specific project | Loads the main scene, auto-navigates camera to the project's orbital position, and opens the project detail modal. |

## Slug Values

Valid slugs for `/projects/[slug]`:

- `najiz`
- `saip`
- `mnar`
- `tanafos`
- `gdpt-licenses`
- `npm-packages`

Invalid slugs MUST return a 404 page.

## Behavior Notes

- Direct navigation to `/projects/[slug]` MUST show the loading screen,
  initialize the 3D scene, then animate the camera to the target project
  and open its modal.
- The URL MUST update when a user clicks a planet (push state), and revert
  to `/` when the modal closes (replace state).
- Browser back button from `/projects/[slug]` MUST close the modal and
  return to `/`.
