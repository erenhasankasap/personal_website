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
    await expect(page.locator('a[href^="/blog"]')).toHaveCount(0);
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

    const education = page.locator('#cv-section');
    await expect(education).not.toContainText('TÜBİTAK');
    await expect(education).not.toContainText('Core foundations in algorithms');
    await expect(education.getByText('Computer Science Fundamentals', { exact: true })).toHaveCount(0);

    await page.getByRole('button', { name: 'Volunteer Roles' }).click();
    await expect(page.getByRole('heading', { name: 'Software Developer' })).toBeVisible();
    await expect(page.getByText('ESTIEM (European Students of Industrial Engineering and Management)')).toBeVisible();
  });

  test('ProjectCard accordion expands with keyboard and click, links to GitHub repo', async ({ page }) => {
    // Navigate to /projects
    await page.goto('/projects');

    const portfolioCard = page.locator('article').filter({ hasText: 'Personal Portfolio' });
    const notes = portfolioCard.locator('summary');
    const purpose = portfolioCard.getByText('General Purpose');
    await expect(purpose).toBeHidden();
    await notes.press('Enter');
    await expect(purpose).toBeVisible();
    await notes.click();
    await expect(purpose).toBeHidden();
    await notes.click();
    await expect(portfolioCard.getByText('My Role')).toBeVisible();

    // Verify Source Code button links directly to personal_website repository
    const sourceCodeBtn = portfolioCard.getByRole('link', { name: 'Source Code' });
    await expect(sourceCodeBtn).toBeVisible();
    await expect(sourceCodeBtn).toHaveAttribute('href', 'https://github.com/erenhasankasap/personal_website');
  });

  test('Blog pages are retired and the project list has nine entries', async ({ page }) => {
    for (const url of ['/blog', '/blog/aggoa-hybrid-optimization']) {
      expect((await page.request.get(url)).status()).toBe(404);
    }
    expect(await (await page.request.get('/sitemap.xml')).text()).not.toContain('/blog');
    await page.goto('/projects');
    await expect(page.locator('article h3')).toHaveCount(9);
    await expect(page.locator('main')).not.toContainText('React Native');
  });
});

test('Featured projects and PromptStudio resources', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('article h3 a[href^="/projects/"]')).toHaveCount(4);
  await page.goto('/projects');
  const card = page.locator('article').filter({hasText: 'PromptStudio AI'});
  for (const view of [card, page.locator('main')]) {
    await expect(view.getByRole('link', {name: 'Live Demo'})).toHaveAttribute('href', 'https://prompt-aistudio.netlify.app/');
    await expect(view.getByRole('link', {name: 'Source Code'})).toHaveAttribute('href', 'https://github.com/erenhasankasap/prompt-studio-ai');
    if (view === card) {
      await card.getByRole('link', {name: 'View Case Study'}).click();
      await expect(page).toHaveURL(/projects\/prompt-studio-ai$/);
    }
  }
});

test('Mobile scoring and search', async ({ page }) => {
  await page.setViewportSize({width: 375, height: 812});
  await page.goto('/projects/fuzzy-logic-rag-retrieval');
  await expect(page.locator('output')).toHaveText('65.91');
  await page.getByLabel('Source reliability').press('End');
  await expect(page.locator('output')).toHaveText('90.05');
  await page.goto('/projects/maze-solver');
  await page.getByRole('combobox', { name: 'Algorithm' }).selectOption('bfs');
  await page.getByRole('button', {name: 'Goal (20, 20)'}).click();
  await page.getByLabel('Cell (1, 2)', {exact:true}).click();
  await page.getByText('Run search').click();
  await expect(page.getByRole('status')).toHaveText('Path length 1');
  await page.getByText('Reset').click();
  await expect(page.getByRole('status')).toHaveText('Path length —');
});

test('Reported credit metrics are accessible by row', async ({ page }) => {
  await page.goto('/projects/credit-card-default-prediction');
  const rows = page.getByRole('row');
  await expect(rows).toHaveCount(5);
  const expected = [
    ['Accuracy','81.75%','76.60%'],
    ['Recall','35.42%','56.22%'],
    ['F1 score','46.19%','51.52%'],
    ['ROC-AUC','0.7419','0.7465'],
  ];
  for (const [index, values] of expected.entries()) {
    await expect(rows.nth(index + 1).locator('th, td')).toHaveText(values);
  }
});
