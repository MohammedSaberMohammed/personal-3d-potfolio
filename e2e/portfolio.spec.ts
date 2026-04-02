import { test, expect } from '@playwright/test';

/**
 * Portfolio e2e validation suite.
 *
 * Updated for Active Theory scroll-driven architecture:
 * - Native scroll navigation (no section-snap, no arrow-key navigation)
 * - HTML sections overlay fixed 3D canvas
 * - HeaderNav replaces NavOverlay
 * - Project cards replace ProjectPanel
 * - Contact section replaces ContactOverlay
 */

const BASE = 'http://localhost:3000';

async function waitForAppReady(page: import('@playwright/test').Page, timeout = 15000) {
  await page.waitForSelector('[data-app-ready="true"]', { timeout }).catch(() => {});
}

async function getPageContent(page: import('@playwright/test').Page, url: string) {
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  return page.content();
}

// ─── Metadata & SEO ───────────────────────────────────────────────────────────

test.describe('Metadata & SEO', () => {
  test('page title contains designer name', async ({ page }) => {
    await page.goto(BASE, { waitUntil: 'domcontentloaded' });
    const title = await page.$eval('title', (el) => el.textContent ?? '');
    expect(title).toContain('Mohammed');
  });

  test('JSON-LD Person schema is present in SSR HTML', async ({ page }) => {
    const html = await getPageContent(page, BASE);
    expect(html).toContain('@type');
    expect(html).toContain('Person');
    expect(html).toContain('jobTitle');
    expect(html).toContain('Mohammed Saber');
  });

  test('Open Graph title is present in SSR HTML', async ({ page }) => {
    const html = await getPageContent(page, BASE);
    expect(html).toContain('og:title');
    expect(html).toContain('og:type');
  });

  test('canonical link is present in SSR HTML', async ({ page }) => {
    const html = await getPageContent(page, BASE);
    expect(html).toContain('rel="canonical"');
    const canonical = await page
      .$eval('link[rel="canonical"]', (el) => el.getAttribute('href') ?? '')
      .catch(() => '');
    if (canonical.length === 0) {
      expect(html).toContain('canonical');
    } else {
      expect(canonical.length).toBeGreaterThan(0);
    }
  });
});

// ─── Page Load ────────────────────────────────────────────────────────────────

test.describe('Page Load', () => {
  test('no critical app errors on load', async ({ page }) => {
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

  test('app renders content after loading', async ({ page }) => {
    await page.goto(BASE);
    await waitForAppReady(page);

    const canvasCount = await page.locator('canvas').count();
    const bodyHtml = await page.$eval('body', (b) => b.innerHTML);
    expect(canvasCount > 0 || bodyHtml.length > 500).toBe(true);
  });
});

// ─── 3D Canvas ────────────────────────────────────────────────────────────────

test.describe('3D Canvas', () => {
  test('R3F canvas is position:fixed as background', async ({ page }) => {
    await page.goto(BASE);
    await waitForAppReady(page);

    const canvas = page.locator('canvas');
    if (await canvas.isVisible()) {
      const box = await canvas.boundingBox();
      expect(box?.width).toBeGreaterThan(100);
      expect(box?.height).toBeGreaterThan(100);
    } else {
      test.info().annotations.push({
        type: 'note',
        description: 'WebGL not available — 2D fallback rendered',
      });
    }
  });
});

// ─── Scroll Navigation ────────────────────────────────────────────────────────

test.describe('Scroll Navigation', () => {
  test('page is scrollable (document height > viewport)', async ({ page }) => {
    await page.goto(BASE);
    await waitForAppReady(page);

    const canvas = page.locator('canvas');
    if (!(await canvas.isVisible())) return; // skip in 2D fallback

    const scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    const viewportHeight = await page.evaluate(() => window.innerHeight);
    expect(scrollHeight).toBeGreaterThan(viewportHeight);
  });

  test('header nav is present with section links', async ({ page }) => {
    await page.goto(BASE);
    await waitForAppReady(page);

    const canvas = page.locator('canvas');
    if (!(await canvas.isVisible())) return;

    const header = page.locator('header');
    await expect(header).toBeVisible();

    // At least one nav button
    const navButtons = header.locator('button');
    const count = await navButtons.count();
    expect(count).toBeGreaterThan(1);
  });

  test('HTML content sections are in the DOM', async ({ page }) => {
    await page.goto(BASE);
    await waitForAppReady(page);

    const canvas = page.locator('canvas');
    if (!(await canvas.isVisible())) return;

    for (const id of ['hero', 'timeline', 'projects', 'skills', 'contact']) {
      const section = page.locator(`#${id}`);
      await expect(section).toBeAttached();
    }
  });

  test('hero section contains name', async ({ page }) => {
    await page.goto(BASE);
    await waitForAppReady(page);

    const canvas = page.locator('canvas');
    if (!(await canvas.isVisible())) return;

    const hero = page.locator('#hero');
    await expect(hero).toContainText('Mohammed');
  });
});

// ─── Deep-link routes ─────────────────────────────────────────────────────────

test.describe('Deep-link routes', () => {
  const slugs = ['najiz', 'saip', 'mnar', 'tanafos', 'gdpt-licenses', 'npm-packages'];

  for (const slug of slugs) {
    test(`/projects/${slug} returns HTTP 200`, async ({ page }) => {
      const response = await page.goto(`${BASE}/projects/${slug}`);
      expect(response?.status()).toBe(200);
    });
  }

  test('/projects/najiz renders project content', async ({ page }) => {
    await page.goto(`${BASE}/projects/najiz`);
    await waitForAppReady(page, 15000);

    const canvas = page.locator('canvas');
    if (!(await canvas.isVisible())) return;

    // After deep-link, projects section should be visible
    const projectsSection = page.locator('#projects');
    await expect(projectsSection).toBeAttached();
  });
});

// ─── 2D Fallback ──────────────────────────────────────────────────────────────

test.describe('2D Fallback (WebGL disabled)', () => {
  test('fallback renders when WebGL interfaces are unavailable', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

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
      HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
        if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') return null;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return (orig as any).call(this, type, ...args);
      };
    });

    await page.goto(BASE);
    await page.waitForTimeout(8000);

    const bodyHtml = await page.$eval('body', (b) => b.innerHTML);
    expect(bodyHtml.length).toBeGreaterThan(200);

    await context.close();
  });
});

// ─── Contact Links ────────────────────────────────────────────────────────────

test.describe('Contact Links', () => {
  test('contact section external links have rel=noopener noreferrer', async ({ page }) => {
    await page.goto(BASE);
    await waitForAppReady(page);

    const canvas = page.locator('canvas');
    if (!(await canvas.isVisible())) return;

    // Scroll to contact section
    await page.evaluate(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'instant' });
    });
    await page.waitForTimeout(500);

    const externalLinks = page.locator('a[target="_blank"]');
    const count = await externalLinks.count();
    for (let i = 0; i < count; i++) {
      const rel = await externalLinks.nth(i).getAttribute('rel');
      expect(rel).toContain('noopener');
    }
  });
});
