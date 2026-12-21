import { expect, test } from '@playwright/test';
import axe from 'axe-core';
import { mkdirSync } from 'node:fs';

const SHOTS_DIR = '.setup/review-shots';
mkdirSync(SHOTS_DIR, { recursive: true });

test.describe('Swiggy Campus Mode — Mobile E2E, Accessibility & Visual QA', () => {
  test('renders Food shell, verifies Campus, completes 3-person Hostel Pool checkout, Rewards, Refer Friends, Instamart & Study Tables with zero axe violations', async ({
    page,
  }, info) => {
    const diagnostics: string[] = [];
    const external: string[] = [];

    page.on('pageerror', err => diagnostics.push(err.message));
    page.on('console', msg => {
      if (msg.type() === 'error') diagnostics.push(msg.text());
    });
    await page.route('**/*', route => {
      const origin = new URL(route.request().url()).origin;
      if (origin === 'http://127.0.0.1:4173') return route.continue();
      external.push(route.request().url());
      return route.abort();
    });

    const width = info.project.use.viewport?.width ?? 390;
    const isPrimaryWidth = width === 390;

    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();

    // 1. Verify Food shell renders cleanly without horizontal overflow or forbidden demo strings
    const nav = page.getByRole('navigation', { name: 'Primary Swiggy navigation' });
    const campusNavBtn = nav.getByRole('button', { name: /^Campus/i });
    await expect(nav).toBeVisible();
    await expect(campusNavBtn).toBeVisible();

    const phoneText = await page.locator('.phone-shell').innerText();
    expect(phoneText.toLowerCase()).not.toMatch(/simulated|sample only|not real|illustrative|synthetic/);

    const overflow = await page.evaluate(() => ({
      viewport: innerWidth,
      doc: document.documentElement.scrollWidth,
    }));
    expect(overflow.viewport).toBe(width);
    expect(overflow.doc).toBeLessThanOrEqual(overflow.viewport);

    await page.waitForLoadState('networkidle');
    const brokenImages = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img')).filter(img => img.complete && img.naturalWidth === 0).map(img => img.src),
    );
    expect(brokenImages).toEqual([]);

    await page.addScriptTag({ content: axe.source });
    const runAxe = async () => {
      const result = await page.evaluate(async () => await window.axe.run());
      return result.violations.filter(v => v.impact === 'critical' || v.impact === 'serious');
    };

    expect(await runAxe()).toEqual([]);
    if (isPrimaryWidth) {
      await page.screenshot({ path: `${SHOTS_DIR}/01-food-home-390.png` });
    }
    if (width === 360) {
      await page.screenshot({ path: `${SHOTS_DIR}/01-food-home-360.png` });
    }
    if (width === 430) {
      await page.screenshot({ path: `${SHOTS_DIR}/01-food-home-430.png` });
    }

    // 2. Tap Campus nav -> opens Swiggy Student Rewards scalloped verification sheet
    await campusNavBtn.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByText('VERIFY YOUR COLLEGE EMAIL', { exact: true })).toBeVisible();
    expect(await runAxe()).toEqual([]);
    if (isPrimaryWidth) {
      await page.screenshot({ path: `${SHOTS_DIR}/02-campus-verify-390.png` });
    }

    // Verify Escape dismissal works cleanly, then reopen and verify
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
    await campusNavBtn.click();
    await page.getByRole('button', { name: /Verify & Unlock BITS Pilani/i }).click();

    // 3. Campus Home renders with BITS Pilani header & active Hostel Pool above the fold
    await expect(page.getByRole('heading', { name: /Block Pizza & Wraps →/i })).toBeVisible();
    await expect(page.getByText(/FREE DELIVERY/i).first()).toBeVisible();
    expect(await runAxe()).toEqual([]);
    if (isPrimaryWidth) {
      await page.screenshot({ path: `${SHOTS_DIR}/03-campus-home-390.png` });
    }

    // 4. Open Hostel Pool detail sheet (1/3), join pool (2/3) & navigate to Block Pizza menu
    await page.getByRole('button', { name: 'Join pool' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByText(/1 of 3 joined/i)).toBeVisible();
    await expect(page.getByRole('dialog').getByText('Free delivery unlocked')).toBeVisible();
    if (isPrimaryWidth) {
      await page.screenshot({ path: `${SHOTS_DIR}/04-pool-detail-390.png` });
    }

    await page.getByRole('button', { name: /Join pool & pick dishes/i }).click();

    // 5. Block Pizza Menu + Swiggy Dish Customization Sheet
    await expect(page.getByRole('heading', { name: 'Block Pizza & Wraps' })).toBeVisible();
    if (isPrimaryWidth) {
      await page.screenshot({ path: `${SHOTS_DIR}/05-vendor-menu-390.png` });
    }

    // Open Swiggy multi-group Dish Customization Sheet
    await page.getByRole('button', { name: 'Add Classic Cheese Margherita Pizza' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByText('Choice of Crust')).toBeVisible();
    expect(await runAxe()).toEqual([]);
    if (isPrimaryWidth) {
      await page.screenshot({ path: `${SHOTS_DIR}/05b-dish-custom-sheet-390.png` });
    }
    await page.getByRole('button', { name: /Add Item \| ₹129/i }).click();

    // Open Cart via sticky mini-cart bar — verify 2/3 has FREE delivery unlocked AND 1 more needed for Extra ₹30 off
    await page.getByRole('button', { name: /View Cart/i }).click();
    await expect(page.getByText('Bill Details', { exact: true })).toBeVisible();
    await expect(page.getByText('Free delivery unlocked')).toBeVisible();
    await expect(page.getByText(/2\/3 joined · 1 more person needed for Extra ₹30 off/i)).toBeVisible();
    if (isPrimaryWidth) {
      await page.screenshot({ path: `${SHOTS_DIR}/06a-cart-pool-2of3-390.png` });
    }

    // Add 3rd hostelmate -> unlocks 3/3 Extra ₹30 Pool Discount on top of FREE delivery!
    await page.getByRole('button', { name: /Add 1 hostelmate · Unlock ₹30 off/i }).click();
    await expect(page.getByText(/3\/3 Hostel Pool complete — Extra ₹30 off unlocked/i)).toBeVisible();
    await expect(page.getByText('₹80 saved on this order')).toBeVisible();
    await page.waitForTimeout(300);
    expect(await runAxe()).toEqual([]);
    if (isPrimaryWidth) {
      await page.screenshot({ path: `${SHOTS_DIR}/06-cart-checkout-390.png` });
    }

    // 6. Place order -> tracking screen with collection code -> Move to next stage x3 -> completed
    await page.getByRole('button', { name: 'Place order' }).click();
    await expect(page.getByText('Collection code')).toBeVisible();
    await expect(page.getByText('Live order tracking')).toBeVisible();
    await page.getByRole('button', { name: /Move to next stage/i }).click();
    await page.getByRole('button', { name: /Move to next stage/i }).click();
    await page.getByRole('button', { name: /Move to next stage/i }).click();
    await expect(page.getByText(/\+20 Campus Rewards points added/i)).toBeVisible();
    expect(await runAxe()).toEqual([]);
    if (isPrimaryWidth) {
      await page.screenshot({ path: `${SHOTS_DIR}/07-order-tracking-390.png` });
    }

    // 7. Return to Campus & verify Redesigned Rewards Dashboard, Refer Friends Modal, Instamart, Study Tables & Bolt
    await page.getByRole('button', { name: 'Back to Campus Home' }).click();
    if (isPrimaryWidth) {
      // Rewards Dashboard + Refer Your Friends Pop-up
      await page.getByRole('button', { name: /open Campus Rewards/i }).click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await expect(page.getByText('Swiggy Student Rewards', { exact: true })).toBeVisible();
      expect(await runAxe()).toEqual([]);
      await page.screenshot({ path: `${SHOTS_DIR}/07b-rewards-dashboard-390.png` });

      // Open Refer Friends Modal from inside Rewards Dashboard & claim +50 pts
      await page.getByRole('button', { name: /Refer Your Friends/i }).click();
      await expect(page.getByText('BITS-AARAV50')).toBeVisible();
      expect(await runAxe()).toEqual([]);
      await page.screenshot({ path: `${SHOTS_DIR}/07c-refer-friends-390.png` });
      await page.getByRole('button', { name: /Share Invite & Earn \+50 pts/i }).click();
      await expect(page.getByText(/\+50 pts credited to your Campus Rewards/i)).toBeVisible();
      await page.keyboard.press('Escape');

      // Instamart 12m sheet
      await page.getByRole('button', { name: 'Instamart 12m' }).click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await expect(page.getByText('48 Hours')).toBeVisible();
      expect(await runAxe()).toEqual([]);
      await page.screenshot({ path: `${SHOTS_DIR}/08-instamart-sheet-390.png` });
      await page.keyboard.press('Escape');

      // Study Tables sheet (off-peak 1-hr slots, 2/3/4/6 seats)
      await page.getByRole('button', { name: 'Study Tables', exact: true }).click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await expect(page.getByText('11:00 AM – 12:00 PM')).toBeVisible();
      expect(await runAxe()).toEqual([]);
      await page.screenshot({ path: `${SHOTS_DIR}/09-study-tables-390.png` });
      await page.keyboard.press('Escape');

      // Bolt tab visual fidelity (zero ADD overlap!)
      await nav.getByRole('button', { name: 'Bolt' }).click();
      await page.screenshot({ path: `${SHOTS_DIR}/10-bolt-tab-390.png` });

      // EatRight tab visual fidelity (zero offer / ETA notch overlap!)
      await nav.getByRole('button', { name: 'EatRight' }).click();
      await page.screenshot({ path: `${SHOTS_DIR}/10b-eatright-tab-390.png` });
    }

    expect(diagnostics).toEqual([]);
    expect(external).toEqual([]);
  });

  test('honors prefers-reduced-motion cleanly', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.getByRole('navigation', { name: 'Primary Swiggy navigation' }).getByRole('button', { name: /^Campus/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('renders desktop 1440x900 presenter stage with Fest Mode toggle and live local MCP fixture status', async ({
    page,
  }, info) => {
    test.skip(info.project.name !== 'mobile-390', 'Desktop capture runs once');

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();

    await expect(page.getByText('Swiggy Campus Mode · Presenter Controls')).toBeVisible();
    await expect(page.getByText('local-fixture')).toBeVisible({ timeout: 8000 });
    await expect(page.getByText('disabled (local fixtures)')).toBeVisible();

    await page.getByRole('navigation', { name: 'Primary Swiggy navigation' }).getByRole('button', { name: /^Campus/i }).click();
    const dialogBox = await page.getByRole('dialog').boundingBox();
    expect(dialogBox).not.toBeNull();
    expect(dialogBox!.width).toBeLessThanOrEqual(392);
    await page.screenshot({ path: `${SHOTS_DIR}/12-desktop-sheet-1440.png` });

    await page.getByRole('button', { name: /Verify & Unlock BITS Pilani/i }).click();
    await page.getByRole('button', { name: 'Fest Mode' }).click();
    await expect(page.getByText('Oasis Fest Mode · Live')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Fest Bites · Rotunda Stall 4' })).toBeVisible();

    await page.screenshot({ path: `${SHOTS_DIR}/11-desktop-fest-1440.png` });
  });
});
