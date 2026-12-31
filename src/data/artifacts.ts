import { Artifact, ArtifactGroup } from '@/types';
import { aiHelp, flu, jomkerjaDesign, survey, video } from '@/data/facts';

export const artifactGroups: ArtifactGroup[] = [
  {
    slug: 'design-thinking',
    title: 'Design Thinking & Figma',
    shortTitle: 'Design Thinking & Figma',
    category: 'Design Thinking & Prototype',
    description:
      'Group S03-G7 (Tech Titans) coursework combining user research, Figma prototyping, Data Flow Diagrams and multi-faculty data engineering.',
    badge: 'Design Thinking',
  },
  {
    slug: 'industry-talk',
    title: 'Industry Talks',
    shortTitle: 'Industry Talks',
    category: 'Industry Engagement',
    description:
      'Academic reports, technical diagrams and reflections from SCST1133 guest speaker sessions on creative thinking and analytics engineering.',
    badge: 'Industry Talk',
  },
  {
    slug: 'lifecycle-video',
    title: 'Data Engineering Lifecycle Video',
    shortTitle: 'Lifecycle Video',
    category: 'Lifecycle Engineering',
    description:
      'Five-minute team video tracing Formula 1 car telemetry across all five data engineering lifecycle stages plus security and orchestration undercurrents.',
    badge: 'Video',
    single: true,
  },
  {
    slug: 'case-studies',
    title: 'Case Studies & Coursework',
    shortTitle: 'Case Studies & Work',
    category: 'Case Studies & Engineering',
    description:
      'Topic 3 Big Data case study (Google Flu Trends) and the static architecture of this GitHub Pages e-portfolio.',
    badge: 'Coursework',
  },
];

export const artifactsData: Artifact[] = [
  {
    group: 'design-thinking',
    slug: 'jomkerja',
    order: 1,
    itemLabel: 'Group S03-G7 Project',
    title: 'Group Assignment & Contribution Workspace (JomKerja)',
    shortName: 'JomKerja workspace project',
    madeBy: 'group',
    category: 'Design Thinking & Prototype',
    date: 'Dec 2026',
    status: 'in-progress',
    summary:
      'Five-phase Design Thinking and multi-site Data Engineering coursework project (Group S03-G7, Tech Titans) addressing uneven workloads, free-riding and opaque peer grading across UTM faculties (FC, FKE and FKM).',
    problemStatement:
      'UTM student groups face uneven workloads and free-riding because progress is scattered across WhatsApp, Google Docs and GitHub. Without structured contribution records, deadlines slip and peer grading becomes subjective.',
    solutionOverview:
      `Our four-member team ran Empathize, Define, Ideate, Prototype and Test phases grounded in a real UTM student survey (n = ${survey.students}) and three stakeholder interviews (including a Faculty of Computing lecturer). We built a ${jomkerjaDesign.screens}-screen clickable Figma prototype, Level-0 and Level-1 Data Flow Diagrams and a ${jomkerjaDesign.simulatedRows}-row simulated multi-faculty PostgreSQL/Python ETL pipeline keyed by faculty_code with Malaysia PDPA 2010 SHA-256 student ID pseudonymization.`,
    myContribution:
      `As Group Leader of S03-G7, I designed the ${jomkerjaDesign.screens}-screen Figma prototype, authored the Level-0 and Level-1 Data Flow Diagrams in draw.io, built the ${jomkerjaDesign.simulatedRows}-row simulated multi-faculty PostgreSQL/Python ETL pipeline with cleaning rules and coordinated team tasks on GitHub.`,
    technologiesUsed: [
      'Design Thinking (5 Phases)',
      `Figma (${jomkerjaDesign.screens}-Screen Prototype)`,
      'draw.io (Level-0/1 DFDs)',
      'PostgreSQL & Python ETL',
      'PDPA Pseudonymization (SHA-256)',
    ],
    deliverables: [
      {
        label: `Interactive Figma Prototype (${jomkerjaDesign.screens} Screens)`,
        format: 'FIGMA',
        url: 'https://www.figma.com/proto/XTq5hgKjSCTvnDoUXtBeXt?node-id=6-2&starting-point-node-id=6-2',
      },
      {
        label: 'Final Report PDF, 4–5 Min Video & Pecha Kucha Slides',
        format: 'IN PROGRESS',
      },
    ],
    keyLessons: [
      `Empirical research (n = ${survey.students} survey showing 75.7% experienced unequal workload and 83.7% wanted contribution tracking) kept the design anchored to real student problems.`,
      'A data engineering prototype requires ingestion plans, schema contracts (faculty_code), cleaning rules and PDPA governance—not just UI mockups.',
      'Distinguishing real survey data from simulated evaluation data keeps academic reporting transparent.',
    ],
    honestyNote:
      `Phase 1 survey (n = ${survey.students}) and stakeholder interviews (n = ${survey.interviews}) are real empirical data; Phase 5 evaluation responses (n = ${survey.simulatedAnswers}) and the ${jomkerjaDesign.simulatedRows}-row multi-faculty dataset were simulated for prototype validation. Final report PDF, walkthrough video and Pecha Kucha slides are currently being finalized.`,
    media: [
      {
        src: '/images/scst1133/dt-survey-findings.webp',
        alt: `UTM Student Group Assignment Survey Findings chart (n = ${survey.students})`,
        caption: `Phase 1 survey findings (n = ${survey.students} UTM students) showing workload inequality (75.7%) and requested features.`,
        width: 1600,
        height: 913,
        aspect: 'wide',
      },
      {
        src: '/images/scst1133/jomkerja-dfd-level0-level1.webp',
        alt: 'Level-0 Context Diagram and Level-1 Detailed Data Flow Diagram for JomKerja Data Platform',
        caption: 'Level-0 and Level-1 Data Flow Diagrams tracing multi-faculty ingestion, cleaning, PostgreSQL storage and serving.',
        width: 1600,
        height: 1843,
        aspect: 'landscape',
      },
    ],
  },
  {
    group: 'industry-talk',
    slug: 'creative-thinking',
    order: 1,
    itemLabel: 'Industry Talk 1',
    title: 'Creative Thinking & Higher-Order Thinking Skills in Computing',
    shortName: 'Creative Thinking talk',
    madeBy: 'group',
    category: 'Industry Engagement',
    date: '3 Nov 2026',
    status: 'completed',
    host: 'Dr. Zahari Othman · Director, Centre for Teaching Thinking & Innovation (CenT-TI)',
    venue: 'BK1, Block N28, Faculty of Computing, UTM',
    summary:
      'Three-page academic report, two custom engineering diagrams and individual three-year reflections from Dr. Zahari Othman’s workshop on Critical, Creative, Mathematical, Scientific and Higher-Order Thinking Skills (HOTS).',
    problemStatement:
      'How do structured thinking frameworks help Computer Science and Data Engineering undergraduates break down ambiguous problems and evaluate technical trade-offs responsibly?',
    solutionOverview:
      'With Group S03-G7 (Tech Titans), I combined workshop insights and peer-reviewed literature (Anderson & Krathwohl, Wing, Jiang et al.) into a three-page Harvard-referenced report submitted to UTM e-Learning and shared on GitHub and LinkedIn.',
    myContribution:
      'Wrote the Higher-Order Thinking Skills (HOTS) and CS/Data Engineering application sections, created two diagrams (Revised Bloom’s Taxonomy HOTS pyramid and a real-time fraud-detection pipeline mapping Analyzing, Evaluating and Creating) and wrote my personal three-year Data Engineering reflection.',
    technologiesUsed: [
      'Academic Technical Writing',
      'Harvard (UTM) Referencing',
      'HOTS & Systems Thinking',
      'Technical Diagramming',
      'GitHub Collaboration',
    ],
    deliverables: [
      {
        label: 'Group S03-G7 Academic Report (3 Pages)',
        format: 'PDF',
        url: '/artifacts/scst1133-talk-1-creative-thinking-s03-g7.pdf',
      },
      {
        label: 'Public GitHub Report Repository',
        format: 'GITHUB',
        url: 'https://github.com/amir-mujahid/industry-talk-creative-thinking/blob/main/report/S03-G7.pdf',
      },
      {
        label: 'Group Report LinkedIn Post',
        format: 'LINKEDIN',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7531732374850805761/',
      },
      {
        label: 'Personal Reflection LinkedIn Post',
        format: 'LINKEDIN',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7525124999276298240/',
      },
    ],
    keyLessons: [
      'Critical evaluation should come before creative ideation so engineering designs stay grounded in real constraints.',
      'Mapping Bloom’s HOTS (Analyzing, Evaluating, Creating) onto a concrete pipeline connects theory to production systems.',
      'Clear diagrams communicate multi-stage architecture faster than dense paragraphs.',
    ],
    media: [
      {
        src: '/images/scst1133/hots-bloom-taxonomy.webp',
        alt: 'Revised Bloom Taxonomy diagram illustrating Higher-Order Thinking Skills',
        caption: 'Diagram separating Lower-Order Thinking Skills from Higher-Order Thinking Skills (Analyzing, Evaluating, Creating).',
        width: 1600,
        height: 753,
        aspect: 'wide',
      },
      {
        src: '/images/scst1133/hots-cs-de-pipeline.webp',
        alt: 'Applying HOTS in Computer Science and Data Engineering real-time fraud detection pipeline',
        caption: 'Diagram mapping HOTS cognitive levels onto an incremental real-time fraud-detection pipeline.',
        width: 1600,
        height: 736,
        aspect: 'wide',
      },
    ],
  },
  {
    group: 'industry-talk',
    slug: 'ortech-retail360',
    order: 2,
    itemLabel: 'Industry Talk 2',
    title: 'ORTECH Analytics Engineering — Project Retail360 Case Study',
    shortName: 'ORTECH Retail360 talk',
    madeBy: 'group',
    category: 'Industry Engagement',
    date: '24 Nov 2026',
    status: 'completed',
    host: 'Muhammad Haziq · Manager, Analytics Engineering, ORTECH',
    venue: 'DK7, Block N24, Universiti Teknologi Malaysia',
    summary:
      'Academic report and consulting case analysis showing how analytics engineers replace fragmented multi-branch Excel workflows (Project Retail360, a fictional chain of 10 Klang Valley stores) with standardized pipelines and disciplined project delivery.',
    problemStatement:
      'When ten retail branches submit weekly Excel files merged manually at headquarters, schema drift and copy-paste errors break reporting. How do analytics engineers scope and deliver a reliable data platform within a 12-week timeline?',
    solutionOverview:
      'Studied ORTECH’s Project Retail360 case from the talk, then worked with Group S03-G7 to write a three-page Harvard-referenced report covering ORTECH’s data engineering workflow, project management lifecycle and individual three-year career reflections.',
    myContribution:
      'Researched and wrote the “What Project Management is” section of Group S03-G7’s report using two published studies and wrote my own three-year reflection.',
    technologiesUsed: [
      'Analytics Engineering',
      'Multi-Site Ingestion Design',
      'Data Project Management',
      'Harvard (UTM) Referencing',
    ],
    deliverables: [
      {
        label: 'Group S03-G7 ORTECH Report PDF (GitHub)',
        format: 'PDF',
        url: 'https://github.com/seahjiaxuan0364/ASSIGNMENT-2-ORTECH-S03-G7-/blob/main/Report%20Assignment%202%20-%20Industrial%20Talk%20ORTECH_261218_150108.PDF',
      },
      {
        label: 'Group S03-G7 LinkedIn Submission Post',
        format: 'LINKEDIN',
        url: 'https://lnkd.in/p/gb925-xX',
      },
    ],
    keyLessons: [
      'Data engineering starts by diagnosing manual operational bottlenecks (such as branch spreadsheets) before choosing tools.',
      'Standardized multi-site contracts with explicit site keys directly informed our SCST1133 Design Thinking schema.',
      'Scoping milestones, managing stakeholders and validating outputs early matter as much as writing SQL or Python.',
    ],
  },
  {
    group: 'lifecycle-video',
    slug: 'formula-1',
    order: 1,
    itemLabel: 'Case Study #27',
    title: 'Formula 1 Telemetry — The Data Engineering Lifecycle',
    shortName: 'Formula 1 lifecycle video',
    madeBy: 'group',
    category: 'Lifecycle Engineering',
    date: '30 Nov 2026',
    status: 'completed',
    summary:
      `Five-minute team presentation video (Group S03-G7, Case Study #27 Formula 1) tracing over ${video.millionReadings} million car sensor readings per second across Generation, Storage, Ingestion, Transformation and Serving—with Security and Orchestration undercurrents.`,
    problemStatement:
      'How do Formula 1 teams process high-velocity telemetry from hundreds of car sensors under strict trackside latency limits while protecting data integrity and competitive security?',
    solutionOverview:
      'Built a 12-slide Canva deck and recorded a five-minute YouTube video where all four team members presented on camera with captions, chapter timestamps and Harvard (UTM) citations.',
    myContribution:
      'Owned Stage 4 (Transformation) and Stage 5 (Serving)—scripting and presenting Slides 6–9 and compiling Harvard citations on Slide 11, explaining how raw time-series telemetry is cleaned, enriched with tire/track context and served to live pit-wall strategy models.',
    technologiesUsed: [
      'Data Engineering Lifecycle',
      'Streaming & Batch Transformation',
      'Real-Time Serving Systems',
      'Security & Orchestration Undercurrents',
      'Canva & Video Production',
    ],
    embedVideoId: video.id,
    deliverables: [
      {
        label: `Watch Published YouTube Video (${video.length})`,
        format: 'YOUTUBE',
        url: video.url,
      },
      {
        label: 'Canva 12-Slide Presentation Deck',
        format: 'CANVA',
        url: 'https://www.canva.com/design/DAHbjR0EMUs/rvzFO3tCgZmX51-cpFM5pw/edit',
      },
    ],
    keyLessons: [
      'Each lifecycle stage relies on the previous one: noisy sensor streams cannot power race strategy without cleaning and unit normalization.',
      'Serving creates measurable value by turning transformed telemetry into split-second pit-wall calls and post-race modeling.',
      'Security (protecting telemetry) and Orchestration (coordinating streaming and batch jobs) run continuously across all five stages.',
    ],
    media: [
      {
        src: '/images/scst1133/f1-lifecycle-thumbnail.webp',
        alt: 'SCST1133 Group S03-G7 Data Engineering Lifecycle Formula 1 video thumbnail',
        caption: 'Group S03-G7 video thumbnail mapping Formula 1 telemetry across all five Data Engineering Lifecycle stages.',
        width: 1280,
        height: 720,
        aspect: 'wide',
      },
    ],
  },
  {
    group: 'case-studies',
    slug: 'google-flu-trends',
    order: 1,
    itemLabel: 'Topic 3 Case Study',
    title: 'Google Flu Trends — Big Data Quality, Drift & Reproducibility',
    shortName: 'Google Flu Trends case study',
    madeBy: 'group',
    category: 'Case Studies & Engineering',
    date: '19 Nov 2026',
    status: 'completed',
    summary:
      `Eight-slide analytical case study (Group S03-G7) examining why Google Flu Trends estimated an ${flu.googlePercent}% flu peak against the CDC’s ${flu.officialPercent}%—linking Big Data Hubris, algorithm drift and data quality to foundational data engineering.`,
    problemStatement:
      'Why did a prominent Big Data forecasting system backed by massive search volume fail in production despite strong initial correlation?',
    solutionOverview:
      'Evaluated Lazer et al.’s post-mortem of Google Flu Trends across Topic 3 themes: separating data volume from quality, tracing how frequent search changes affected what people searched for and outlining reliable collection, validation and hybrid public-health integration.',
    myContribution:
      `This was group work. All four members of S03-G7 made the ${flu.slides}-slide deck together.`,
    technologiesUsed: [
      'Data Quality Analysis',
      'Big Data Systems Thinking',
      'Drift & Reproducibility',
      'Technical Presentation',
    ],
    deliverables: [
      {
        label: `Google Flu Trends Case Study Deck (${flu.slides} Slides)`,
        format: 'PDF',
        url: '/artifacts/scst1133-topic-3-google-flu-trends-s03-g7.pdf',
      },
    ],
    keyLessons: [
      'Data volume never compensates for biased sampling, unchecked upstream changes or missing ground-truth calibration.',
      'Upstream product changes (such as search autocomplete tweaks) silently break downstream models without lineage and drift checks.',
      'Reliable analytics depends on clean collection, validation and reproducibility before predictive modeling.',
    ],
  },
  {
    group: 'case-studies',
    slug: 'eportfolio-architecture',
    order: 2,
    itemLabel: 'Individual Coursework',
    title: 'Building & Testing This Portfolio',
    shortName: 'This portfolio',
    madeBy: 'solo',
    category: 'Case Studies & Engineering',
    date: 'Dec 2026',
    status: 'completed',
    summary:
      'A static GitHub Pages portfolio with automated checks for privacy, NDA rules, links, file sizes and layout.',
    problemStatement:
      'Static portfolios can break quietly. One edit can leave broken links, heavy images, pages too wide for a phone or accidental private details.',
    solutionOverview:
      'Built with Next.js and TypeScript. Names, numbers and credits used on more than one page come from one shared file. Unit and browser tests check privacy, NDA rules, internal links, accessibility, a 250 KB limit for each image and layouts from 320px to 1440px wide. The NDA check runs on my computer so that private terms stay out of the public code. GitHub Actions runs the rest before publishing to GitHub Pages. A failed check stops the site from publishing.',
    myContribution:
      `Planned this site, checked every project fact against its source and take responsibility for all content and reflections. ${aiHelp.thisSite}`,
    technologiesUsed: [
      'Next.js',
      'TypeScript',
      'Playwright & Vitest',
      'GitHub Actions',
      'GitHub Pages',
    ],
    deliverables: [
      {
        label: 'GitHub Pages Source Repository',
        format: 'GITHUB',
        url: 'https://github.com/amir-mujahid/amir-mujahid.github.io',
      },
      {
        label: 'Live Published Portfolio',
        format: 'WEB',
        url: 'https://amir-mujahid.github.io/',
      },
    ],
    keyLessons: [
      'Automated tests repeat the same privacy, NDA and link checks every time, so I do not rely on memory.',
      'A fact stored once can be changed once. Copies of a fact drift apart.',
      'Fixed size limits for images and fonts stop pages from getting heavier as work is added.',
    ],
  },
];

export const portfolioChecks = [
  { name: 'Privacy & NDA rules', problem: 'A phone number or NDA term' },
  { name: 'Links & files', problem: 'A broken link or missing file' },
  { name: 'Image & font sizes', problem: 'An oversized image or font' },
  { name: 'Phone & desktop layout', problem: 'A page too wide for a phone' },
];

export function getArtifactGroup(slug: string): ArtifactGroup | undefined {
  return artifactGroups.find((g) => g.slug === slug);
}

export function getArtifactsByGroup(groupSlug: string): Artifact[] {
  return artifactsData
    .filter((a) => a.group === groupSlug)
    .sort((a, b) => a.order - b.order);
}

export function getArtifact(groupSlug: string, itemSlug: string): Artifact | undefined {
  return artifactsData.find((a) => a.group === groupSlug && a.slug === itemSlug);
}

export function hasRealUrl(url?: string): boolean {
  return !!url && url !== '#';
}
