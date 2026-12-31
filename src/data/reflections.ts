import { ArtifactReflection } from '@/types';
import { aiHelp, flu, jomkerjaDesign, payments, survey, video } from '@/data/facts';

export const reflectionsData: ArtifactReflection[] = [
  {
    artifactGroup: 'design-thinking',
    artifactSlug: 'jomkerja',
    lesson: 'Ask real students before designing.',
    contributionAndPurpose:
      `As Group Leader of S03-G7, I designed the ${jomkerjaDesign.screens}-screen Figma prototype, authored the Level-0 and Level-1 Data Flow Diagrams and built the ${jomkerjaDesign.simulatedRows}-row simulated multi-faculty PostgreSQL/Python ETL pipeline to track student group contributions objectively across UTM faculties.`,
    learningAndApplication:
      'Applied all five Design Thinking phases alongside data engineering fundamentals: keying multi-site records by faculty_code, defining before-and-after cleaning rules and enforcing Malaysia PDPA 2010 SHA-256 student ID pseudonymization.',
    challengeAndDecision:
      `The main challenge was making sure the prototype solved a real multi-site data engineering problem instead of another task app. We grounded every feature in our real n = ${survey.students} student survey and n = ${survey.interviews} interviews, mapped ingestion to faculty dashboards and stated clearly that Phase 5 n = ${survey.simulatedAnswers} usability data was simulated.`,
    dataEngineeringConnection:
      'Directly addresses CLO3 by building a human-centered prototype grounded in the data engineering ecosystem and lifecycle—combining empirical problem framing, multi-source ingestion, relational storage, deterministic transformation and Malaysia PDPA 2010 governance.',
    nextImprovement:
      'Run live usability testing with student groups across FC, FKE and FKM to replace simulated Phase 5 responses with real empirical measurements.',
  },
  {
    artifactGroup: 'industry-talk',
    artifactSlug: 'creative-thinking',
    lesson: 'Question the problem before writing code.',
    contributionAndPurpose:
      'Wrote the Higher-Order Thinking Skills (HOTS) and CS/Data Engineering application sections of Group S03-G7’s report and created two diagrams mapping Bloom’s Taxonomy onto an incremental real-time fraud-detection pipeline.',
    learningAndApplication:
      'Dr. Zahari Othman’s workshop showed how critical, creative, mathematical and scientific thinking reinforce each other—and how metacognition stops engineers from writing code before questioning assumptions.',
    challengeAndDecision:
      'Fitting an eight-hour workshop, four thinking frameworks, citations and four individual reflections into three pages forced strict prioritization. Replacing long prose with two focused diagrams made the engineering connection clear immediately.',
    dataEngineeringConnection:
      'Directly addresses CLO1 by applying systems thinking to information technology and data-driven architectures—showing how Analyzing, Evaluating and Creating guide trade-offs in latency, storage, reliability and security.',
    nextImprovement:
      'Use a short pre-design trade-off checklist (assumptions, failure modes, alternatives) before starting future software or data pipeline work.',
  },
  {
    artifactGroup: 'industry-talk',
    artifactSlug: 'ortech-retail360',
    lesson: 'Agree on the data before building dashboards.',
    contributionAndPurpose:
      'Wrote the “What Project Management is” section of Group S03-G7’s report, using two published studies and the ORTECH talk to explain why teams should deliver accepted business outcomes, not only dashboards. I also wrote my own three-year reflection.',
    learningAndApplication:
      'The talk showed how analytics engineers replace manual Excel reporting across 10 branches with centralized pipelines governed by clear 12-week milestones and stakeholder sign-offs.',
    challengeAndDecision:
      'Retail360 was a practice case, so the challenge was using its idea on a real campus problem. We kept one agreed format for every site and used it in JomKerja, with a code for each faculty.',
    dataEngineeringConnection:
      'Directly addresses CLO1 and CLO2 by linking enterprise IT workflows to data engineering lifecycle construction—showing why standardized multi-site schemas and project governance matter as much as cloud tools.',
    nextImprovement:
      'Estimate data cleaning and stakeholder UAT buffers more accurately when scoping multi-source data projects.',
  },
  {
    artifactGroup: 'lifecycle-video',
    artifactSlug: 'formula-1',
    lesson: 'Explain the decision, not only the technology.',
    contributionAndPurpose:
      'Owned Stage 4 (Transformation) and Stage 5 (Serving) for Group S03-G7’s five-minute Formula 1 lifecycle video—scripting Slides 6–9, compiling Harvard citations on Slide 11 and presenting on camera.',
    learningAndApplication:
      `Studying Formula 1’s ${video.millionReadings}M+ readings-per-second telemetry clarified how raw sensor streams are denoised, normalized and joined with track context before serving live pit-wall strategy models and post-race analytics.`,
    challengeAndDecision:
      'Explaining high-throughput transformation and serving inside a 70-second personal speaking slot without losing technical precision was difficult. Anchoring points to concrete race decisions (tire degradation and undercut timing) kept the explanation clear.',
    dataEngineeringConnection:
      'Directly addresses CLO2 by constructing and explaining all five Data Engineering Lifecycle stages (Generation, Storage, Ingestion, Transformation, Serving) plus Security and Orchestration undercurrents on a real high-velocity domain.',
    nextImprovement:
      'Add a concise animated diagram showing millisecond latency budgets between trackside edge ingestion and factory cloud simulation.',
  },
  {
    artifactGroup: 'case-studies',
    artifactSlug: 'google-flu-trends',
    lesson: 'Check the data before blaming the model.',
    contributionAndPurpose:
      `Worked with Group S03-G7 to produce an ${flu.slides}-slide case study explaining why Google Flu Trends estimated an ${flu.googlePercent}% flu peak against the CDC’s ${flu.officialPercent}% despite large search volume.`,
    learningAndApplication:
      'Lazer et al.’s post-mortem showed the risk of "Big Data Hubris"—assuming query volume replaces clean sampling, change tracking and calibration against ground-truth CDC data.',
    challengeAndDecision:
      'Rather than framing the failure only as a modeling mistake, inspecting it through a data engineering lens surfaced the true root causes: frequent search changes and missing drift monitoring.',
    dataEngineeringConnection:
      'Directly addresses CLO1 and CLO2 by showing why reliable data collection, upstream schema-change tracking and data quality validation must come before predictive modeling.',
    nextImprovement:
      `Apply automated distribution-drift and holdout checks—like those in our ${payments.millions}M-row payment analytics pipeline—whenever working with evolving datasets.`,
  },
  {
    artifactGroup: 'case-studies',
    artifactSlug: 'eportfolio-architecture',
    lesson: 'Test a portfolio like a data pipeline.',
    contributionAndPurpose:
      `Planned and built this static GitHub Pages portfolio so lecturers and recruiters can review my projects, coursework and reflections in one place. ${aiHelp.thisSite}`,
    learningAndApplication:
      'Used Next.js and TypeScript to keep content in data files, apart from the page templates. Used Vitest and Playwright to check privacy, NDA rules, links, file sizes and layout, the way a pipeline checks data before anyone uses it.',
    challengeAndDecision:
      'I added my partner’s credit to the payment project, but it appeared on one page and not the others because the same fact was typed in several files. I treated it as a data quality problem. Shared facts now come from one file and tests catch any page that types its own copy.',
    dataEngineeringConnection:
      'Addresses CLO1 and CLO3 by applying system design, data validation, privacy protection and repeatable tests to a real website.',
    nextImprovement:
      'Run the browser tests in Firefox and Safari as well as Chromium, then watch real visitors use the site and fix where they get stuck.',
  },
];
