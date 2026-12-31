import fs from 'fs';
import path from 'path';
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';
import { flu, survey } from '@/data/facts';

const outDir = path.join(process.cwd(), 'out');
const publicDir = path.join(process.cwd(), 'public');

const routes = fs
  .readdirSync(outDir, { recursive: true, encoding: 'utf8' })
  .map((file) => file.split(path.sep).join('/'))
  .filter((file) => /(?:^|\/)index\.html$/.test(file) && !file.startsWith('404'))
  .map((file) => `/${file.replace(/index\.html$/, '')}`)
  .sort();

test('E2E-26 The built site contains every expected page', () => {
  expect(routes).toHaveLength(21);
});

for (const route of routes) {
  test(`E2E-27 ${route} passes the accessibility scan on desktop and phone`, async ({ page }) => {
    for (const width of [1440, 375]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .analyze();
      const summary = violations.map(
        ({ id, nodes }) => `${id}: ${nodes.slice(0, 3).map((node) => node.target.join(' ')).join(' | ')}`
      );
      expect(summary, `${route} at ${width}px`).toEqual([]);
    }
  });

  test(`E2E-28 ${route} describes its images, shows keyboard focus and fits every width`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(route);

    const undescribed = await page.locator('img').evaluateAll((images) =>
      images
        .filter((image) => !image.getAttribute('alt')?.trim() && !image.closest('button[aria-label], a[aria-label]'))
        .map((image) => image.getAttribute('src'))
    );
    expect(undescribed, 'images without a description').toEqual([]);

    const misnamed = await page.locator('a[aria-label], button[aria-label]').evaluateAll((controls) =>
      controls
        .map((control) => ({ shown: control.textContent?.trim() ?? '', spoken: control.getAttribute('aria-label') ?? '' }))
        .filter(({ shown, spoken }) => !spoken.toLowerCase().includes(shown.toLowerCase()))
    );
    expect(misnamed, 'controls whose spoken name leaves out their visible text').toEqual([]);

    await page.keyboard.press('Tab');
    const unfocused = await page.locator('a[href]:visible, button:visible').evaluateAll((controls) =>
      controls
        .filter((control) => {
          (control as HTMLElement).focus();
          const style = getComputedStyle(control);
          return style.outlineStyle === 'none' || parseFloat(style.outlineWidth) < 2;
        })
        .map((control) => control.textContent?.trim())
    );
    expect(unfocused, 'controls without a visible focus outline').toEqual([]);

    for (const width of [320, 375, 768, 1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

test('E2E-29 Every page has its own title and description, and every internal link and anchor resolves', async ({ page }) => {
  test.setTimeout(90000);
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();
  const anchors = new Map<string, string[]>();
  const links: { from: string; to: string }[] = [];

  for (const route of routes) {
    await page.goto(route);
    const title = await page.title();
    const description = (await page.locator('meta[name="description"]').getAttribute('content')) ?? '';
    expect(title, route).toMatch(/Amir Mujahid/);
    expect(description.length, `description on ${route}`).toBeGreaterThan(40);
    expect(titles.get(title), `title of ${route} is already used`).toBeUndefined();
    expect(descriptions.get(description), `description of ${route} is already used`).toBeUndefined();
    titles.set(title, route);
    descriptions.set(description, route);
    anchors.set(route, await page.locator('[id]').evaluateAll((elements) => elements.map((element) => element.id)));
    const hrefs = await page
      .locator('a[href^="/"], a[href^="#"]')
      .evaluateAll((elements) => elements.map((element) => element.getAttribute('href') ?? ''));
    links.push(...hrefs.map((href) => ({ from: route, to: href.startsWith('#') ? `${route}${href}` : href })));
  }

  for (const { from, to } of links) {
    const [target, anchor] = to.split('#');
    if (fs.existsSync(path.join(outDir, target)) && !target.endsWith('/')) continue;
    expect(routes, `broken link on ${from}: ${to}`).toContain(target);
    if (anchor) expect(anchors.get(target), `missing anchor on ${from}: ${to}`).toContain(anchor);
  }
});

test('E2E-30 Navigation names match the heading of the page they open', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const entries = await page
    .getByRole('navigation', { name: 'Primary navigation' })
    .getByRole('link')
    .evaluateAll((links) => links.map((link) => ({ name: link.textContent, href: link.getAttribute('href') ?? '' })));
  expect(entries).toHaveLength(10);
  for (const { name, href } of entries.filter((entry) => entry.href !== '/')) {
    await page.goto(href);
    await expect(page.getByRole('heading', { level: 1 }), href).toHaveText(name ?? '');
    await expect(page, href).toHaveTitle(new RegExp((name ?? '').split(' & ')[0]));
  }
});

test('E2E-31 The built site and its public files hold no private details', () => {
  const privateDetails = [
    /(?:\+?60|\b0)[\s-]?1\d[\s-]\d{3,4}[\s-]?\d{4}\b/,
    /\+601\d{8,9}\b/,
    /[\w.+-]+@(?:gmail|yahoo|hotmail|outlook)\./i,
    /\bA\d{2}[A-Z]{2}\d{4}\b/,
    /AIza[0-9A-Za-z_-]{30,}/,
  ];
  for (const root of [outDir, publicDir]) {
    const files = fs
      .readdirSync(root, { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.(?:html|txt|md|json|svg|csv|xml|js)$/.test(file));
    for (const file of files) {
      const content = fs.readFileSync(path.join(root, file), 'utf8');
      for (const pattern of privateDetails) {
        expect(pattern.test(content), `${pattern} found in ${file}`).toBe(false);
      }
    }
  }
});

test('E2E-32 Charts of the same fact draw the same numbers on every page', async ({ page }) => {
  const fluPeaks = [flu.googlePercent, flu.officialPercent];
  const numbers = (selector: string, attribute: string) =>
    page
      .locator(selector)
      .evaluateAll((marks, name) => marks.map((mark) => Number(mark.getAttribute(name))), attribute);

  await page.goto('/journey/');
  expect(await numbers('[data-rate]', 'data-rate')).toEqual(fluPeaks);

  await page.goto('/case-studies/');
  expect(await numbers('[data-percent]', 'data-percent')).toEqual(fluPeaks);

  await page.goto('/summary/');
  expect(await numbers('[data-flu]', 'data-flu')).toEqual(fluPeaks);
  await expect(page.locator('[data-real="true"]')).toHaveCount(survey.students + survey.interviews);
  await expect(page.locator('[data-real="false"]')).toHaveCount(survey.simulatedAnswers);

  await page.goto('/reflection/');
  await expect(page.locator('[data-response="real"]')).toHaveCount(survey.students + survey.interviews);
  await expect(page.locator('[data-response="simulated"]')).toHaveCount(survey.simulatedAnswers);

  await page.goto('/design-thinking/');
  await expect(page.locator('[data-answer]')).toHaveCount(survey.students);
  await expect(page.locator('[data-answer="Often"], [data-answer="Sometimes"]')).toHaveCount(survey.unequalWorkload);
  await expect(page.locator('[data-response="simulated"]')).toHaveCount(survey.simulatedAnswers);
});
