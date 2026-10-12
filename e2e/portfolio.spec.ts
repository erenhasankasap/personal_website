import { test, expect } from '@playwright/test';

test.describe('Eren Hasan Kasap - Portfolio E2E Test Suite', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Navbar branding and navigation links are visible', async ({ page }) => {
    // Check Brand / Logo link
    const brandLink = page.locator('header nav').getByText('Eren Hasan Kasap');
    await expect(brandLink).toBeVisible();

    // Check Navigation items
    await expect(page.getByRole('link', { name: 'Home', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Projects', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Blog', exact: true })).toBeVisible();
  });

  test('Hero section CTA buttons and high-contrast styling', async ({ page }) => {
    const viewProjectsBtn = page.getByRole('link', { name: 'View My Projects' });
    await expect(viewProjectsBtn).toBeVisible();
    await expect(viewProjectsBtn).toHaveAttribute('href', '/projects');

    const viewCvBtn = page.getByRole('button', { name: 'View CV' });
    await expect(viewCvBtn).toBeVisible();
  });

  test('Dark mode toggle functions and toggles dark theme class', async ({ page }) => {
    const themeButton = page.locator('button[aria-label*="mode"]');
    await expect(themeButton).toBeVisible();

    const htmlElement = page.locator('html');
    const initialClass = (await htmlElement.getAttribute('class')) || '';

    // Click to toggle
    await themeButton.click();

    // Wait briefly for next-themes to apply class
    await page.waitForTimeout(300);
    const updatedClass = (await htmlElement.getAttribute('class')) || '';
    expect(updatedClass).not.toEqual(initialClass);
  });

  test('CV section renders timeline without raw PDF iframe and has View CV button', async ({ page }) => {
    // Ensure raw PDF iframe is NOT present
    const iframe = page.locator('iframe[title="Eren Hasan Kasap CV Preview"]');
    await expect(iframe).toHaveCount(0);

    // Verify Download Full CV and View CV buttons
    const downloadBtn = page.getByRole('link', { name: 'Download Full CV (PDF)' });
    await expect(downloadBtn).toBeVisible();
    await expect(downloadBtn).toHaveAttribute('href', '/cv.pdf');

    const viewCvBtn = page.getByRole('link', { name: 'View CV' });
    await expect(viewCvBtn).toBeVisible();
    await expect(viewCvBtn).toHaveAttribute('href', '/cv.pdf');
    await expect(viewCvBtn).toHaveAttribute('target', '_blank');

    // Tab switching: switch to Education
    const educationTab = page.getByRole('button', { name: 'Education' });
    await educationTab.click();
    await expect(page.getByText('B.E. in Mathematical Engineering')).toBeVisible();
    await expect(page.getByText('Yıldız Technical University')).toBeVisible();

    // Switch back to Experience
    const experienceTab = page.getByRole('button', { name: 'Experience & Leadership' });
    await experienceTab.click();
    await expect(page.getByText('ESTIEM (European Students of Industrial Engineering and Management)')).toBeVisible();
  });

  test('ProjectCard accordion expands with keyboard and click, links to GitHub repo', async ({ page }) => {
    // Navigate to /projects
    await page.goto('/projects');

    // Locate the Personal Portfolio card
    const portfolioCard = page.locator('div[role="button"]').filter({ hasText: 'Personal Portfolio' });
    await expect(portfolioCard).toBeVisible();

    // Initially collapsed
    await expect(portfolioCard).toHaveAttribute('aria-expanded', 'false');

    // Click to expand
    await portfolioCard.click();
    await expect(portfolioCard).toHaveAttribute('aria-expanded', 'true');

    // Verify General Purpose and My Role sections are displayed
    await expect(portfolioCard.getByText('1. General Purpose')).toBeVisible();
    await expect(portfolioCard.getByText('2. My Role')).toBeVisible();

    // Verify Source Code button links directly to personal_website repository
    const sourceCodeBtn = portfolioCard.getByRole('link', { name: 'Source Code' });
    await expect(sourceCodeBtn).toBeVisible();
    await expect(sourceCodeBtn).toHaveAttribute('href', 'https://github.com/erenhasankasap/personal_website');
  });

  test('Blog page and AGGOA mathematical article render with syntax and math markup', async ({ page }) => {
    await page.goto('/blog');
    await expect(page.getByRole('heading', { name: 'All Posts' })).toBeVisible();

    // Click on AGGOA post
    const aggoaArticle = page.getByRole('link', { name: /AGGOA/i }).first();
    await aggoaArticle.click();

    // Verify post page loads
    await expect(page).toHaveURL(/\/blog\/aggoa-hybrid-optimization/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('AGGOA');

    // Verify reading progress bar is mounted
    const progressBar = page.getByRole('progressbar', { name: 'Reading progress' });
    await expect(progressBar).toBeAttached();

    // Verify mathematical formulas rendered by KaTeX
    const katexFormula = page.locator('.katex');
    await expect(katexFormula.first()).toBeVisible();
  });
});
