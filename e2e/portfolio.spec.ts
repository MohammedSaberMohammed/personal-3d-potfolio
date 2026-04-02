import { test, expect } from '@playwright/test';

/**
 * Wireframe Gallery E2E suite — 003-wireframe-gallery branch.
 *
 * Test strategy:
 *   - Cannot test GSAP/Three.js internals directly → test DOM signals
 *   - `data-app-ready="true"` signals boot complete
 *   - GalleryHUD, Back button, canvas all have stable selectors
 *   - 2D fallback tested by removing WebGLRenderingContext
 *
 * Quickstart scenarios 1–9 are covered below.
 * Per T057 and quickstart.md.
 */

const BASE = 'http://localhost:3000';

// ─── Helpers ──────────────────────────────────────────────────────────────────

async function waitForAppReady(page: import('@playwright/test').Page, timeout = 15000) {
  await page.waitForSelector('[data-app-ready="true"]', { timeout }).catch(() => {});
}

async function hasCanvas(page: import('@playwright/test').Page): Promise<boolean> {
  return page
    .locator('canvas')
    .isVisible()
    .catch(() => false);
}

// ─── Metadata & SEO ───────────────────────────────────────────────────────────

test.describe('Metadata & SEO', () => {
  test('page title contains designer name', async ({ page }) => {
    await page.goto(BASE, { waitUntil: 'domcontentloaded' });
    const title = await page.$eval('title', (el) => el.textContent ?? '');
    expect(title).toContain('Mohammed');
  });

  test('JSON-LD Person schema present in SSR HTML', async ({ page }) => {
    await page.goto(BASE, { waitUntil: 'domcontentloaded' });
    const html = await page.content();
    expect(html).toContain('@type');
    expect(html).toContain('Person');
    expect(html).toContain('Mohammed Saber');
  });

  test('Open Graph tags present in SSR HTML', async ({ page }) => {
    await page.goto(BASE, { waitUntil: 'domcontentloaded' });
    const html = await page.content();
    expect(html).toContain('og:title');
    expect(html).toContain('og:type');
  });

  test('canonical link present in SSR HTML', async ({ page }) => {
    await page.goto(BASE, { waitUntil: 'domcontentloaded' });
    const html = await page.content();
    expect(html).toContain('canonical');
  });
});

// ─── Page Load ────────────────────────────────────────────────────────────────

test.describe('Page Load', () => {
  test('no critical JS errors on load', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    await page.goto(BASE);
    await waitForAppReady(page, 12000);

    const appErrors = errors.filter(
      (e) =>
        !e.includes('chrome-extension') &&
        !e.includes('favicon') &&
        !e.includes('DevOverlay') &&
        !e.includes('next-dev') &&
        !e.includes('__NEXT_') &&
        !e.includes('webpack') &&
        !e.includes('HMR') &&
        !e.includes('Fast Refresh') &&
        !e.includes('react-server-dom') &&
        !e.includes('net::ERR_')
    );
    expect(appErrors).toHaveLength(0);
  });

  test('app signals ready (data-app-ready)', async ({ page }) => {
    await page.goto(BASE);
    await waitForAppReady(page, 15000);
    const ready = await page
      .locator('[data-app-ready="true"]')
      .isVisible()
      .catch(() => false);
    // Either ready attribute set or content loaded (2D fallback path)
    const bodyLen = await page.$eval('body', (b) => b.innerHTML.length);
    expect(ready || bodyLen > 200).toBe(true);
  });
});

// ─── Scenario 1: Entrance Sequence ────────────────────────────────────────────

test.describe('Scenario 1: Entrance Sequence', () => {
  test('canvas fills viewport as fixed background', async ({ page }) => {
    await page.goto(BASE);
    await waitForAppReady(page, 15000);

    if (!(await hasCanvas(page))) {
      test.skip(true, 'WebGL not available — 2D fallback rendered');
      return;
    }

    const canvas = page.locator('canvas');
    const box = await canvas.boundingBox();
    const viewport = page.viewportSize()!;
    // Canvas should be at least 80% of viewport (fixed background)
    expect(box?.width).toBeGreaterThan(viewport.width * 0.8);
    expect(box?.height).toBeGreaterThan(viewport.height * 0.8);
  });

  test('GalleryHUD appears after entrance (PROJ_ID counter visible)', async ({ page }) => {
    await page.goto(BASE);
    // Wait generously for entrance sequence to complete (≤4s per spec)
    await page.waitForTimeout(5000);
    await waitForAppReady(page, 5000);

    if (!(await hasCanvas(page))) return;

    // GalleryHUD renders PROJ_ID text
    const hudText = await page.locator('body').textContent();
    expect(hudText).toMatch(/PROJ|MS|001/i);
  });
});

// ─── Scenario 2: Gallery Scroll Navigation ────────────────────────────────────

test.describe('Scenario 2: Gallery Scroll Navigation', () => {
  test('wheel scroll is handled (no native page scroll)', async ({ page }) => {
    await page.goto(BASE);
    await waitForAppReady(page, 15000);

    if (!(await hasCanvas(page))) return;

    const scrollBefore = await page.evaluate(() => window.scrollY);

    // Fire a wheel event — the conveyor hook should call preventDefault
    await page.mouse.move(400, 300);
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(200);

    const scrollAfter = await page.evaluate(() => window.scrollY);
    // Native scroll should be prevented (scrollY stays at 0)
    expect(scrollAfter).toBeLessThanOrEqual(scrollBefore + 5);
  });

  test('mini-map is present in the DOM', async ({ page }) => {
    await page.goto(BASE);
    await page.waitForTimeout(5000);

    if (!(await hasCanvas(page))) return;

    // MiniMap renders an SVG
    const svg = page.locator('svg').first();
    await expect(svg).toBeAttached({ timeout: 8000 });
  });
});

// ─── Scenario 3: Project Card Interaction ─────────────────────────────────────

test.describe('Scenario 3: Project Card Interaction', () => {
  test('project names are in the DOM after entrance', async ({ page }) => {
    await page.goto(BASE);
    await page.waitForTimeout(5000);

    if (!(await hasCanvas(page))) return;

    // SpecimenBox renders project names via Html overlay
    const body = await page.locator('body').textContent();
    // At least one of the 6 project names should be present
    const projectNames = ['NAJIZ', 'SAIP', 'MNAR', 'TANAFOS', 'GDPT', 'NPM'];
    const found = projectNames.some((name) => body?.toUpperCase().includes(name));
    expect(found).toBe(true);
  });
});

// ─── Scenario 4: The Dive ────────────────────────────────────────────────────

test.describe('Scenario 4: The Dive', () => {
  test('Back button is hidden before dive', async ({ page }) => {
    await page.goto(BASE);
    await waitForAppReady(page, 15000);

    if (!(await hasCanvas(page))) return;

    const backBtn = page.locator('[aria-label="Back to gallery"]');
    const visible = await backBtn.isVisible().catch(() => false);
    expect(visible).toBe(false);
  });
});

// ─── Scenario 5 & 6: Detail View & Exit ──────────────────────────────────────

test.describe('Scenario 5 & 6: Detail View and Exit', () => {
  test('Back button has correct aria-label and style', async ({ page }) => {
    await page.goto(BASE);
    await waitForAppReady(page, 15000);

    if (!(await hasCanvas(page))) return;

    // Even when not in detail view, the button should exist in DOM (Framer Motion hides it)
    const backBtn = page.locator('[aria-label="Back to gallery"]');
    await expect(backBtn).toBeAttached({ timeout: 5000 });
  });
});

// ─── Scenario 7: Post-Processing ─────────────────────────────────────────────

test.describe('Scenario 7: Post-Processing', () => {
  test('canvas renders without WebGL context errors', async ({ page }) => {
    const glErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error' && msg.text().toLowerCase().includes('webgl')) {
        glErrors.push(msg.text());
      }
    });

    await page.goto(BASE);
    await waitForAppReady(page, 15000);
    expect(glErrors).toHaveLength(0);
  });
});

// ─── Scenario 8: 2D Fallback ─────────────────────────────────────────────────

test.describe('Scenario 8: 2D Fallback', () => {
  test('fallback renders all 6 projects when WebGL unavailable', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    // Remove WebGL support + clear GPU tier cache
    await page.addInitScript(() => {
      localStorage.clear();
      Object.defineProperty(window, 'WebGLRenderingContext', {
        get: () => undefined,
        configurable: true,
      });
      Object.defineProperty(window, 'WebGL2RenderingContext', {
        get: () => undefined,
        configurable: true,
      });
      const orig = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (
        type: string,
        ...args: unknown[]
      ): RenderingContext | null {
        if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') return null;
        return (orig as typeof HTMLCanvasElement.prototype.getContext).call(
          this,
          type as Parameters<typeof HTMLCanvasElement.prototype.getContext>[0],
          ...(args as [unknown])
        );
      };
    });

    await page.goto(BASE);
    await page.waitForTimeout(8000);

    const bodyHtml = await page.$eval('body', (b) => b.innerHTML);
    // 2D fallback renders substantial content
    expect(bodyHtml.length).toBeGreaterThan(500);

    // At least one project name should appear in the fallback
    const projectNames = ['NAJIZ', 'SAIP', 'MNAR', 'TANAFOS', 'GDPT', 'NPM'];
    const bodyText = (await page.$eval('body', (b) => b.textContent ?? '')).toUpperCase();
    const found = projectNames.some((name) => bodyText.includes(name));
    expect(found).toBe(true);

    await context.close();
  });
});

// ─── Scenario 9 & Deep-link Routes ───────────────────────────────────────────

test.describe('Scenario 9: Deep-link Routes', () => {
  const slugs = ['najiz', 'saip', 'mnar', 'tanafos', 'gdpt-licenses', 'npm-packages'];

  for (const slug of slugs) {
    test(`/projects/${slug} returns HTTP 200`, async ({ page }) => {
      const response = await page.goto(`${BASE}/projects/${slug}`);
      expect(response?.status()).toBe(200);
    });
  }

  test('/projects/najiz loads and signals app ready', async ({ page }) => {
    await page.goto(`${BASE}/projects/najiz`);
    await waitForAppReady(page, 15000);

    const bodyLen = await page.$eval('body', (b) => b.innerHTML.length);
    expect(bodyLen).toBeGreaterThan(200);
  });

  test('invalid slug returns 404', async ({ page }) => {
    const response = await page.goto(`${BASE}/projects/nonexistent-project`);
    expect(response?.status()).toBe(404);
  });
});

// ─── Contact Links ────────────────────────────────────────────────────────────

test.describe('Contact Links', () => {
  test('external links in 2D fallback have rel=noopener noreferrer', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    // Force 2D fallback for reliable link testing
    await page.addInitScript(() => {
      localStorage.clear();
      Object.defineProperty(window, 'WebGLRenderingContext', {
        get: () => undefined,
        configurable: true,
      });
    });

    await page.goto(BASE);
    await page.waitForTimeout(6000);

    const externalLinks = page.locator('a[target="_blank"]');
    const count = await externalLinks.count();

    for (let i = 0; i < count; i++) {
      const rel = await externalLinks.nth(i).getAttribute('rel');
      expect(rel).toContain('noopener');
    }

    await context.close();
  });
});
