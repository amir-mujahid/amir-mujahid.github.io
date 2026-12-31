import fs from 'fs';
import path from 'path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { artifactsData } from '@/data/artifacts';
import { externalProjectsData } from '@/data/externalProjects';
import { payments, survey, video } from '@/data/facts';
import { courseThemeGroups } from '@/data/journey';
import { sourcesData } from '@/data/sources';
import { linkName } from '@/lib/navigation';

const srcRoot = path.join(process.cwd(), 'src');
const factsFile = path.join(srcRoot, 'data', 'facts.ts');

function visibleText(file: string): string[] {
  const kind = file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, kind);
  const found: string[] = [];
  const visit = (node: ts.Node) => {
    if (
      ts.isStringLiteral(node) ||
      ts.isNoSubstitutionTemplateLiteral(node) ||
      ts.isTemplateHead(node) ||
      ts.isTemplateMiddleOrTemplateTail(node) ||
      ts.isJsxText(node)
    ) {
      found.push(node.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

const sourceFiles = fs
  .readdirSync(srcRoot, { recursive: true, encoding: 'utf8' })
  .filter((name) => /\.tsx?$/.test(name))
  .map((name) => path.join(srcRoot, name))
  .filter((file) => file !== factsFile);

const factPatterns: [string, RegExp][] = [
  ['row count', /\d[\d.]*[ -]million|\d,000,000|\d+M(?:-row| rows| payments| synthetic|\b(?= \/))/i],
  ['file size', /\d+\.\d+ (?:GB|->)/],
  ['partner', /aqiff/i],
  ['survey count', /n = \d|\d+ (?:UTM )?students|interviewed \d|\d+ (?:real|test) responses|\d+ simulated/i],
  ['simulated rows', /\d+(?:-row| simulated rows)/i],
  ['prototype screens', /\d+[ -]screen/i],
  ['flu peak', /(?:guessed|figure was|estimated an|CDC’s) \d+%/i],
  ['flu slides', /\d+[ -]slides?\b.*(?:case study|deck)\b.*(?:flu)/i],
  ['video time', /\b\d:\d\d\b/],
  ['video', /sKSmwrLoU8Y/],
  ['CTF points', /(?<!worth )\d,\d{3} (?:verified )?points/i],
  ['CTF challenges', /\b\d+ (?:public |published )?(?:OSINT|investigations?|write-ups)/i],
  ['AI statement', /\bAI (?:coding )?assistants\b|\bno AI\b|\bwithout AI\b/i],
];

describe('UT-18 Shared Facts Guard', () => {
  it('types every shared fact in facts.ts and nowhere else', () => {
    for (const file of sourceFiles) {
      for (const text of visibleText(file)) {
        for (const [name, pattern] of factPatterns) {
          expect(text, `Read the ${name} from facts.ts in ${path.relative(srcRoot, file)}`).not.toMatch(pattern);
        }
      }
    }
  });

  it('keeps the shared numbers consistent with each other', () => {
    expect(payments.trainMillions + payments.holdoutMillions).toBe(payments.millions);
    expect(payments.featureGb).toBeLessThan(payments.parquetGb);
    expect(payments.parquetGb).toBeLessThan(payments.rawGb);
    expect(survey.unequalWorkload).toBeLessThanOrEqual(survey.students);
    const times = [...video.chapters.map((chapter) => chapter.time), video.length];
    expect(times).toEqual([...times].sort());
    expect(video.chapters.filter((chapter) => chapter.mine).map((chapter) => chapter.name)).toEqual([
      'Transformation',
      'Serving',
    ]);
  });
});

describe('UT-19 Credit Consistency Guard', () => {
  it('matches each project’s wording to who made it', () => {
    for (const project of externalProjectsData) {
      const copy = JSON.stringify(project);
      expect(Boolean(project.collaborator), `Partner on ${project.slug}`).toBe(project.madeBy === 'pair');
      if (project.collaborator) {
        expect(project.blurb).toContain(project.collaborator.name);
        expect(project.summary).toContain(project.collaborator.name);
      }
      if (project.madeBy !== 'solo') {
        expect(copy, `Solo wording on ${project.slug}`).not.toMatch(/\bsolo\b|\balone\b|\bby myself\b/i);
      }
      if (project.madeBy === 'team') expect(project.role).toMatch(/\bteam/i);
    }
  });

  it('lists every project and piece of coursework once on Sources & Credits', () => {
    const work = (people: number) => sourcesData.makers.find((maker) => maker.people === people)?.work ?? [];
    const projects = (madeBy: string) =>
      externalProjectsData.filter((project) => project.madeBy === madeBy).map((project) => project.creditName);
    const coursework = (madeBy: string) =>
      artifactsData.filter((artifact) => artifact.madeBy === madeBy).map((artifact) => artifact.shortName);

    expect(work(1)).toEqual([...projects('solo'), ...coursework('solo')]);
    expect(work(2)).toEqual(projects('pair'));
    expect(work(4)).toEqual(coursework('group'));
    for (const project of externalProjectsData.filter((item) => item.madeBy === 'team')) {
      expect(sourcesData.teamNote).toContain(project.shortName);
    }
    for (const artifact of artifactsData.filter((item) => item.madeBy === 'group')) {
      expect(JSON.stringify(artifact), artifact.slug).toMatch(/S03-G7/);
    }
  });

  it('gives every internal link the name of the page it opens', () => {
    const hrefs = [
      ...courseThemeGroups.flatMap((theme) => theme.topics).flatMap((topic) => topic.relatedWork ?? []),
      ...sourcesData.sourceGroups.map((group) => group.href),
    ];
    expect(hrefs.length).toBeGreaterThan(10);
    for (const href of hrefs) expect(linkName(href), href).toBeTruthy();
    expect(linkName('/case-studies/eportfolio-architecture/')).toBe('This portfolio');
    expect(() => linkName('/no-such-page/')).toThrow();
  });
});
