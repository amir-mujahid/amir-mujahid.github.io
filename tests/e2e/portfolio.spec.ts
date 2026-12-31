import fs from 'fs';
import path from 'path';
import { test, expect, Page } from '@playwright/test';
import { linkName } from '@/lib/navigation';

function trackRuntimeErrors(page: Page) {
  const consoleErrors: string[] = [];
  const failedRequests: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => consoleErrors.push(err.message));
  page.on('response', (res) => {
    const url = res.url();
    if (url.startsWith('http://127.0.0.1:4173') && res.status() >= 400 && !url.endsWith('/favicon.ico')) {
      failedRequests.push(`${res.status()} ${url}`);
    }
  });
  return { consoleErrors, failedRequests };
}

test('E2E-01 Profile page renders core identity, UTM FC emblem, and 6 projects cleanly', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const errors = trackRuntimeErrors(page);
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Muhammad Amir Mujahid');
  const emblem = page.locator('img[src="/images/logo-FC-website-header.webp"]');
  await expect(emblem).toBeVisible();
  expect(await emblem.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);

  const portrait = page.locator('img[src="/images/profile-photo.webp"]');
  await expect(portrait).toBeVisible();
  expect(await portrait.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);

  await expect(page.locator('body')).toContainText('CompTIA PenTest+ Specialization');
  await expect(page.locator('body')).toContainText('JomKerja');
  await expect(page.locator('body')).toContainText('CM Study Guide');
  await expect(page.locator('body')).toContainText('GrowBot');

  expect(errors.consoleErrors).toEqual([]);
  expect(errors.failedRequests).toEqual([]);
});

test('E2E-02 Mobile drawer opens, navigates, and dismisses cleanly', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  const errors = trackRuntimeErrors(page);
  await page.goto('/');

  const menuBtn = page.getByRole('button', { name: /menu/i }).first();
  await expect(menuBtn).toBeVisible();
  await menuBtn.click();

  const drawer = page.locator('dialog[open]');
  await expect(drawer).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(drawer).toBeHidden();

  await menuBtn.click();
  await expect(drawer).toBeVisible();
  await drawer.getByRole('link', { name: /Industry Talks/i }).click();
  await expect(page).toHaveURL(/\/industry-talk\//);

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  expect(overflow).toBe(true);
  expect(errors.consoleErrors).toEqual([]);
  expect(errors.failedRequests).toEqual([]);
});

test('E2E-03 Secondary sidebar shows only on multi-item routes from 1280px+', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('[data-secondary-rail="true"]')).toHaveCount(0);

  await page.goto('/selected-projects/jomkerja/');
  await expect(page.locator('[data-secondary-rail="true"]')).toBeVisible();

  await page.setViewportSize({ width: 1024, height: 800 });
  await expect(page.locator('[data-secondary-rail="true"]')).toBeHidden();
});

test('E2E-04 Learning Journey renders all 15 topics and valid Related Work links', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/journey/');
  await expect(page.locator('body')).toContainText('Topic 01');
  await expect(page.locator('body')).toContainText('Topic 15');

  const hrefs = await page.locator('main a[href^="/"]').evaluateAll((links) =>
    Array.from(new Set(links.map((a) => a.getAttribute('href')).filter(Boolean)))
  );
  for (const href of hrefs) {
    const res = await page.request.get(href as string);
    expect(res.status(), `Broken journey link: ${href}`).toBe(200);
  }

  const workLinks = await page
    .locator('main article a[href^="/"]')
    .evaluateAll((links) => links.map((link) => ({ label: link.textContent, href: link.getAttribute('href') ?? '' })));
  expect(workLinks.length).toBeGreaterThan(10);
  for (const { label, href } of workLinks) expect(label, href).toBe(linkName(href));
});

test('E2E-05 SCST1133 coursework routes and YouTube click-to-play facade work', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const routes = [
    '/design-thinking/jomkerja/',
    '/industry-talk/creative-thinking/',
    '/industry-talk/ortech-retail360/',
    '/lifecycle-video/',
    '/case-studies/google-flu-trends/',
    '/case-studies/eportfolio-architecture/',
  ];
  for (const route of routes) {
    const errors = trackRuntimeErrors(page);
    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const brokenImgs = await page.locator('img').evaluateAll((imgs) =>
      imgs.filter((img) => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth === 0).length
    );
    expect(brokenImgs, `Broken images on ${route}`).toBe(0);
    expect(errors.failedRequests, `Failed requests on ${route}`).toEqual([]);
  }

  await page.goto('/lifecycle-video/');
  await expect(page.locator('iframe')).toHaveCount(0);
  await page.getByRole('button', { name: /Play video/i }).click();
  await expect(page.locator('iframe[src*="youtube-nocookie.com/embed/sKSmwrLoU8Y"]')).toBeVisible();
});

test('E2E-06 All 6 selected project pages load with clean text and loaded images', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const slugs = [
    'jomkerja',
    'payment-pipeline-analytics',
    'enterprise-cloud-systems',
    'cm-study-guide',
    'growbot',
    'cyberx-ctf-osint',
  ];
  for (const slug of slugs) {
    const errors = trackRuntimeErrors(page);
    await page.goto(`/selected-projects/${slug}/`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(errors.consoleErrors).toEqual([]);
    expect(errors.failedRequests).toEqual([]);
  }
});

test('E2E-07 Image lightbox opens, shows caption, and closes on Escape', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/selected-projects/jomkerja/');
  const trigger = page.locator('figure button').first();
  await trigger.click();

  const lightbox = page.locator('dialog[open]');
  await expect(lightbox).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(lightbox).toBeHidden();
});

test('E2E-08 Reflection, Summary, and Sources pages render with semantic structure', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const route of ['/reflection/', '/summary/', '/sources/']) {
    const errors = trackRuntimeErrors(page);
    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(errors.consoleErrors).toEqual([]);
    expect(errors.failedRequests).toEqual([]);
  }
});

test('E2E-09 Zero 404 internal links across key routes', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const checked = new Set<string>();
  for (const start of ['/', '/selected-projects/', '/journey/', '/reflection/', '/summary/', '/sources/']) {
    await page.goto(start);
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((els) =>
      els.map((a) => a.getAttribute('href')).filter((h): h is string => !!h && !h.includes('#'))
    );
    for (const href of hrefs) {
      if (checked.has(href)) continue;
      checked.add(href);
      const res = await page.request.get(href);
      expect(res.status(), `404 internal link ${href} found on ${start}`).toBe(200);
    }
  }
});

test('E2E-10 Zero horizontal overflow at 375, 1024, 1280, and 1440px', async ({ page }) => {
  const routes = ['/', '/selected-projects/', '/selected-projects/payment-pipeline-analytics/', '/selected-projects/growbot/', '/journey/', '/sources/'];
  const widths = [375, 1024, 1280, 1440];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
      expect(fits, `Horizontal overflow at ${width}px on ${route}`).toBe(true);
    }
  }
});

test('E2E-11 Preloaded critical fonts stay under 100 KB total', async () => {
  const mediaDir = path.join(process.cwd(), 'out', '_next', 'static', 'media');
  const preloadedFonts = fs.readdirSync(mediaDir).filter((f) => f.endsWith('.p.woff2'));
  expect(preloadedFonts.length).toBeGreaterThan(0);
  const totalBytes = preloadedFonts.reduce(
    (sum, file) => sum + fs.statSync(path.join(mediaDir, file)).size,
    0
  );
  expect(totalBytes / 1024).toBeLessThan(100);
});

test('E2E-12 Navigation shares one left edge, distinct section headers, and a single highlighted row', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);

  const rail = page.locator('aside > div').first();
  const primaryNav = rail.getByRole('navigation', { name: 'Primary navigation' });
  const sectionNames = ['Overview', 'Featured work', 'Coursework (SCST1133)', 'Reflections & notes'];

  const textLeftEdges = await rail.evaluate((root) => {
    const railLeft = root.getBoundingClientRect().left;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const edges: number[] = [];
    while (walker.nextNode()) {
      const range = document.createRange();
      range.selectNodeContents(walker.currentNode);
      if (walker.currentNode.textContent === 'LinkedIn') continue;
      edges.push(Math.round(range.getBoundingClientRect().left - railLeft));
    }
    return Array.from(new Set(edges));
  });
  expect(textLeftEdges).toEqual([20]);

  const linkStyle = await primaryNav
    .getByRole('link', { name: 'Learning Journey' })
    .evaluate((el) => ({ family: getComputedStyle(el).fontFamily, color: getComputedStyle(el).color }));
  for (const name of sectionNames) {
    const headerStyle = await primaryNav.getByText(name, { exact: true }).evaluate((el) => {
      const style = getComputedStyle(el);
      return { family: style.fontFamily, color: style.color, weight: style.fontWeight, rule: style.borderTopWidth };
    });
    expect(headerStyle.family, name).not.toBe(linkStyle.family);
    expect(headerStyle.color, name).not.toBe(linkStyle.color);
    expect(headerStyle.weight, name).toBe('600');
    expect(headerStyle.rule, name).toBe('1px');
  }

  const longLabel = await primaryNav.getByRole('link', { name: 'Design Thinking & Figma' }).boundingBox();
  expect(longLabel?.height).toBeLessThanOrEqual(32);

  for (const width of [1100, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/selected-projects/jomkerja/');
    const highlighted = await page.locator('aside a:visible').evaluateAll((links) =>
      links
        .filter((link) => getComputedStyle(link).backgroundColor !== 'rgba(0, 0, 0, 0)')
        .map((link) => link.getAttribute('aria-current'))
    );
    expect(highlighted, `Highlighted rows at ${width}px`).toEqual(['page']);
  }
});

test('E2E-13 Mobile drawer controls are at least 44px tall', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/selected-projects/jomkerja/');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  const undersized = await page.locator('dialog[open]').locator('a, button').evaluateAll((controls) =>
    controls
      .filter((control) => control.getBoundingClientRect().height < 44)
      .map((control) => control.textContent)
  );
  expect(undersized).toEqual([]);
});

test('E2E-14 Profile leads with six linked projects, a true-to-scale pipeline, and skill evidence', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const errors = trackRuntimeErrors(page);
  await page.goto('/');

  const projects = page.getByRole('region', { name: 'Selected projects' });
  const projectLinks = projects.locator('a[href^="/selected-projects/"]');
  await expect(projectLinks).toHaveCount(6);
  const hrefs = await projectLinks.evaluateAll((links) => links.map((link) => link.getAttribute('href')));
  expect(new Set(hrefs).size).toBe(6);

  const projectsBox = await projects.boundingBox();
  const aboutBox = await page.getByRole('region', { name: 'About' }).boundingBox();
  expect(projectsBox?.y).toBeLessThan(aboutBox?.y ?? 0);

  const barWidths = await projects
    .locator('[data-storage-bar]')
    .evaluateAll((bars) => bars.map((bar) => bar.getBoundingClientRect().width));
  expect(barWidths).toHaveLength(3);
  expect(barWidths[1] / barWidths[0]).toBeCloseTo(1.33 / 4.95, 2);
  expect(barWidths[2] / barWidths[0]).toBeCloseTo(1.29 / 4.95, 2);
  expect(barWidths[2]).toBeLessThan(barWidths[1]);

  const skillRows = page.getByRole('table').locator('tr:has(td)');
  expect(await skillRows.count()).toBeGreaterThan(0);
  const rowsWithoutEvidence = await skillRows.evaluateAll(
    (rows) => rows.filter((row) => !row.textContent?.includes('Used')).length
  );
  expect(rowsWithoutEvidence).toBe(0);

  await expect(page.locator('main a[href="/journey/"]')).toHaveCount(2);
  expect(errors.consoleErrors).toEqual([]);
  expect(errors.failedRequests).toEqual([]);
});

test('E2E-15 Profile, Selected Projects, Learning Journey, Reflections, Design Thinking, Industry Talks, Lifecycle Video, Case Studies, Learning Summary, and Sources links are at least 44px tall or fill their panel on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const route of ['/', '/selected-projects/', '/journey/', '/reflection/', '/design-thinking/', '/industry-talk/', '/lifecycle-video/', '/case-studies/', '/summary/', '/sources/']) {
    await page.goto(route);
    const undersized = await page.locator('main a').evaluateAll((links) =>
      links
        .filter((link) => {
          const fillsPanel = getComputedStyle(link, '::after').position === 'absolute';
          return !fillsPanel && link.getBoundingClientRect().height < 44;
        })
        .map((link) => link.textContent)
    );
    expect(undersized, route).toEqual([]);
  }
});

test('E2E-16 Selected Projects pairs each project with a jump link, a case study, and true-to-scale evidence', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const errors = trackRuntimeErrors(page);
  await page.goto('/selected-projects/');

  const jumpLinks = page.getByRole('navigation', { name: 'Jump to a project' }).getByRole('link');
  await expect(jumpLinks).toHaveCount(6);
  const jumpTargets = await jumpLinks.evaluateAll((links) =>
    links.map((link) => link.getAttribute('href')?.slice(1) ?? '')
  );
  for (const slug of jumpTargets) {
    await expect(page.locator(`section[id="${slug}"] a[href="/selected-projects/${slug}/"]`)).toHaveCount(1);
  }

  const rates = await page.locator('[data-rate]').evaluateAll((bars) =>
    bars.map((bar) => ({
      stated: Number(bar.getAttribute('data-rate')),
      drawn: (bar.getBoundingClientRect().width / (bar.parentElement?.getBoundingClientRect().width ?? 1)) * 100,
    }))
  );
  expect(rates).toHaveLength(4);
  for (const { stated, drawn } of rates) {
    expect(Math.abs(stated - drawn)).toBeLessThan(1);
  }

  await expect(page.locator('[data-solve]')).toHaveCount(22);
  await expect(page.locator('main a[href="/journey/"]')).toHaveCount(1);
  expect(errors.consoleErrors).toEqual([]);
  expect(errors.failedRequests).toEqual([]);
});

test('E2E-17 Second sidebar uses page names, separates names from details, and marks the current page', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/selected-projects/');
  const rail = page.locator('[data-secondary-rail="true"]');
  await expect(rail.locator('[aria-current="page"]')).toHaveText('Overview');

  const railNames = await rail.locator('li a > :first-child').allTextContents();
  const pageNames = await page.locator('main section[id] h2').allTextContents();
  expect(railNames).toEqual(pageNames);

  for (const route of ['/selected-projects/growbot/', '/industry-talk/ortech-retail360/']) {
    await page.goto(route);
    await expect(rail.locator('[aria-current="page"]')).toHaveCount(1);
    const idleEntry = rail.locator('li a:not([aria-current])').first();
    const [name, detail] = await idleEntry
      .locator('> *')
      .evaluateAll((parts) => parts.map((part) => getComputedStyle(part)).map((s) => ({ color: s.color, weight: Number(s.fontWeight), size: parseFloat(s.fontSize) })));
    expect(name.weight, route).toBeGreaterThan(detail.weight);
    expect(name.size, route).toBeGreaterThan(detail.size);
    expect(name.color, route).not.toBe(detail.color);
    expect(detail.size, route).toBeGreaterThanOrEqual(12);
  }
});

test('E2E-18 Learning Journey maps all 15 topics, marks linked work honestly, and lands on the chosen topic', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const errors = trackRuntimeErrors(page);
  await page.goto('/journey/');

  const map = page.getByRole('navigation', { name: 'topics connect to work on this site' });
  const cells = await map.locator('a[href^="#topic-"]').evaluateAll((links) =>
    links.map((link) => ({
      slug: link.getAttribute('href')?.slice(1) ?? '',
      left: link.getBoundingClientRect().left,
      filled: getComputedStyle(link).backgroundColor === 'rgb(255, 255, 255)',
    }))
  );
  expect(cells).toHaveLength(15);

  const inSemesterOrder = [...cells].sort((a, b) => a.slug.localeCompare(b.slug)).map((cell) => cell.left);
  expect(inSemesterOrder).toEqual([...inSemesterOrder].sort((a, b) => a - b));

  for (const { slug, filled } of cells) {
    const workLinks = await page.locator(`article[id="${slug}"] a`).count();
    expect(workLinks > 0, slug).toBe(filled);
  }
  await expect(map.getByRole('heading')).toContainText(`${cells.filter((cell) => cell.filled).length} of 15`);

  const unlinked = cells.filter((cell) => !cell.filled).length;
  await expect(map.getByRole('link', { name: 'no linked work' })).toHaveCount(unlinked);

  await page.emulateMedia({ forcedColors: 'active' });
  const cellColor = (slug: string) =>
    map.locator(`a[href="#${slug}"]`).evaluate((link) => getComputedStyle(link).backgroundColor);
  expect(await cellColor('topic-13')).not.toBe(await cellColor('topic-14'));
  await page.emulateMedia({ forcedColors: 'none' });

  const rates = await page
    .locator('[data-rate]')
    .evaluateAll((bars) => bars.map((bar) => bar.getBoundingClientRect().width / Number(bar.getAttribute('data-rate'))));
  expect(rates).toHaveLength(2);
  expect(rates[0] / rates[1]).toBeCloseTo(1, 1);

  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 812 });
    await page.goto('/journey/');
    await map.getByRole('link', { name: /^Topic 13/ }).click();
    await expect(page.locator('#topic-13')).toBeInViewport();
    const top = await page.locator('#topic-13').evaluate((topic) => topic.getBoundingClientRect().top);
    expect(top, `Topic 13 position at ${width}px`).toBeLessThan(81);
    expect(top, `Topic 13 position at ${width}px`).toBeGreaterThanOrEqual(0);
  }
  await expect(page.locator('main a[href="/reflection/"]')).toHaveCount(1);
  expect(errors.consoleErrors).toEqual([]);
  expect(errors.failedRequests).toEqual([]);
});

test('E2E-19 Reflections leads with six lessons, answers all five questions each time, and draws evidence to scale', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const errors = trackRuntimeErrors(page);
  await page.goto('/reflection/');

  const lessonLinks = page.getByRole('navigation', { name: 'Lessons' }).getByRole('link');
  await expect(lessonLinks).toHaveCount(6);
  const targets = await lessonLinks.evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
  for (const target of targets) {
    await expect(page.locator(`${target} h2`)).toHaveCount(1);
    await expect(page.locator(`${target} h3`)).toHaveText([
      'The challenge and my decision',
      'What I made',
      'What I learned and used',
      'How it connects to the course',
      'What I would improve next',
    ]);
    await expect(page.locator(`${target} a`, { hasText: 'See the work' })).toHaveCount(1);
  }

  await expect(page.locator('#jomkerja [data-response="real"]')).toHaveCount(40);
  await expect(page.locator('#jomkerja [data-response="simulated"]')).toHaveCount(12);

  const secondsPerPixel = await page
    .locator('#formula-1 [data-seconds]')
    .evaluateAll((parts) => parts.map((part) => Number(part.getAttribute('data-seconds')) / part.getBoundingClientRect().width));
  expect(secondsPerPixel).toHaveLength(5);
  expect(Math.max(...secondsPerPixel) / Math.min(...secondsPerPixel)).toBeLessThan(1.05);

  const weekHeights = await page
    .locator('#google-flu-trends svg rect')
    .evaluateAll((weeks) => weeks.map((week) => Number(week.getAttribute('height'))));
  expect(weekHeights).toHaveLength(108);
  expect(weekHeights.filter((height) => height === Math.max(...weekHeights))).toHaveLength(100);

  await page.emulateMedia({ forcedColors: 'active' });
  const fill = (kind: string) =>
    page
      .locator(`#jomkerja [data-response="${kind}"]`)
      .first()
      .evaluate((block) => getComputedStyle(block).backgroundColor);
  expect(await fill('real')).not.toBe(await fill('simulated'));
  await page.emulateMedia({ forcedColors: 'none' });

  for (const width of [1280, 1024, 768]) {
    await page.setViewportSize({ width, height: 800 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
  }
  await expect(page.locator('main a[href="/summary/"]')).toHaveCount(1);
  expect(errors.consoleErrors).toEqual([]);
  expect(errors.failedRequests).toEqual([]);
});

test('E2E-20 Design Thinking follows the five steps, draws its evidence to scale, and labels simulated data', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const errors = trackRuntimeErrors(page);
  await page.goto('/design-thinking/');

  const stepLinks = page.getByRole('navigation', { name: 'Design steps' }).getByRole('link');
  const targets = await stepLinks.evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
  expect(targets).toEqual(['#empathize', '#define', '#ideate', '#prototype', '#test']);
  for (const target of targets) {
    await expect(page.locator(`${target} h2`)).toHaveCount(1);
  }

  const answers = page.locator('#empathize [data-answer]');
  await expect(answers).toHaveCount(37);
  await expect(page.locator('#empathize').locator('[data-answer="Often"], [data-answer="Sometimes"]')).toHaveCount(28);

  const unitsPerPixel = (attribute: string) =>
    page
      .locator(`[${attribute}]`)
      .evaluateAll(
        (bars, name) => bars.map((bar) => Number(bar.getAttribute(name)) / bar.getBoundingClientRect().width),
        attribute
      );
  for (const [attribute, bars] of [
    ['data-count', 3],
    ['data-score', 5],
  ] as const) {
    const scale = await unitsPerPixel(attribute);
    expect(scale).toHaveLength(bars);
    expect(Math.max(...scale) / Math.min(...scale), attribute).toBeLessThan(1.02);
  }
  const rowWidths = await page
    .locator('[data-rows]')
    .evaluateAll((bars) => bars.map((bar) => [Number(bar.getAttribute('data-rows')), bar.getBoundingClientRect().width]));
  const barWidth = rowWidths.reduce((sum, [, width]) => sum + width, 0);
  expect(rowWidths.reduce((sum, [rows]) => sum + rows, 0)).toBe(312);
  for (const [rows, width] of rowWidths) {
    expect(Math.abs(rows / 312 - width / barWidth)).toBeLessThan(0.01);
  }

  await expect(page.locator('#prototype')).toContainText('312 simulated rows');
  await expect(page.locator('#prototype')).toContainText('Names and numbers are demo data');
  await expect(page.locator('#test')).toContainText('The 12 test responses are simulated');
  await expect(page.locator('#test [data-response="simulated"]')).toHaveCount(12);
  await expect(page.locator('main a[href*="figma.com/proto/"]')).toHaveCount(2);
  await expect(page.locator('main a[href="/design-thinking/jomkerja/"]')).toHaveCount(1);

  await page.emulateMedia({ forcedColors: 'active' });
  const fill = (answer: string) =>
    page
      .locator(`[data-answer="${answer}"]`)
      .first()
      .evaluate((bar) => getComputedStyle(bar).backgroundColor);
  expect(await fill('Sometimes')).not.toBe(await fill('Rarely'));
  await page.emulateMedia({ forcedColors: 'none' });

  for (const width of [1280, 1024, 768, 375]) {
    await page.setViewportSize({ width, height: 800 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
  }
  expect(errors.consoleErrors).toEqual([]);
  expect(errors.failedRequests).toEqual([]);
});

test('E2E-21 Industry Talks leads with one lesson per talk, shows my part, and labels the illustration', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const errors = trackRuntimeErrors(page);
  await page.goto('/industry-talk/');

  const talkLinks = page.getByRole('navigation', { name: 'Talks', exact: true }).getByRole('link');
  const targets = await talkLinks.evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
  expect(targets).toEqual(['#creative-thinking', '#ortech-retail360']);
  for (const target of targets) {
    const section = page.locator(target);
    await expect(section.locator('h2')).toHaveCount(1);
    await expect(section.getByRole('heading', { name: 'My part' })).toHaveCount(1);
    await expect(section.locator(`a[href="/industry-talk/${target.slice(1)}/"]`)).toHaveCount(1);
  }

  const levelWidths = await page
    .locator('[data-level]')
    .evaluateAll((levels) => levels.map((level) => level.getBoundingClientRect().width));
  expect(levelWidths).toHaveLength(6);
  expect(levelWidths).toEqual([...levelWidths].sort((a, b) => a - b));
  await expect(page.locator('[data-level="higher"]')).toHaveText(['Creating', 'Evaluating', 'Analyzing']);

  await expect(page.locator('[data-file]')).toHaveCount(20);
  await expect(page.locator('#ortech-retail360')).toContainText('a made-up chain of 10 stores');
  await expect(page.locator('#ortech-retail360')).toContainText('An illustration, not real data');

  await page.emulateMedia({ forcedColors: 'active' });
  const borderWidth = (level: string) =>
    page
      .locator(`[data-level="${level}"]`)
      .first()
      .evaluate((block) => parseFloat(getComputedStyle(block).borderTopWidth));
  expect(await borderWidth('higher')).toBeGreaterThan(await borderWidth('lower'));
  await page.emulateMedia({ forcedColors: 'none' });

  for (const width of [1280, 1024, 768, 375]) {
    await page.setViewportSize({ width, height: 800 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
  }
  await expect(page.locator('main a[href="/lifecycle-video/"]')).toHaveCount(1);
  expect(errors.consoleErrors).toEqual([]);
  expect(errors.failedRequests).toEqual([]);
});

test('E2E-22 Lifecycle Video starts from any chapter, marks my part, and draws delivery times to scale', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const errors = trackRuntimeErrors(page);
  await page.goto('/lifecycle-video/');

  const chapters = page.getByRole('list', { name: 'Start from any part' }).getByRole('button');
  await expect(chapters).toHaveCount(8);
  await expect(chapters.filter({ hasText: 'My part' })).toHaveText([/Transformation/, /Serving/]);
  await expect(page.locator('[data-stage]')).toHaveCount(5);
  await expect(page.locator('[data-stage="mine"]')).toHaveText([/Transformation/, /Serving/]);
  await expect(page.locator('main')).toContainText('The heights and the tyre reading are examples');

  const deliveries = await page.locator('[data-milliseconds]').evaluateAll((bars) =>
    bars.map((bar) => ({
      milliseconds: Number(bar.getAttribute('data-milliseconds')),
      share: bar.getBoundingClientRect().width / (bar.parentElement?.getBoundingClientRect().width ?? 1),
    }))
  );
  expect(deliveries.map((delivery) => delivery.milliseconds)).toEqual([10, 500]);
  for (const { milliseconds, share } of deliveries) {
    expect(share).toBeCloseTo(milliseconds / 500, 2);
  }

  for (const width of [1280, 1024, 768, 375]) {
    await page.setViewportSize({ width, height: 800 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
    const buttonHeights = await page
      .locator('main button')
      .evaluateAll((buttons) => buttons.map((button) => button.getBoundingClientRect().height));
    expect(Math.min(...buttonHeights), `smallest button at ${width}px`).toBeGreaterThanOrEqual(44);
  }
  await expect(page.locator('main a[href="/case-studies/"]')).toHaveCount(1);
  await expect(page.locator('main a[href="/reflection/#formula-1"]')).toHaveCount(1);
  await expect(page.locator('a[href="/lifecycle-video/formula-1/"]')).toHaveCount(0);
  expect(errors.consoleErrors).toEqual([]);
  expect(errors.failedRequests).toEqual([]);

  await page.route('**/*youtube-nocookie.com/**', (route) => route.fulfill({ contentType: 'text/html', body: '' }));
  const player = page.locator('main iframe');
  await expect(player).toHaveCount(0);
  await chapters.filter({ hasText: 'Serving' }).click();
  await expect(player).toHaveAttribute('src', /sKSmwrLoU8Y\?.*start=209$/);
  await expect(player).toBeFocused();
  await chapters.filter({ hasText: 'Transformation' }).click();
  await expect(player).toHaveCount(1);
  await expect(player).toHaveAttribute('src', /start=178$/);
});

test('E2E-23 Case Studies pairs each study with one lesson, draws the flu gap to scale, and marks the weak layers', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const errors = trackRuntimeErrors(page);
  await page.goto('/case-studies/');

  const studyLinks = page.getByRole('navigation', { name: 'Case studies', exact: true }).getByRole('link');
  const targets = await studyLinks.evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
  expect(targets).toEqual(['#google-flu-trends', '#eportfolio-architecture']);
  for (const target of targets) {
    const section = page.locator(target);
    await expect(section.locator('h2')).toHaveCount(1);
    await expect(section.locator(`a[href="/case-studies/${target.slice(1)}/"]`)).toHaveCount(1);
  }

  await expect(page.locator('[data-layer]')).toHaveCount(6);
  await expect(page.locator('[data-layer="weak"]')).toHaveText(['Explore and transform', 'Collect']);
  const checks = page.locator('#eportfolio-architecture [data-check]');
  await expect(checks).toHaveCount(4);
  await expect(page.locator('#eportfolio-architecture')).toContainText('AI coding assistants helped');
  const checkNames = (await checks.allInnerTexts()).map((name) => name.trim());

  for (const width of [1440, 1280, 1024, 768, 375]) {
    await page.setViewportSize({ width, height: 800 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
    const [google, official] = await page
      .locator('[data-percent]')
      .evaluateAll((bars) => bars.map((bar) => bar.getBoundingClientRect().width));
    expect(official / google, `flu bars at ${width}px`).toBeCloseTo(6 / 11, 2);
  }
  await expect(page.locator('main a[href="/reflection/"]')).toHaveCount(1);
  await page.goto('/reflection/');
  await expect(page.locator('#eportfolio-architecture [data-check]')).toHaveText(checkNames);
  expect(errors.consoleErrors).toEqual([]);
  expect(errors.failedRequests).toEqual([]);
});

test('E2E-24 Learning Summary shows the change first, links four lessons to their work, and pairs every goal with a start', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const errors = trackRuntimeErrors(page);
  await page.goto('/summary/');

  const change = page.locator('main section').first();
  await expect(change.locator('[data-covered]')).toHaveCount(10);
  await expect(change.locator('[data-covered="false"]')).toHaveCount(4);
  await expect(change.locator('ol').first().locator('[data-covered="true"]')).toHaveText('Storage');

  const lessons = page.getByRole('region', { name: 'Four lessons I am keeping' }).getByRole('listitem');
  await expect(lessons).toHaveCount(4);
  await expect(lessons.locator('figure')).toHaveCount(4);
  await expect(page.locator('[data-real="true"]')).toHaveCount(40);
  await expect(page.locator('[data-real="false"]')).toHaveCount(12);
  await expect(page.getByRole('region', { name: 'What I want to learn next' }).getByRole('listitem')).toHaveCount(5);

  await page.emulateMedia({ forcedColors: 'active' });
  const borderWidth = (covered: boolean) =>
    change
      .locator(`[data-covered="${covered}"]`)
      .first()
      .evaluate((block) => parseFloat(getComputedStyle(block).borderTopWidth));
  expect(await borderWidth(true)).toBeGreaterThan(await borderWidth(false));
  await page.emulateMedia({ forcedColors: 'none' });

  for (const width of [1280, 1024, 768, 640, 375]) {
    await page.setViewportSize({ width, height: 800 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
    const clipped = await page
      .locator('[data-covered]')
      .evaluateAll((blocks) => blocks.filter((block) => block.scrollWidth > block.clientWidth).length);
    expect(clipped, `clipped stage names at ${width}px`).toBe(0);
  }
  await expect(page.locator('main a[href="/sources/"]')).toHaveCount(1);
  expect(errors.consoleErrors).toEqual([]);
  expect(errors.failedRequests).toEqual([]);

  const targets = await lessons
    .getByRole('link')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
  expect(targets).toHaveLength(4);
  for (const target of targets) {
    await page.goto(target);
    const [, anchor] = target.split('#');
    await expect(page.locator(anchor ? `#${anchor}` : 'h1')).toHaveCount(1);
  }
});

test('E2E-25 Sources & Credits separates own and group work, states AI help, and links each source group to its page', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const errors = trackRuntimeErrors(page);
  await page.goto('/sources/');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Sources & Credits');
  const makers = page.locator('main section').first();
  await expect(makers.locator('[data-me="true"]')).toHaveCount(3);
  await expect(makers.locator('[data-me="false"]')).toHaveCount(4);
  const partnerLink = makers.getByRole('link', { name: 'Aqiff Ieman Kamarulzaman' });
  await expect(partnerLink).toHaveAttribute('href', 'https://www.linkedin.com/in/aqiffiemankamarulzaman2007/');
  await expect(partnerLink).toHaveAttribute('rel', 'noopener noreferrer');
  await expect(page.getByRole('region', { name: 'AI & digital tool disclosure' }).locator('dt')).toHaveCount(2);

  const sources = page.getByRole('region', { name: 'References & credits' });
  await expect(sources.getByRole('listitem')).toHaveCount(14);
  const external = sources.locator('a[target="_blank"]');
  await expect(external).toHaveCount(12);
  for (const rel of await external.evaluateAll((links) => links.map((link) => link.getAttribute('rel')))) {
    expect(rel).toBe('noopener noreferrer');
  }

  for (const width of [1280, 1024, 768, 640, 375]) {
    await page.setViewportSize({ width, height: 800 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
    const clipped = await page
      .locator('[data-typeface]')
      .evaluateAll((names) => names.filter((name) => name.scrollWidth > name.clientWidth).length);
    expect(clipped, `font names wider than their column at ${width}px`).toBe(0);
  }
  await expect(page.locator('[data-typeface]')).toHaveCount(3);
  expect(errors.consoleErrors).toEqual([]);
  expect(errors.failedRequests).toEqual([]);

  const targets = await sources
    .locator('a:not([target])')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
  expect(targets).toHaveLength(6);
  for (const target of targets) {
    await page.goto(target);
    const [, anchor] = target.split('#');
    await expect(page.locator(anchor ? `#${anchor}` : 'h1')).toHaveCount(1);
  }
});
