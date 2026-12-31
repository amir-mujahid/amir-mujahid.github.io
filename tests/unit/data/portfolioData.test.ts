import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';
import { profileData } from '@/data/profile';
import { externalProjectsData } from '@/data/externalProjects';
import { artifactGroups, artifactsData, portfolioChecks } from '@/data/artifacts';
import { courseThemeGroups } from '@/data/journey';
import { reflectionsData } from '@/data/reflections';
import { courseSummaryData } from '@/data/summary';
import { sourcesData } from '@/data/sources';

describe('UT-01 Profile & Credentials Contract', () => {
  it('contains verified identity, unmodified UTM FC logo, and exact locked certification', () => {
    expect(profileData.fullName).toBe('Muhammad Amir Mujahid Nasrullah bin Imam Sunaryo');
    expect(profileData.facultyLogoUrl).toBe('/images/logo-FC-website-header.webp');
    expect(profileData.githubUrl).toBe('https://github.com/amir-mujahid');
    expect(profileData.linkedinUrl).toBe('https://www.linkedin.com/in/amirmuja');
    expect(profileData.certifications).toHaveLength(1);
    expect(profileData.certifications[0].name).toContain('CompTIA PenTest+ Specialization');
    expect(profileData.certifications[0].credentialId).toBe('6GUQ0QQC8H5Q');
    expect(profileData.awards.map((award) => award.result)).toEqual(['1st', 'Gold', 'Silver', 'Gold', '1st']);
    expect(profileData.awards.some((award) => award.event.includes('CyberX CTF 2026'))).toBe(true);
    expect(profileData.awards.some((award) => award.event.includes('PETRONAS'))).toBe(true);
  });

  it('links every listed skill to at least one real showcase project', () => {
    const projectSlugs = new Set(externalProjectsData.map((project) => project.slug));
    for (const skill of profileData.skillGroups.flatMap((group) => group.skills)) {
      expect(skill.usedIn.length, `No project for ${skill.name}`).toBeGreaterThan(0);
      for (const slug of skill.usedIn) {
        expect(projectSlugs.has(slug), `Unknown project ${slug} for ${skill.name}`).toBe(true);
      }
    }
  });

  it('keeps timeline months inside one calendar year', () => {
    for (const { startMonth, endMonth } of profileData.experiences) {
      expect(startMonth).toBeGreaterThanOrEqual(1);
      expect(endMonth).toBeGreaterThanOrEqual(startMonth);
      expect(endMonth).toBeLessThanOrEqual(12);
    }
  });
});

describe('UT-02 Locked 6 External Showcase Projects', () => {
  it('contains exactly 6 locked showcase projects with unique slugs and complete metadata', () => {
    expect(externalProjectsData).toHaveLength(6);
    const slugs = externalProjectsData.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(6);
    expect(slugs).toEqual([
      'jomkerja',
      'payment-pipeline-analytics',
      'enterprise-cloud-systems',
      'cm-study-guide',
      'growbot',
      'cyberx-ctf-osint',
    ]);
    for (const project of externalProjectsData) {
      expect(project.architecture.length).toBeGreaterThanOrEqual(3);
      expect(project.highlights.length).toBeGreaterThanOrEqual(2);
      expect(project.techStack.length).toBeGreaterThanOrEqual(3);
      expect(project.area, `Missing area on ${project.slug}`).toBeTruthy();
      expect(project.problemLine, `Missing problem line on ${project.slug}`).toBeTruthy();
      expect(project.answerLine, `Missing answer line on ${project.slug}`).toBeTruthy();
    }
  });
});

describe('UT-03 Verified SCST1133 Coursework Artifacts', () => {
  it('contains real Group S03-G7 SCST1133 coursework with unique keys', () => {
    expect(artifactGroups.map((g) => g.slug)).toEqual([
      'design-thinking',
      'industry-talk',
      'lifecycle-video',
      'case-studies',
    ]);
    const keys = artifactsData.map((a) => `${a.group}/${a.slug}`);
    expect(new Set(keys).size).toBe(artifactsData.length);
    expect(keys).toContain('design-thinking/jomkerja');
    expect(keys).toContain('industry-talk/creative-thinking');
    expect(keys).toContain('industry-talk/ortech-retail360');
    expect(keys).toContain('lifecycle-video/formula-1');
    expect(keys).toContain('case-studies/google-flu-trends');
    expect(keys).toContain('case-studies/eportfolio-architecture');
  });

  it('names the first speaker’s centre correctly and says Retail360 is fictional', () => {
    const talk = (slug: string) => artifactsData.find((artifact) => artifact.slug === slug);
    expect(talk('creative-thinking')?.host).toContain('Centre for Teaching Thinking & Innovation (CenT-TI)');
    expect(talk('ortech-retail360')?.summary).toContain('fictional');
  });

  it('describes the Google Flu Trends search changes as the source paper does', () => {
    const artifact = artifactsData.find((item) => item.slug === 'google-flu-trends');
    const reflection = reflectionsData.find((item) => item.artifactSlug === 'google-flu-trends');
    expect(JSON.stringify([artifact, reflection])).not.toMatch(/unlogged|undocumented/i);
  });

  it('credits the flu slides to the group and names AI help on the portfolio', () => {
    const contribution = (slug: string) => artifactsData.find((item) => item.slug === slug)?.myContribution;
    expect(contribution('google-flu-trends')).toContain('All four members');
    expect(contribution('eportfolio-architecture')).toContain('AI coding assistants');
    expect(contribution('eportfolio-architecture')).not.toMatch(/sole author/i);
  });

  it('describes the portfolio by its checks and claims a publishing gate only when the workflow has one', () => {
    const artifact = artifactsData.find((item) => item.slug === 'eportfolio-architecture');
    const reflection = reflectionsData.find((item) => item.artifactSlug === 'eportfolio-architecture');
    const copy = JSON.stringify([artifact, reflection]);
    expect(artifact?.title).toBe('Building & Testing This Portfolio');
    expect(reflection?.lesson).toBe('Test a portfolio like a data pipeline.');
    expect(copy).not.toMatch(/unproven|cannot prove|without proof|placeholder|filler text/i);
    const workflow = fs.readFileSync(path.join(process.cwd(), '.github', 'workflows', 'deploy.yml'), 'utf8');
    const upload = workflow.indexOf('upload-pages-artifact');
    for (const command of ['typecheck', 'lint', 'test:unit', 'build', 'test:e2e']) {
      const position = workflow.indexOf(`pnpm run ${command}`);
      expect(position, `${command} must run before publishing`).toBeGreaterThan(-1);
      expect(position).toBeLessThan(upload);
    }
    expect(copy).toContain('A failed check stops the site from publishing');
    expect(portfolioChecks).toHaveLength(4);
  });

  it('states the slide count of the published Formula 1 deck', () => {
    const artifact = artifactsData.find((item) => item.slug === 'formula-1');
    expect(artifact?.solutionOverview).toContain('12-slide');
    expect(JSON.stringify(artifact)).not.toMatch(/11-slide/i);
  });

  it('does not claim the ungraded Retail360 planning exercise as completed work', () => {
    const artifact = artifactsData.find((item) => item.slug === 'ortech-retail360');
    const reflection = reflectionsData.find((item) => item.artifactSlug === 'ortech-retail360');
    expect(JSON.stringify([artifact, reflection])).not.toMatch(/planning exercise|consulting window/i);
  });

  it('opens the clickable JomKerja prototype instead of the design file', () => {
    const jomkerja = artifactsData.find((artifact) => artifact.slug === 'jomkerja');
    expect(jomkerja?.deliverables[0]).toMatchObject({
      label: 'Interactive Figma Prototype (10 Screens)',
      url: expect.stringContaining('figma.com/proto/XTq5hgKjSCTvnDoUXtBeXt'),
    });
  });
});

describe('UT-04 Learning Journey & Analytical Reflections', () => {
  it('covers all 15 SCST1133 topics across 4 connected themes', () => {
    expect(courseThemeGroups.map((theme) => theme.name)).toEqual([
      'Foundations & Digital Tools',
      'Data Landscape, Ecosystem & Industry',
      'Lifecycle, Acquisition & Management',
      'Governance, Emerging Tech & Capstone',
    ]);
    const allTopics = courseThemeGroups.flatMap((t) => t.topics);
    expect(allTopics).toHaveLength(15);
    expect(allTopics.some((t) => t.number === 'Topic 08' && t.isBreak)).toBe(true);
  });

  it('marks the industry visit as not held yet and claims nothing learned from it', () => {
    const visit = courseThemeGroups.flatMap((theme) => theme.topics).find((topic) => topic.number === 'Topic 06');
    expect(visit).toMatchObject({ title: 'Industry Visit', isUpcoming: true, keyConcepts: [] });
    expect(visit?.summary).toContain('has not taken place yet');
    expect(visit?.relatedWork).toBeUndefined();
  });

  it('gives every reflection a one-line lesson', () => {
    for (const reflection of reflectionsData) {
      expect(reflection.lesson, reflection.artifactSlug).toMatch(/^.{20,50}\.$/);
    }
    expect(new Set(reflectionsData.map((reflection) => reflection.lesson)).size).toBe(6);
  });

  it('credits only the ORTECH report parts Amir wrote', () => {
    const talk = artifactsData.find((artifact) => artifact.slug === 'ortech-retail360');
    const reflection = reflectionsData.find((entry) => entry.artifactSlug === 'ortech-retail360');
    for (const claim of [talk?.myContribution, reflection?.contributionAndPurpose]) {
      expect(claim).toContain('“What Project Management is”');
      expect(claim).not.toMatch(/standardi[sz]ation|technical notes/);
    }
  });

  it('pairs every SCST1133 artifact with a complete analytical reflection', () => {
    for (const artifact of artifactsData) {
      const match = reflectionsData.find(
        (r) => r.artifactGroup === artifact.group && r.artifactSlug === artifact.slug
      );
      expect(match, `Missing reflection for ${artifact.group}/${artifact.slug}`).toBeDefined();
      expect(match?.dataEngineeringConnection.length).toBeGreaterThan(20);
      expect(match?.nextImprovement.length).toBeGreaterThan(20);
    }
  });
});

describe('UT-14 Learning Summary & Sources', () => {
  it('provides non-empty summary, perspective shift, and required source credits', () => {
    expect(courseSummaryData.views.map((view) => view.covered.length)).toEqual([1, 5]);
    expect(courseSummaryData.lessons).toHaveLength(4);
    expect(courseSummaryData.goals).toHaveLength(5);
    for (const goal of courseSummaryData.goals) {
      expect(goal.done, goal.tools).toBeTruthy();
      expect(goal.next, goal.tools).toBeTruthy();
    }
    const solo = sourcesData.makers.find((maker) => maker.people === 1);
    const pair = sourcesData.makers.find((maker) => maker.people === 2);
    expect(solo?.work.some((item) => /payment/i.test(item))).toBe(false);
    expect(pair?.partner).toEqual({
      name: 'Aqiff Ieman Kamarulzaman',
      url: 'https://www.linkedin.com/in/aqiffiemankamarulzaman2007/',
    });
    expect(pair?.work.some((item) => /payment/i.test(item))).toBe(true);
    expect(sourcesData.aiHelp.map((entry) => entry.work)).toEqual([
      'Portfolio & software projects',
      'SCST1133 group coursework',
    ]);
    const sources = sourcesData.sourceGroups.flatMap((group) => group.sources);
    expect(sources).toHaveLength(14);
    expect(sources.some((source) => source.title === 'UTM Faculty of Computing logo')).toBe(true);
    for (const source of sources) {
      expect(source.by, source.title).toBeTruthy();
    }
    const links = sources.flatMap((source) => source.link ?? []);
    expect(new Set(links).size).toBe(links.length);
  });
});
