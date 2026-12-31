import { CourseThemeGroup } from '@/types';
import { jomkerjaDesign, survey } from '@/data/facts';

export const courseThemeGroups: CourseThemeGroup[] = [
  {
    id: 'theme-1',
    name: 'Foundations & Digital Tools',
    description:
      'How hardware, operating systems, networks and developer tools work together to turn ideas into documented, published systems.',
    topics: [
      {
        number: 'Topic 01',
        title: 'Introduction to Computer and System',
        summary:
          'How hardware, software, operating systems, networks and users function as a connected system across input, processing, storage, output and feedback.',
        keyConcepts: [
          'Hardware, CPU instruction cycle & memory hierarchy',
          'Operating systems, processes & file management',
          'Networks, distributed systems & data centre hardware',
          'System thinking applied to digital services',
        ],
        relatedWork: [
          '/industry-talk/creative-thinking/',
        ],
      },
      {
        number: 'Topic 02',
        title: 'Digital Tools',
        summary:
          'Designing, documenting, building and presenting technical work across GitHub, Figma, Google Stitch and Google Vids.',
        keyConcepts: [
          'Git version control, Markdown docs & GitHub Pages',
          'Interface systems & interactive prototyping in Figma',
          'Prompt-driven UI ideation with Google Stitch',
          'Concise technical video walkthroughs',
        ],
        relatedWork: [
          '/case-studies/eportfolio-architecture/',
          '/design-thinking/jomkerja/',
        ],
      },
    ],
  },
  {
    id: 'theme-2',
    name: 'Data Landscape, Ecosystem & Industry',
    description:
      'Connecting structured, semi-structured and unstructured data with the people, roles, infrastructure and teams operating real platforms.',
    topics: [
      {
        number: 'Topic 03',
        title: 'Introduction to Data Engineering',
        summary:
          'What data engineering covers, why raw data cannot be trusted directly for analytics and what failures like Google Flu Trends teach about pipeline quality.',
        keyConcepts: [
          'Raw data vs. reliable, decision-ready information',
          'Core responsibilities of a data engineer',
          'Big Data Hubris, drift & reproducibility lessons',
          'OLTP operational databases vs. analytical systems',
        ],
        relatedWork: [
          '/case-studies/google-flu-trends/',
        ],
      },
      {
        number: 'Topic 04',
        title: 'Data Collection, Design Thinking and the Data Landscape',
        summary:
          'Structured, semi-structured and unstructured data formats paired with Design Thinking to define real user and organizational data needs.',
        keyConcepts: [
          'Structured (SQL tables), semi-structured (JSON/CSV) & unstructured data',
          'Five-stage Design Thinking: Empathize, Define, Ideate, Prototype, Test',
          `Empirical student survey design (n = ${survey.students}) & stakeholder interviews`,
          'Matching data collection strategies to decision workflows',
        ],
        relatedWork: [
          '/design-thinking/jomkerja/',
        ],
      },
      {
        number: 'Topic 05',
        title: 'Data Engineering Ecosystem',
        summary:
          'How data producers, processes, engineering teams and downstream users interact across an organizational data ecosystem.',
        keyConcepts: [
          'Data producers, storage platforms & downstream consumers',
          'Collaboration between Data Engineers, Analytics Engineers & Analysts',
          'Multi-branch enterprise reporting workflows (Project Retail360)',
          'Identifying bottlenecks across people, process & technology',
        ],
        relatedWork: [
          '/industry-talk/ortech-retail360/',
        ],
      },
      {
        number: 'Topic 06',
        title: 'Industry Visit',
        summary:
          'The visit has not taken place yet. I will add what I learned after it.',
        keyConcepts: [],
        isUpcoming: true,
      },
      {
        number: 'Topic 07',
        title: 'Career Opportunities and Industry Talk',
        summary:
          'Practitioner perspectives on data roles, critical and creative thinking habits and the move from university to enterprise engineering.',
        keyConcepts: [
          'Higher-Order Thinking Skills (HOTS) & metacognition in CS/DE',
          'Analytics Engineering & enterprise consulting workflows',
          'Three-year personal growth planning in Data Engineering',
        ],
        relatedWork: [
          '/industry-talk/creative-thinking/',
          '/industry-talk/ortech-retail360/',
        ],
      },
      {
        number: 'Topic 08',
        title: 'Mid-Semester Break',
        summary:
          'Reviewing first-half coursework, refining Group S03-G7 reports and preparing for lifecycle, acquisition and Design Thinking work.',
        keyConcepts: ['Coursework review & portfolio refinement'],
        isBreak: true,
      },
      {
        number: 'Topic 11',
        title: 'Industry Talk: Beyond Data — In Data We Trust?',
        summary:
          'Talk on 29 December 2026 by Mohammed Shariff Bin Bashir Ghouse, CISA (IT Controls Audit and Risk Lead, BSI Services Asia Pacific), covering data trust, IT audit, standards, data protection laws and careers (non-assessed).',
        keyConcepts: [
          'Data trustworthiness, IT controls audit & risk assurance',
          'International standards & data protection legislation',
          'Accountability and governance across enterprise data lifecycles',
        ],
      },
    ],
  },
  {
    id: 'theme-3',
    name: 'Lifecycle, Acquisition & Management',
    description:
      'Constructing workflows that generate, ingest, store, transform and serve data with clean schemas and reliable storage organization.',
    topics: [
      {
        number: 'Topic 09',
        title: 'Data Engineering Lifecycle',
        summary:
          'The five core lifecycle stages—generation, ingestion, storage, transformation and serving—backed by security and orchestration undercurrents.',
        keyConcepts: [
          'High-velocity telemetry generation & ingestion patterns',
          'Raw storage vs. transformed analytical tables',
          'Stage 4 Transformation (cleaning, enrichment, modeling)',
          'Stage 5 Serving for real-time decisions and analytics',
        ],
        relatedWork: [
          '/lifecycle-video/',
        ],
      },
      {
        number: 'Topic 10',
        title: 'Data Acquisition and Ingestion',
        summary:
          'Acquiring data from APIs, web sources, IoT streams and files via batch, streaming, CDC, Lambda, Kappa and medallion patterns with quality checks at ingestion.',
        keyConcepts: [
          'Batch, streaming, CDC & API ingestion patterns',
          'Lambda, Kappa & medallion architecture trade-offs',
          'Schema validation, type enforcement & zero-error profiling',
          'Open-data acquisition and reproducible ETL pipelines',
        ],
        relatedWork: [
          '/selected-projects/payment-pipeline-analytics/',
        ],
      },
      {
        number: 'Topic 12',
        title: 'Data Management',
        summary:
          'Organizing data across its lifecycle using relational schemas, master-data versioning, metadata documentation and retention controls.',
        keyConcepts: [
          'Relational schema normalization & multi-site keys (faculty_code)',
          'Versioned master-data snapshots & atomic rollback',
          'Metadata catalogs, lineage & audit trails',
          'Backup, recovery & lifecycle retention policies',
        ],
        relatedWork: [
          '/selected-projects/enterprise-cloud-systems/',
        ],
      },
    ],
  },
  {
    id: 'theme-4',
    name: 'Governance, Emerging Tech & Capstone',
    description:
      'Keeping data systems ethical, privacy-compliant and forward-looking—culminating in a Design Thinking multi-faculty data prototype.',
    topics: [
      {
        number: 'Topic 13',
        title: 'Data Governance and Ethics',
        summary:
          'Applying data quality dimensions, Malaysia Personal Data Protection Act (PDPA 2010) pseudonymization, RBAC and clear attribution across pipelines and publishing.',
        keyConcepts: [
          'Data quality dimensions: accuracy, completeness, consistency, timeliness',
          'Malaysia PDPA 2010 compliance & SHA-256 pseudonymization',
          'Role-based access control & separation of duties',
          'Transparent source attribution & responsible AI tool usage',
        ],
        relatedWork: [
          '/sources/',
          '/design-thinking/jomkerja/',
        ],
      },
      {
        number: 'Topic 14',
        title: 'Quantum Computing in Data Engineering',
        summary:
          'Quantum computing fundamentals—qubits, superposition and quantum algorithms—and their implications for post-quantum security and hybrid data workloads.',
        keyConcepts: [
          'Classical bits vs. quantum qubits, superposition & entanglement',
          'Quantum speedups for optimization & search workloads',
          'Post-quantum cryptography & securing long-term archives',
          'Hybrid classical–quantum workflows in cloud computing',
        ],
      },
      {
        number: 'Topic 15',
        title: 'Design Thinking Project Presentation',
        summary:
          'Presenting student research, multi-faculty DFD architecture, cleaned ETL pipelines and interactive Figma flows in Pecha Kucha format.',
        keyConcepts: [
          'Translating student pain points into verifiable contribution workflows',
          `Interactive ${jomkerjaDesign.screens}-screen Figma component flows`,
          'Communicating technical data architecture in concise Pecha Kucha format',
          'Transparent evaluation reporting separating real vs. simulated data',
        ],
        relatedWork: [
          '/design-thinking/jomkerja/',
          '/selected-projects/jomkerja/',
        ],
      },
    ],
  },
];
