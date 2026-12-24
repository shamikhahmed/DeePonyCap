// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('DeePonyCap smoke', () => {
  test('loads shell without fatal errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('body')).toBeVisible();
    await page.waitForTimeout(800);
    const fatal = errors.filter(e => !/serviceWorker|ResizeObserver|favicon/i.test(e));
    expect(fatal).toEqual([]);
  });

  test('manifest link present', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('link[rel="manifest"]')).toHaveCount(1);
  });

  test('demo mode loads collection and wishlist', async ({ page }) => {
    await page.goto('/?demo=1');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForFunction(() => document.getElementById('app')?.style.display === 'flex', { timeout: 15000 });
    await expect(page.locator('#demoBanner')).toBeVisible();
    await page.locator('#cap-nav-sidebar .cap-side-btn[data-tab="logs"], nav.nav .nav-btn[data-tab="logs"]').first().click();
    await expect(page.locator('#tab-logs.on')).toBeVisible();
    await page.locator('.log-chips .chip').filter({ hasText: /Dawn Line|Series|Promo/i }).first().click();
    await expect(page.locator('#tab-logs .log-table').first()).toBeVisible({ timeout: 8000 });
    await page.locator('#cap-nav-sidebar .cap-side-btn[data-tab="wishlist"], nav.nav .nav-btn[data-tab="wishlist"]').first().click();
    await expect(page.locator('#tab-wishlist').getByText(/Must Have|on your list/i).first()).toBeVisible({ timeout: 8000 });
  });

  test('settings shows privacy and parent lock', async ({ page }) => {
    await page.goto('/?demo=1');
    await page.waitForFunction(() => document.getElementById('app')?.style.display === 'flex', { timeout: 15000 });
    await page.getByRole('button', { name: 'Settings' }).click();
    await expect(page.locator('#tab-settings.on')).toBeVisible();
    await expect(page.getByText('Parent Lock', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: /Privacy Policy/i })).toHaveAttribute('href', 'privacy.html');
    await expect(page.getByText(/On-device only|independent collection tracker/i).first()).toBeVisible();
  });

  test('add pony sheet shows camera and gallery options', async ({ page }) => {
    await page.goto('/?demo=1');
    await page.waitForFunction(() => document.getElementById('app')?.style.display === 'flex', { timeout: 15000 });
    // 3.10 HIG: Add lives in the top bar (no floating action button)
    await page.locator('button.app-add-btn[aria-label="Add pony"]').click();
    await expect(page.locator('#sheet.on')).toBeVisible({ timeout: 5000 });
    await expect(page.getByRole('button', { name: /Camera/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Gallery/i })).toBeVisible();
  });

  test('accessories gallery loads', async ({ page }) => {
    await page.goto('/?demo=1');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForFunction(() => document.getElementById('app')?.style.display === 'flex', { timeout: 15000 });
    await page.locator('#cap-nav-sidebar .cap-side-btn[data-tab="accessories"], nav.nav .nav-btn[data-tab="accessories"]').first().click();
    await expect(page.locator('#tab-accessories.on')).toBeVisible();
    await expect(page.getByRole('heading', { name: /Extras & Playsets/i })).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('button', { name: /Add Accessory/i })).toBeVisible();
  });

  test('privacy policy page is valid', async ({ page }) => {
    await page.goto('/privacy.html');
    await expect(page.getByRole('heading', { name: /DeePonyCap privacy|Privacy Policy/i })).toBeVisible();
    await expect(page.getByText(/Nothing/i).first()).toBeVisible();
    await expect(page.getByText(/VaultCap|LedgerCap/i)).toHaveCount(0);
  });

  test('demo boot: no vibrate-before-activation; decorative stars ≥16px', async ({ page }) => {
    const errors = [];
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    await page.goto('/?demo=1');
    await page.waitForFunction(() => window.__APP_READY__ === true, { timeout: 15000 });
    await page.waitForTimeout(1200);
    const vibrateBlocked = errors.filter((e) => /navigator\.vibrate|user hasn't tapped/i.test(e));
    expect(vibrateBlocked).toEqual([]);
    const starMetrics = await page.evaluate(() => {
      const stars = [...document.querySelectorAll('.star')];
      return {
        count: stars.length,
        minPx: stars.length
          ? Math.min(...stars.map((el) => parseFloat(getComputedStyle(el).fontSize)))
          : 0,
        ariaHidden: stars.every((el) => el.getAttribute('aria-hidden') === 'true'),
      };
    });
    expect(starMetrics.count).toBeGreaterThan(0);
    expect(starMetrics.minPx).toBeGreaterThanOrEqual(16);
    expect(starMetrics.ariaHidden).toBe(true);
  });
});
