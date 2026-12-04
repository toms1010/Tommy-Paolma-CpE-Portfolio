import { test, expect } from './fixture';
import type { Page } from '@playwright/test';
import { APP_PATH } from '../playwright.config';

const PAGES = [
  { path: '/', name: 'Home' },
  { path: '/about', name: 'About' },
  { path: '/projects', name: 'Projects' },
  { path: '/skills', name: 'Skills' },
  { path: '/experience', name: 'Experience' },
  { path: '/achievements', name: 'Achievements' },
  { path: '/education', name: 'Education' },
  { path: '/contact', name: 'Contact' },
];

function viewportWidth(): number {
  return test.info().project.use.viewport?.width ?? 1440;
}

async function gotoPage(page: Page, path: string): Promise<void> {
  await page.goto(path);
  await page.waitForLoadState('domcontentloaded');
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = 'auto';
  });
  await page.waitForTimeout(300);
}

test.describe('Portfolio responsive suite', () => {
  test('page loads with correct title', async ({ page }) => {
    await gotoPage(page, APP_PATH);
    await expect(page).toHaveTitle(/Tommy Paolma/i);
  });

  test('all pages load without errors', async ({ page }) => {
    for (const { path, name } of PAGES) {
      await gotoPage(page, path);
      await expect(page.locator('main'), `${name} page should have main content`).toBeVisible();
      await expect(page.locator('header'), `${name} page should have header`).toBeVisible();
      await expect(page.locator('footer'), `${name} page should have footer`).toBeVisible();
    }
  });

  test('has no horizontal overflow on all pages', async ({ page }) => {
    for (const { path } of PAGES) {
      await gotoPage(page, path);
      await page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight);
      });
      await page.waitForTimeout(500);
      await page.evaluate(() => {
        window.scrollTo(0, 0);
      });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1
      );
      expect(overflow).toBe(false);
    }
  });

  test('navigation reaches every page', async ({ page }) => {
    await gotoPage(page, APP_PATH);
    const width = viewportWidth();
    const menuButton = page.getByRole('button', { name: /navigation menu/i });

    if (width < 1024) {
      await expect(menuButton).toBeVisible();
      await menuButton.click();
      await expect(menuButton).toHaveAttribute('aria-expanded', 'true');

      // Open the Portfolio accordion, then click About
      await page.getByRole('button', { name: 'Portfolio submenu' }).click();
      await page.getByRole('link', { name: /^About$/ }).click();
      await expect(page).toHaveURL(/.*\/about/);
      await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    } else {
      await expect(menuButton).toBeHidden();
      // Click Home from the desktop nav
      await page.getByRole('link', { name: /^Home$/ }).click();
      await expect(page).toHaveURL(/.*\/?$/);
      // Click Contact from the desktop nav
      await page.getByRole('link', { name: /^Contact$/ }).click();
      await expect(page).toHaveURL(/.*\/contact/);
    }
  });

  test('mobile menu toggles closed again', async ({ page }) => {
    await gotoPage(page, APP_PATH);
    test.skip(viewportWidth() >= 1024, 'mobile-only behavior');
    const menuButton = page.getByRole('button', { name: /navigation menu/i });
    await menuButton.click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    await page.getByRole('dialog').getByRole('button', { name: 'Close' }).click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });

  test('project filtering works', async ({ page }) => {
    await gotoPage(page, '/projects');
    const projects = page.locator('#projects-preview, main');
    const status = projects.locator('[role="status"]');
    await projects.getByRole('button', { name: /^Order Systems\b/ }).click();
    await expect(status).toContainText('Showing 2 of 15 projects.');
    await expect(projects.locator('article')).toHaveCount(2);
    await projects.getByRole('button', { name: /^All\b/ }).click();
    await expect(status).toContainText('Showing 15 of 15 projects.');
    await expect(projects.locator('article')).toHaveCount(15);
  });

  test('CV download points to the real PDF', async ({ page }) => {
    await gotoPage(page, '/education');
    await page.waitForTimeout(500);
    const cvLink = page.locator('a[download]').first();
    await expect(cvLink).toBeVisible();
    await expect(cvLink).toHaveAttribute('href', /Tommy-Paolma-CV\.pdf$/);
  });

  test('contact email opens the inbox of the real address', async ({ page }) => {
    await gotoPage(page, '/contact');
    const emailLink = page.locator('#contact a[href^="mailto:"], a[href^="mailto:"]').first();
    await expect(emailLink).toBeVisible();
    await expect(emailLink).toHaveAttribute('href', 'mailto:tpaolma@gmail.com');
  });

  test('featured projects show real links only', async ({ page }) => {
    await gotoPage(page, '/projects');
    await expect(
      page.getByRole('heading', { name: 'WIT Barcode Student Information System' })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Shadow Hunter' })
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: /WIT Barcode Student Information System view screenshot/i })
    ).toHaveCount(0);
    await expect(page.getByRole('link', { name: /source code on GitHub/i })).toHaveCount(0);
  });

  test('transport system case study page renders', async ({ page }) => {
    await gotoPage(page, '/projects');
    // Navigate to the transport system case study via its project card
    await page
      .getByRole('heading', { name: 'Student Transport Management System' })
      .locator('..')
      .locator('..')
      .getByRole('link', { name: /View Project/i })
      .click();
    await page.waitForURL(/.*\/projects\/student-transport/);
    const study = page.locator('main');
    await expect(study).toBeVisible();
    await expect(
      study.getByRole('heading', { name: 'Student Transport Management System', exact: true })
    ).toBeVisible({ timeout: 10000 });
    await expect(study.getByRole('link', { name: /source code/i }).first()).toHaveAttribute(
      'href',
      'https://github.com/toms1010/Transport_System_Cpp'
    );
    await expect(study.getByRole('link', { name: /Back to All Projects/i }).first()).toHaveAttribute(
      'href',
      '/projects'
    );
  });

  test('contact form validates input', async ({ page }) => {
    await gotoPage(page, '/contact');
    const form = page.locator('form').first();
    await expect(form).toBeVisible();
    // Fill name and message, leave email invalid — like the original test
    await form.locator('#cfName').fill('Juan Dela Cruz');
    await form.locator('#cfEmail').fill('not-an-email');
    await form.locator('#cfMessage').fill('Hello, I have an internship opportunity.');
    await page.evaluate(() => {
      const btn = document.querySelector<HTMLButtonElement>('form button[type="submit"]');
      btn?.click();
    });
    await expect(form.getByText('Please enter your name.')).toBeHidden();
    await expect(form.getByText('Please enter a valid email address.')).toBeVisible();
    await expect(form.getByText('Please write a message of at least 10 characters.')).toBeHidden();
  });

  test('dark/light mode toggle persists', async ({ page }) => {
    await gotoPage(page, APP_PATH);
    const toggle = page.getByRole('button', {
      name: /^Switch to (dark|light) mode$/,
    });
    await expect(toggle).toBeVisible();
    const html = page.locator('html');
    const initiallyDark = await html.evaluate((el) => el.classList.contains('dark'));
    await toggle.click();
    if (initiallyDark) {
      await expect(html).not.toHaveClass(/dark/);
      expect(await page.evaluate(() => window.localStorage.getItem('tp-theme'))).toBe('light');
    } else {
      await expect(html).toHaveClass(/dark/);
      expect(await page.evaluate(() => window.localStorage.getItem('tp-theme'))).toBe('dark');
    }
    await toggle.click();
    if (initiallyDark) {
      await expect(html).toHaveClass(/dark/);
    } else {
      await expect(html).not.toHaveClass(/dark/);
    }
  });

  test('no critical console errors on load', async ({ page }) => {
    await gotoPage(page, APP_PATH);
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    await page.waitForTimeout(1500);
    expect(errors).toEqual([]);
  });

  test('captures layout screenshot', async ({ page }) => {
    await gotoPage(page, APP_PATH);
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });
    await page.waitForTimeout(800);
    await page.evaluate(() => {
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(500);
    await page.screenshot({
      path: `screenshots/${test.info().project.name}.png`,
      fullPage: false,
    });
  });
});
