import { ExternalProject } from '@/types';
import { ctf, payments } from '@/data/facts';

export const externalProjectsData: ExternalProject[] = [
  {
    slug: 'jomkerja',
    title: 'JomKerja',
    seoTitle: 'JomKerja — Full-Stack Next.js & PostgreSQL Platform | Amir Mujahid',
    seoDescription:
      'Production Next.js and Supabase PostgreSQL platform for rubric-based group work, read-only GitHub/Drive/Figma proof and deterministic fairness scoring. 672+ tests.',
    shortName: 'JomKerja',
    creditName: 'JomKerja web platform',
    madeBy: 'solo',
    blurb: 'Splits group assignments fairly and shows who did what. Live at jomkerja.app.',
    area: 'Web platform',
    problemLine: 'Group assignments often end with uneven work and no proof of who did what.',
    answerLine:
      'JomKerja splits the brief by marks, then scores each member from verified work.',
    domain: 'Full-Stack SaaS & AI Workspace',
    tagline:
      'Production Next.js and PostgreSQL workspace that splits briefs by rubric marks, pulls read-only GitHub, Google Drive and Figma proof and calculates contribution scores deterministically.',
    period: 'Dec 2026 – Present',
    role: 'Solo Full-Stack Engineer & Architect',
    summary:
      'Teams join via a shareable link with optional scrypt-hashed PINs, assign rubric-weighted tasks, connect real commits and document revisions and export an A4 lecturer contribution report.',
    problem:
      'Student project teams lose track of work across chat apps and cloud drives. When deadlines hit, peer grading falls back on opinion instead of verifiable contribution records.',
    architecture: [
      'Next.js App Router, React and strict TypeScript powering 42+ schema-validated REST API routes on Supabase PostgreSQL (14 SQL migrations with Row-Level Security), Realtime broadcast and private storage.',
      'Deterministic fairness engine that calculates member shares strictly from approved deliverables, pending review weight and on-time completion so AI never guesses or inflates grades.',
      'Encrypted read-only OAuth connectors syncing GitHub commit graphs, Google Docs/Sheets/Slides revisions and Figma version timelines.',
      'Multi-provider AI router powering Sifu (cited room Q&A, rubric proof review, grade prediction, workload rebalance proposals and slide/Q&A planning) with prompt-injection fencing and deterministic offline fallbacks.',
      'Companion 26-page help centre at docs.jomkerja.app paired with hourly scheduled email and Discord deadline reminders.',
    ],
    highlights: [
      'Verified by 481 unit tests, 143 integration tests and 48 Playwright end-to-end tests across desktop and mobile viewports.',
      'Zero-signup room entry protected by per-member scrypt PINs, atomic attempt lockouts and signed HTTP-only session cookies.',
      'Exports print-ready A4 PDF and Markdown lecturer reports detailing task ownership, verified proofs, tool activity and chronological audit logs.',
    ],
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Supabase',
      'Playwright & Vitest',
    ],
    metrics: [
      { label: 'Automated Tests', value: '672+' },
      { label: 'API Routes', value: '42+' },
      { label: 'SQL Migrations', value: '14' },
      { label: 'Help Centre Pages', value: '26' },
    ],
    links: [
      { label: 'Live Platform (jomkerja.app)', url: 'https://jomkerja.app', kind: 'live' },
      { label: 'Help Centre (docs.jomkerja.app)', url: 'https://docs.jomkerja.app', kind: 'docs' },
      {
        label: 'Watch Launch Walkthrough',
        url: 'https://www.youtube.com/watch?v=ph4yXg2zjCU',
        kind: 'video',
      },
      {
        label: 'LinkedIn Launch Post',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7535749588801044480/',
        kind: 'post',
      },
    ],
    media: [
      {
        src: '/images/projects/jomkerja/landing-hero.webp',
        alt: 'JomKerja production landing page and quick room creator',
        caption: 'Landing page with zero-signup room creation and read-only evidence overview.',
        width: 1600,
        height: 1000,
        aspect: 'landscape',
      },
      {
        src: '/images/projects/jomkerja/step-order.webp',
        alt: 'JomKerja Step-by-Step task dependency map view',
        caption: 'Step Order dependency graph showing task prerequisites, mark weights and owners.',
        width: 1600,
        height: 1000,
        aspect: 'landscape',
      },
      {
        src: '/images/projects/jomkerja/team-fairness.webp',
        alt: 'JomKerja deterministic Team Fairness dashboard',
        caption: 'Team Fairness dashboard comparing verified marks, on-time rates and connected work proof.',
        width: 1600,
        height: 1000,
        aspect: 'landscape',
      },
      {
        src: '/images/projects/jomkerja/git-graph.webp',
        alt: 'JomKerja GitHub commit graph and contributor share',
        caption: 'Read-only GitHub branch graph showing per-contributor commit share.',
        width: 1600,
        height: 1000,
        aspect: 'landscape',
      },
    ],
  },
  {
    slug: 'payment-pipeline-analytics',
    title: `${payments.millions}M-Row Financial Payment Pipeline & Anomaly Analytics`,
    seoTitle: `${payments.millions}M-Row Payment Pipeline in DuckDB & Python | Amir Mujahid`,
    seoDescription:
      `DuckDB, Python and Apache Parquet pipeline processing ${payments.millions}M synthetic SWIFT-format payments (${payments.rawGb} GB to ${payments.parquetGb} GB) with ${payments.trainMillions}M/${payments.holdoutMillions}M holdout validation and scam detection.`,
    shortName: 'Payment Pipeline',
    creditName: `${payments.millions}M-row payment data pipeline`,
    madeBy: 'pair',
    blurb: `Built with ${payments.partner.name} in Python and DuckDB on a synthetic SWIFT-format benchmark.`,
    area: 'Data engineering',
    problemLine: `${payments.millions} million payments. Which ones are scams?`,
    answerLine:
      'Following the money to shared mule accounts separates three scam types from normal payments. The data is synthetic.',
    domain: 'Data Engineering, Data Science & Analytics',
    tagline:
      `DuckDB, Python and Apache Parquet pipeline processing ${payments.millions} million synthetic SWIFT-format payments with ${payments.trainMillions}M/${payments.holdoutMillions}M temporal holdout validation and multi-mechanism scam detection.`,
    period: 'Nov 2026',
    role: 'Data Engineer & Analyst',
    collaborator: payments.partner,
    summary:
      `Built with ${payments.partner.name}, this pipeline compresses ${payments.rawGb} GB of raw cross-border payment logs into ${payments.parquetGb} GB ZSTD Parquet, engineers 40 temporal and network features and proves fraud and simulation rules on an unseen ${payments.holdoutMillions}M-row holdout split.`,
    problem:
      `A ${payments.millions}-million-row payment log breaks spreadsheets and naive in-memory scripts. Without columnar storage and strict temporal splits, quality profiling and fraud detection leak future data or fail silently.`,
    architecture: [
      `Streaming CSV ingestion via DuckDB into ZSTD Parquet cut raw storage from ${payments.rawGb} GB to ${payments.parquetGb} GB (${payments.smallerPercent}% smaller) with 0 rejected rows and 0 type-cast errors across all ${payments.millions},000,000 transactions.`,
      `Feature engineering generated 40 derived columns (62 total columns in ${payments.featureGb} GB Parquet) split strictly by timestamp into ${payments.trainMillions},000,000 training rows and ${payments.holdoutMillions},000,000 out-of-time holdout rows.`,
      `Validated 10 behavioral domains out-of-time: log-normal amounts with native-currency rounding (KS = 0.0071 on holdout), exact FX conversion counts (100.00% across ${payments.fxCheckedMillions}M rows), routing hop decay, path-sum duration modeling (R² = 0.989 on ${payments.holdoutMillions}M holdout), diurnal timing, IBAN partitioning and bilateral network stickiness.`,
      'Separated five distinct anomaly and fraud patterns (AUC 0.943 to 1.000) and uncovered an 845–1,068 account shared mule pool with 53–67% holdout capture. Negative results where recall labels matched baseline noise were reported explicitly.',
      'Automated HTML-to-PDF reporting compiled charts and analytical summaries directly from pipeline outputs.',
    ],
    highlights: [
      `Compressed ${payments.rawGb} GB raw CSV to ${payments.parquetGb} GB ZSTD Parquet (${payments.smallerPercent}% reduction) with strict schema validation and zero dropped rows.`,
      `Proved simulation accuracy on an unseen ${payments.holdoutMillions}M holdout split (KS = 0.0071 on payment amounts; R² = 0.989 on settlement duration).`,
      'Documented confounder controls and negative hypotheses alongside high-AUC scam signatures.',
    ],
    techStack: [
      'Python',
      'SQL',
      'DuckDB',
      'Apache Parquet',
      'Polars & Pandas',
      'scikit-learn',
    ],
    metrics: [
      { label: 'Rows Processed', value: `${payments.millions}M` },
      { label: 'Storage Compression', value: `${payments.rawGb} -> ${payments.parquetGb} GB` },
      { label: 'Holdout Split', value: `${payments.trainMillions}M / ${payments.holdoutMillions}M` },
      { label: 'Duration Fit (R²)', value: '0.989' },
    ],
    links: [],
    media: [
      {
        src: '/images/projects/payment-pipeline/holdout-amount-simulation.webp',
        alt: 'Holdout payment amount distribution and quantile reproduction error chart',
        caption: `${payments.holdoutMillions}M holdout validation of log-normal native-currency amount simulation (KS = 0.0071).`,
        width: 1600,
        height: 825,
        aspect: 'wide',
      },
      {
        src: '/images/projects/payment-pipeline/holdout-duration-simulation.webp',
        alt: 'Settlement duration density and p01 to p99 quantile reproduction chart',
        caption: `Path-sum duration model matching ${payments.holdoutMillions}M holdout quantiles from p01 to p99 (R² = 0.989).`,
        width: 1400,
        height: 1000,
        aspect: 'wide',
      },
      {
        src: '/images/projects/payment-pipeline/anomaly-signatures-heatmap.webp',
        alt: 'Structural signature heatmap across payment anomaly classes',
        caption: 'Signature matrix separating five anomaly mechanisms while flagging baseline-level recall noise.',
        width: 1600,
        height: 829,
        aspect: 'wide',
      },
      {
        src: '/images/projects/payment-pipeline/burst-and-mule-network.webp',
        alt: 'Repeat-pair burst dynamics and shared scam mule pool holdout hit rate',
        caption: 'Burst timing and holdout verification showing 53–67% hit rates across the shared scam mule pool.',
        width: 1600,
        height: 774,
        aspect: 'wide',
      },
    ],
  },
  {
    slug: 'enterprise-cloud-systems',
    title: 'Enterprise Cloud Decision-Support & Lab Operations Systems',
    seoTitle: 'Enterprise Azure & Power Platform Architecture | Amir Mujahid',
    seoDescription:
      'Sanitized architecture of a Microsoft Azure Next.js and PostgreSQL decision platform with Entra ID RBAC, immutable audit logs and Power Platform lab tracking.',
    shortName: 'Enterprise Cloud',
    creditName: 'Enterprise cloud platforms',
    madeBy: 'solo',
    blurb: 'Two internal platforms: traceable technical selection and lab man-hour tracking.',
    area: 'Azure and Power Platform',
    problemLine: 'Engineers worked from separate Excel files that drifted apart.',
    answerLine:
      'I built one platform with versioned reference data plus a second system for lab man-hours.',
    domain: 'Enterprise Cloud & Architecture',
    tagline:
      'Sanitized architecture of two internal enterprise systems: a Microsoft Azure Next.js and PostgreSQL decision platform plus a Power Platform lab operations suite.',
    period: 'Jun 2026 – Dec 2026',
    role: 'Full-Stack Software Engineer',
    summary:
      'Replaced disconnected local spreadsheets with two governed internal platforms built around versioned reference data, Microsoft Entra ID security, append-only audit trails and automated multi-layer testing.',
    problem:
      'Disconnected Excel workbooks caused version drift, inconsistent engineering recommendations, zero audit traceability and rising Microsoft 365 licensing friction.',
    architecture: [
      'Decision-Support Platform on Azure: Single Next.js and TypeScript modular monolith running on Azure App Service (Linux) with private-network Azure Database for PostgreSQL Flexible Server.',
      'Versioned Master Data & Deterministic Engine: Reference workbook uploads create immutable snapshots with single-transaction activation, non-destructive rollback, version-checked caching and full traceability linking every recommendation to its exact catalogue version.',
      'Enterprise Identity & Audit Baseline: Microsoft Entra ID (OIDC/OAuth2 + MFA + Conditional Access with zero local passwords), backend-enforced RBAC with separation of duties (submitters cannot self-approve), Azure Key Vault via Managed Identity, OWASP ASVS Level 1/2 controls and INSERT-only database audit tables.',
      'Prototype Verification: Validated core selection and security flows on synthetic data using AES-256-GCM encryption at rest, nonce-based CSP, hardened security headers and 99/99 passing automated tests before moving to Azure.',
      'Lab Operations Platform: Built a TypeScript and Entra ID web interface compiled into a Power Apps Generative Page backed by Microsoft Dataverse, alongside Python YAML compilers generating Canvas Apps for both Dataverse and SharePoint Lists to lower licensing overhead.',
    ],
    highlights: [
      'Authored a full Technical Architecture Proposal covering DEV/UAT/PROD promotion, RPO/RTO recovery, CI/CD release handovers and threat modeling.',
      'Automated 99 Vitest and Playwright tests (System 1) alongside 20+ Vitest suites, Python YAML schema validators and Power Fx formula verification (System 2).',
      'Kept cloud operations lean on managed Azure services without unnecessary microservices or Kubernetes overhead.',
    ],
    techStack: [
      'TypeScript',
      'Next.js',
      'Microsoft Azure',
      'PostgreSQL',
      'Microsoft Entra ID',
      'Power Platform & Dataverse',
    ],
    metrics: [
      { label: 'Core Automated Tests', value: '99/99' },
      { label: 'Verification Layers', value: 'UI · API · Schema' },
      { label: 'Security Baseline', value: 'OWASP ASVS' },
      { label: 'Audit Table Policy', value: 'INSERT-Only' },
    ],
    links: [],
    media: [],
    confidentialityNote:
      'Proprietary business rules, internal organizational details, operational datasets, internal domains and corporate architecture diagrams are omitted to protect employer confidentiality.',
  },
  {
    slug: 'cm-study-guide',
    title: 'CM Study Guide',
    seoTitle: 'CM Study Guide — Kotlin & Jetpack Compose Android App | Amir Mujahid',
    seoDescription:
      'Native Kotlin and Jetpack Compose Android app diagnosing 6 thermochemistry error types with dynamic problem generation, offline sync and Baseline Profiles.',
    shortName: 'CM Study Guide',
    creditName: 'CM Study Guide Android app',
    madeBy: 'solo',
    blurb: 'Android chemistry practice that tells students which kind of mistake they made.',
    area: 'Android app',
    problemLine: 'A wrong answer does not tell a student what went wrong.',
    answerLine:
      'This Android app checks each step of a chemistry calculation and names the mistake.',
    domain: 'Native Android & EdTech',
    tagline:
      'Native Kotlin and Jetpack Compose Android app diagnosing 6 thermochemistry error types with dynamic problem generation, timed exams and offline sync.',
    period: 'Jan 2026 – Jun 2026',
    role: 'Solo Android & Backend Developer',
    summary:
      'Built for Malaysian Matriculation science students, CM Study Guide validates 6-step calorimetry calculations, classifies the exact mistake made at each step and tracks weighted per-skill mastery across Learn and Timed Exam modes.',
    problem:
      'Binary multiple-choice quizzes mark an answer wrong without showing whether the student missed the concept, formula, stoichiometry, arithmetic, sign or unit.',
    architecture: [
      'Clean Architecture and MVVM across 249 Kotlin files built with Jetpack Compose, dependency injection and Kotlin Coroutines.',
      'Runtime Problem Generator consuming answer-free templates to randomize numeric inputs, compute limiting-reactant stoichiometry and derive signed enthalpy targets on the fly.',
      '6-Error Diagnostic Validator classifying mistakes into CONCEPTUAL, FORMULA, STOICHIOMETRY, CALCULATION, SIGN and UNIT errors paired with weighted mastery states (STRONG, IMPROVING, WEAK and CRITICAL).',
      'Offline-first Guest Mode with local persistence and background cloud sync connected to Firebase Auth, Firestore (monotonic XP security rules) and crash/analytics telemetry.',
      'Compiled Android Baseline Profiles for faster cold startup, paired with a 54-page public documentation portal and Google Play .aab release builds.',
    ],
    highlights: [
      'Shipped 168 commits from v1.0 to v2.1.1 with 6 Google Play .aab bundles built for Internal and Closed Testing tracks.',
      'Built a custom chemical formula renderer and exam-safe ambient audio controller natively in Jetpack Compose.',
      'Published open technical documentation covering architecture, mastery formulas and release engineering.',
    ],
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'Android',
      'Firebase',
      'Clean Architecture & MVVM',
    ],
    metrics: [
      { label: 'Version', value: 'v2.1.1' },
      { label: 'Kotlin Files', value: '249' },
      { label: 'Error Classes', value: '6 Types' },
      { label: 'Commits', value: '168' },
    ],
    links: [
      {
        label: 'Live Documentation (cm-study-guide.web.app)',
        url: 'https://cm-study-guide.web.app/docs/',
        kind: 'docs',
      },
    ],
    media: [
      {
        src: '/images/projects/cm-study-guide/feature-graphic.webp',
        alt: 'CM Study Guide Google Play feature graphic',
        caption: 'CM Study Guide v2 Play Store banner highlighting Learn Mode, Exam Mode and Leaderboard.',
        width: 1024,
        height: 500,
        aspect: 'wide',
      },
      {
        src: '/images/projects/cm-study-guide/onboarding-modes.webp',
        alt: 'CM Study Guide onboarding screen for Learn and Exam modes',
        caption: 'Compose onboarding introducing practice and timed exam modes.',
        width: 1344,
        height: 2992,
        aspect: 'portrait',
      },
      {
        src: '/images/projects/cm-study-guide/home-dashboard.webp',
        alt: 'CM Study Guide home dashboard with mode selection and formulas',
        caption: 'Home dashboard with daily practice, exam entry and quick formula cards.',
        width: 1344,
        height: 2992,
        aspect: 'portrait',
      },
      {
        src: '/images/projects/cm-study-guide/exam-step-mode.webp',
        alt: 'CM Study Guide step-by-step timed exam problem screen',
        caption: 'Timed Exam Mode rendering dynamically generated thermochemistry calculations.',
        width: 1344,
        height: 2992,
        aspect: 'portrait',
      },
    ],
  },
  {
    slug: 'growbot',
    title: 'GrowBot — Smart IoT Bell Jar System',
    seoTitle: 'GrowBot — ESP32 IoT & Android Telemetry System | Amir Mujahid',
    seoDescription:
      'MASCar ’25 Gold Medal smart plant enclosure combining 5-sensor ESP32 firmware, Cloud Firestore telemetry and a 116-file Jetpack Compose Android control app.',
    shortName: 'GrowBot',
    creditName: 'GrowBot plant enclosure',
    madeBy: 'team',
    blurb: 'Smart plant enclosure with a live Android dashboard. I led the team and built the app.',
    area: 'IoT and Android',
    problemLine: 'Every plant needs its own level of water, light and air.',
    answerLine:
      'GrowBot reads enclosure sensors, compares them against the plant profile and adjusts hardware automatically. The Android app displays live telemetry and sends remote commands.',
    domain: 'Embedded IoT & Android',
    tagline:
      'MASCar ’25 Gold Medal & Best Sensor Invention winner pairing 5-sensor ESP32 automation firmware with a 116-file Jetpack Compose Android monitoring app.',
    period: 'Sep 2025',
    role: 'Team Leader & Lead Mobile App Developer (Hardware Led by Teammate)',
    summary:
      'Inside a sensor-instrumented bell jar, the ESP32 polls five environmental channels, runs irrigation, ventilation and grow lights from cloud-synced plant profiles and streams live readings to a native Android control app.',
    problem:
      'Keeping soil moisture, humidity, temperature and light cycles inside species-specific bounds manually is unreliable without continuous sensor telemetry and remote overrides.',
    architecture: [
      'Modular ESP32 C++ Firmware (v8.1 across 15 modules): Polls temperature/humidity, soil moisture, light, plant-height and water-tank sensors every 5 seconds. Syncs Cloud Firestore every 7 seconds and checks remote actuator commands every 500 ms.',
      'Autonomous Hardware Control: Drives a water pump relay, ventilation servo, LED grow lights and an LCD status display with an embedded WiFi captive portal for quick field setup.',
      'Native Android App (116 Kotlin files in Jetpack Compose): Includes QR device pairing, live sensor dashboard with local weather cards, instant manual actuator overrides and push alerts.',
      'Plant Profile Sync: Integrates external plant-care APIs so users search species requirements, customize environmental thresholds and push target ranges directly to the ESP32 through Firestore.',
    ],
    highlights: [
      'Won Gold Medal & Best Sensor Invention Award at MASCar ’25 (Sep 2025, Kolej Matrikulasi Johor).',
      'Led system integration, cloud telemetry schema and 100% of the 116-file Android codebase while coordinating with the hardware lead.',
      'Documented wiring schematics, firmware control loops and user manuals in a 53-page technical report.',
    ],
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'Firebase',
      'ESP32 (C++)',
      'REST APIs',
    ],
    metrics: [
      { label: 'Award', value: 'MASCar ’25 Gold' },
      { label: 'Special Prize', value: 'Best Sensor' },
      { label: 'Android Files', value: '116 Kotlin' },
      { label: 'Command Poll', value: '500 ms' },
    ],
    links: [],
    media: [
      {
        src: '/images/projects/growbot/dashboard.webp',
        alt: 'GrowBot Android live sensor and automation dashboard',
        caption: 'Android dashboard displaying enclosure telemetry, local weather and automation mode.',
        width: 540,
        height: 1218,
        aspect: 'portrait',
      },
      {
        src: '/images/projects/growbot/plant-profile.webp',
        alt: 'GrowBot plant species profile and environmental thresholds screen',
        caption: 'Plant profile manager pushing custom moisture, temperature and humidity bounds to the ESP32.',
        width: 540,
        height: 1218,
        aspect: 'portrait',
      },
      {
        src: '/images/projects/growbot/system-overview.webp',
        alt: 'GrowBot system overview and garden health score screen',
        caption: 'System Overview tracking live connectivity, refresh intervals and enclosure health.',
        width: 540,
        height: 1218,
        aspect: 'portrait',
      },
      {
        src: '/images/projects/growbot/hardware-block-diagram.webp',
        alt: 'GrowBot ESP32 five-sensor and actuator hardware block diagram',
        caption: 'Hardware block diagram wiring five environmental sensors, LCD screen, relay pump, servo and LEDs to the ESP32.',
        width: 1100,
        height: 850,
        aspect: 'landscape',
      },
    ],
  },
  {
    slug: 'cyberx-ctf-osint',
    title: 'CyberX CTF 2026 — 1st Place OSINT Write-Ups',
    seoTitle: 'CyberX CTF 2026 — 1st Place OSINT Write-Ups | Amir Mujahid',
    seoDescription:
      `1st Place overall at CyberX CTF 2026 (${ctf.points} points) with ${ctf.challenges} public OSINT and digital forensics write-ups on GitHub proving evidence-first investigation skills.`,
    shortName: 'CyberX CTF',
    creditName: 'CyberX CTF OSINT write-ups',
    madeBy: 'solo',
    blurb: `Solved ${ctf.challenges} OSINT challenges and published a write-up for each one.`,
    area: 'Security',
    problemLine: `${ctf.challenges} investigations, using only public clues.`,
    answerLine:
      `I finished 1st with ${ctf.points} points, then published how I solved every one.`,
    domain: 'Cybersecurity & OSINT Investigation',
    tagline:
      `1st Place overall at CyberX CTF 2026 (${ctf.points} points) with ${ctf.challenges} public step-by-step OSINT and digital forensics write-ups on GitHub.`,
    period: 'Dec 2026',
    role: 'Solo Competitor & Technical Author',
    summary:
      `Cleared ${ctf.challenges} OSINT challenges across Easy, Medium, Hard and Expert tiers to finish 1st Place on the CyberX UTM scoreboard, then published reproducible write-ups detailing every investigation pivot and verification step.`,
    problem:
      'Open-source investigations demand disciplined evidence chaining across noisy public artifacts—connecting visual cues, file metadata, Git history, satellite imagery and threat-actor trails without guessing.',
    architecture: [
      'Investigation Pipeline: Systematic triage on Kali Linux moving from file metadata and binary inspection to account enumeration, Git history forensics and visual geolocation.',
      'High-Difficulty Solves: Cleared both Hard challenges (510 pts and 350 pts) and both Expert challenges (600 pts and 1,100 pts) covering satellite tracking, ransomware group attribution and micro-clue geolocation.',
      `Reproducible Write-Ups: Published all ${ctf.challenges} investigation walkthroughs, challenge artifacts and verification steps openly on GitHub.`,
    ],
    highlights: [
      `1st Place overall at CyberX CTF 2026 with ${ctf.points} verified points.`,
      '100% public GitHub repository (cyberx-ctf-osint-writeups) backed by LinkedIn scoreboard proof.',
      'Demonstrates the same evidence-first verification rigor applied across data engineering and security work.',
    ],
    techStack: [
      'Kali Linux',
      'OSINT',
      'Digital Forensics',
      'Geolocation Analysis',
    ],
    metrics: [
      { label: 'Final Rank', value: '1st Place' },
      { label: 'Score', value: `${ctf.points} pts` },
      { label: 'Challenges Solved', value: `${ctf.challenges} OSINT` },
      { label: 'Top Single Solve', value: '1,100 pts' },
    ],
    links: [
      {
        label: `Public GitHub Repository (${ctf.challenges} Write-Ups)`,
        url: 'https://github.com/amir-mujahid/cyberx-ctf-osint-writeups',
        kind: 'repo',
      },
      {
        label: 'LinkedIn Scoreboard Proof Post',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7543503588312956928/',
        kind: 'post',
      },
    ],
    media: [],
  },
];

export function getExternalProject(slug: string): ExternalProject | undefined {
  return externalProjectsData.find((p) => p.slug === slug);
}
