import fs from 'fs';
import path from 'path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import tailwindConfig from '../../../tailwind.config';
import { profileData } from '@/data/profile';
import { externalProjectsData } from '@/data/externalProjects';
import { artifactGroups, artifactsData } from '@/data/artifacts';
import { courseThemeGroups } from '@/data/journey';

const repoRoot = process.cwd();

function collectFiles(dirPath: string, extensions: string[]): string[] {
  if (!fs.existsSync(dirPath)) return [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const results: string[] = [];
  for (const entry of entries) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full, extensions));
    } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

const srcFiles = collectFiles(path.join(repoRoot, 'src'), ['.ts', '.tsx']);
const publicTextFiles = collectFiles(path.join(repoRoot, 'public'), ['.md', '.txt', '.json', '.svg', '.csv', '.html', '.xml']);

describe('UT-05 Privacy & PII Guard', () => {
  it('contains zero personal phone numbers, personal emails, matric numbers, or API keys in src/ and public/', () => {
    const forbidden = [
      /(?:\+?60|\b0)[\s-]?1\d[\s-]?\d{3,4}[\s-]?\d{4}\b/,
      /[\w.+-]+@(?:gmail|yahoo|hotmail|outlook|graduate\.utm)\./i,
      /\bA\d{2}[A-Z]{2}\d{4}\b/,
      /AIza[0-9A-Za-z_-]{20,}/,
      /ghp_[0-9A-Za-z]{20,}/,
    ];
    for (const file of [...srcFiles, ...publicTextFiles]) {
      const content = fs.readFileSync(file, 'utf8');
      for (const pattern of forbidden) {
        expect(content, `PII violation ${pattern} in ${file}`).not.toMatch(pattern);
      }
    }
  });

  it('publishes only the approved PDFs', () => {
    const published = collectFiles(path.join(repoRoot, 'public'), ['.pdf', '.PDF']).map((file) => path.basename(file));
    expect(published.sort()).toEqual([
      'scst1133-talk-1-creative-thinking-s03-g7.pdf',
      'scst1133-topic-3-google-flu-trends-s03-g7.pdf',
    ]);
  });
});

describe('UT-08 Visual Style Guard', () => {
  it('contains zero marking codes, banners, colored badges, pulsing dots, gradients, rounded-full, or uppercase tracking classes', () => {
    const forbidden = [
      /\bSEC [A-F]\b/,
      /\b25 MARKS\b/,
      /\b100M\b/,
      /Privacy verified:/i,
      /\banimate-pulse\b/,
      /\banimate-ping\b/,
      /\brounded-full\b/,
      /\bbg-gradient-/,
      /\buppercase\b/,
      /\btracking-wid(?:er|est)\b/,
      /\bbg-(emerald|green|amber|yellow|blue|sky|cyan|purple|violet|pink|rose|orange|teal|lime|fuchsia|red|indigo)-\d{2,3}\b/,
    ];
    for (const file of srcFiles) {
      const content = fs.readFileSync(file, 'utf8');
      for (const pattern of forbidden) {
        expect(content, `UI guardrail violation ${pattern} in ${file}`).not.toMatch(pattern);
      }
    }
  });
});

describe('UT-09 Internal Route Integrity Guard', () => {
  it('resolves every internal href in journey.ts to an existing portfolio route', () => {
    const validRoutes = new Set<string>([
      '/',
      '/journey/',
      '/selected-projects/',
      '/reflection/',
      '/summary/',
      '/sources/',
      ...externalProjectsData.map((p) => `/selected-projects/${p.slug}/`),
      ...artifactGroups.map((g) => `/${g.slug}/`),
      ...artifactsData.map((a) =>
        a.group === 'lifecycle-video' ? '/lifecycle-video/' : `/${a.group}/${a.slug}/`
      ),
    ]);

    const relatedLinks = courseThemeGroups
      .flatMap((t) => t.topics)
      .flatMap((topic) => topic.relatedWork ?? []);

    expect(relatedLinks.length).toBeGreaterThan(0);
    for (const href of relatedLinks) {
      expect(validRoutes.has(href), `Broken internal link: ${href}`).toBe(true);
    }
  });
});

describe('UT-10 Public Static Assets Guard', () => {
  it('verifies every local /images/ and /artifacts/ asset referenced in data exists on disk', () => {
    const localAssetPaths: string[] = [profileData.facultyLogoUrl, profileData.avatarUrl];

    for (const project of externalProjectsData) {
      for (const media of project.media) {
        localAssetPaths.push(media.src);
      }
    }

    for (const artifact of artifactsData) {
      for (const media of artifact.media ?? []) {
        localAssetPaths.push(media.src);
      }
      for (const deliverable of artifact.deliverables) {
        if (deliverable.url?.startsWith('/')) {
          localAssetPaths.push(deliverable.url);
        }
      }
    }

    expect(localAssetPaths.length).toBeGreaterThan(10);
    for (const assetPath of localAssetPaths) {
      const diskPath = path.join(repoRoot, 'public', assetPath.replace(/^\//, ''));
      expect(fs.existsSync(diskPath), `Missing public asset: ${assetPath}`).toBe(true);
      expect(fs.statSync(diskPath).size, `Empty public asset: ${assetPath}`).toBeGreaterThan(0);
    }
  });
});

function hasCodeComments(filePath: string, content: string): boolean {
  if (filePath.endsWith('.css')) {
    return /\/\*/.test(content);
  }
  const scriptKind = filePath.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sourceFile = ts.createSourceFile(filePath, content, ts.ScriptTarget.Latest, true, scriptKind);
  let found = false;

  const visit = (node: ts.Node) => {
    if (found) return;
    const leading = ts.getLeadingCommentRanges(content, node.getFullStart());
    const trailing = ts.getTrailingCommentRanges(content, node.getEnd());
    const isJsxComment = ts.isJsxExpression(node) && !node.expression && /\/\*/.test(node.getText(sourceFile));
    if ((leading && leading.length > 0) || (trailing && trailing.length > 0) || isJsxComment) {
      found = true;
      return;
    }
    ts.forEachChild(node, visit);
  };

  visit(sourceFile);
  return found;
}

describe('UT-12 Clean-Code & Zero-Comment Guard', () => {
  it('enforces zero explicit any, zero @ts-ignore, and zero comments across all code files', () => {
    for (const file of srcFiles) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content, `Explicit any found in ${file}`).not.toMatch(/:\s*any\b|\bas\s+any\b/);
      expect(content, `@ts-ignore found in ${file}`).not.toMatch(/@ts-ignore/);
    }

    const allCodeFiles = [
      ...collectFiles(path.join(repoRoot, 'src'), ['.ts', '.tsx', '.css']),
      ...collectFiles(path.join(repoRoot, 'tests'), ['.ts', '.tsx']),
      ...['next.config.ts', 'tailwind.config.ts', 'vitest.config.ts', 'postcss.config.mjs']
        .map((f) => path.join(repoRoot, f))
        .filter((f) => fs.existsSync(f)),
    ];

    for (const file of allCodeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      expect(hasCodeComments(file, content), `Comment found in ${file}`).toBe(false);
    }
  });
});

describe('UT-15 Web Performance Budget Guard', () => {
  it('enforces WebP/SVG <= 250 KB images, explicit dimensions, zero eager YouTube iframes, and minimal client components', () => {
    const referencedImages = [
      profileData.facultyLogoUrl,
      profileData.avatarUrl,
      ...externalProjectsData.flatMap((p) => p.media.map((m) => m.src)),
      ...artifactsData.flatMap((a) => (a.media ?? []).map((m) => m.src)),
    ];

    for (const imgPath of referencedImages) {
      expect(imgPath, `Non-modern image format referenced: ${imgPath}`).toMatch(/\.(webp|avif|svg)$/i);
      const diskPath = path.join(repoRoot, 'public', imgPath.replace(/^\//, ''));
      const sizeKb = fs.statSync(diskPath).size / 1024;
      expect(sizeKb, `Image exceeds 250 KB budget (${sizeKb.toFixed(1)} KB): ${imgPath}`).toBeLessThanOrEqual(250);
    }

    const allMediaItems = [
      ...externalProjectsData.flatMap((p) => p.media),
      ...artifactsData.flatMap((a) => a.media ?? []),
    ];
    for (const item of allMediaItems) {
      expect(item.width, `Missing width on ${item.src}`).toBeGreaterThan(0);
      expect(item.height, `Missing height on ${item.src}`).toBeGreaterThan(0);
    }

    const allowedClientFiles = new Set(['Sidebar.tsx', 'MediaGallery.tsx', 'YouTubeFacade.tsx']);
    for (const file of srcFiles) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content, `Eager youtube.com iframe found in ${file}`).not.toMatch(/youtube\.com\/embed/);
      if (/^['"]use client['"];?/m.test(content)) {
        const base = path.basename(file);
        expect(allowedClientFiles.has(base), `Unexpected client component: ${file}`).toBe(true);
      }
    }
  });
});

function collectDefinedColorTokens(
  colors: Record<string, string | Record<string, string>>,
  prefix = ''
): Set<string> {
  const tokens = new Set<string>();
  for (const [key, value] of Object.entries(colors)) {
    const token = key === 'DEFAULT' ? prefix : prefix ? `${prefix}-${key}` : key;
    if (typeof value === 'string') {
      tokens.add(token);
    } else if (value && typeof value === 'object') {
      for (const nested of collectDefinedColorTokens(value, token)) {
        tokens.add(nested);
      }
    }
  }
  return tokens;
}

describe('UT-16 Tailwind Color Token Guard', () => {
  it('ensures every custom theme color class used in src/ is defined in tailwind.config.ts', () => {
    const extendedColors = (tailwindConfig.theme?.extend?.colors ?? {}) as Record<
      string,
      string | Record<string, string>
    >;
    const definedTokens = collectDefinedColorTokens(extendedColors);
    const pattern =
      /\b(?:bg|text|border|ring|decoration|divide|outline|from|via|to)-((?:canvas|surface|subtle|line|ink|accent|paper)(?:-[a-z0-9]+)?)\b/g;
    const malformedPattern =
      /(?:^|\s|"|'|`)-(?:canvas|surface|subtle|line|ink|accent|paper)(?:-[a-z0-9]+)?\b/;

    for (const file of srcFiles) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content, `Malformed prefixless color class in ${file}`).not.toMatch(malformedPattern);
      let match: RegExpExecArray | null;
      while ((match = pattern.exec(content)) !== null) {
        const token = match[1];
        expect(
          definedTokens.has(token),
          `Undefined theme color token "${token}" used in ${file}`
        ).toBe(true);
      }
    }
  });
});

describe('UT-17 No-Oxford-Comma Guard', () => {
  it('enforces zero Oxford commas in all portfolio copy', () => {
    const oxfordPattern = /,\s+(?:and|or)\b/i;

    for (const file of srcFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const sourceFile = ts.createSourceFile(
        file,
        content,
        ts.ScriptTarget.Latest,
        true,
        file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
      );

      const visit = (node: ts.Node) => {
        if (
          ts.isStringLiteral(node) ||
          ts.isNoSubstitutionTemplateLiteral(node) ||
          ts.isTemplateHead(node) ||
          ts.isTemplateMiddleOrTemplateTail(node) ||
          ts.isJsxText(node)
        ) {
          const text = node.text;
          expect(text, `Comma before and/or found in ${file}: "${text.trim()}"`).not.toMatch(oxfordPattern);
        }
        ts.forEachChild(node, visit);
      };

      visit(sourceFile);
    }
  });
});
