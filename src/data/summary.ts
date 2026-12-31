import { CourseSummary } from '@/types';
import { flu, pageNames, payments, survey } from '@/data/facts';

const stages = ['Generation', 'Ingestion', 'Storage', 'Transformation', 'Serving'];

export const courseSummaryData: CourseSummary = {
  title: pageNames['/summary/'],
  overview:
    'What SCST1133 Data Engineering Ecosystem changed in how I think, the four lessons I am keeping and what I want to learn next.',
  change: 'I used to see storage. Now I see the whole path.',
  stages,
  views: [
    {
      name: 'Before the course',
      text: 'I thought like an app developer. Data was just storage behind a web, mobile or IoT feature.',
      covered: ['Storage'],
    },
    {
      name: 'Now',
      text: 'I plan the whole path data takes, from where it is created to who uses it.',
      covered: stages,
    },
  ],
  lessons: [
    {
      title: 'Check assumptions before coding.',
      text: 'The Creative Thinking workshop taught me to analyse and evaluate before I create. That leads to simpler, more reliable systems.',
      caption: 'The top three of six thinking levels',
      href: '/industry-talk/#creative-thinking',
      linkLabel: 'See the Creative Thinking talk',
    },
    {
      title: 'Good data beats more data.',
      text: `Google had a huge number of searches and still guessed flu levels wrong. Our ${payments.millions}-million-row payment pipeline taught me the same: clean and check first.`,
      caption: `Flu peak: Google guessed ${flu.googlePercent}%, the official figure was ${flu.officialPercent}%`,
      href: '/case-studies/#google-flu-trends',
      linkLabel: 'See the Google Flu Trends case',
    },
    {
      title: 'Agree on one format early.',
      text: 'In the Retail360 practice case, in Formula 1 and in JomKerja, data from many places only works together when it follows one format.',
      caption: 'An example: four files, one layout',
      href: '/industry-talk/#ortech-retail360',
      linkLabel: 'See the ORTECH talk',
    },
    {
      title: 'Say what is real.',
      text: 'In JomKerja, we kept real responses apart from simulated ones. Protecting privacy, limiting access and giving credit are part of the job too.',
      caption: `${survey.students + survey.interviews} real responses in black, ${survey.simulatedAnswers} simulated in outline`,
      href: '/design-thinking/',
      linkLabel: 'See the JomKerja design',
    },
  ],
  goals: [
    {
      done: `Cleaned ${payments.millions} million rows with Python and DuckDB`,
      tools: 'Spark and Kafka',
      next: 'Process data as it arrives, spread across many computers.',
    },
    {
      done: 'Wrote data pipelines in Python',
      tools: 'Docker, with Airflow or Dagster',
      next: 'Package pipelines and run them on a schedule.',
    },
    {
      done: 'Shaped and checked data with my own SQL',
      tools: 'dbt',
      next: 'Test and document every change to the data automatically.',
    },
    {
      done: 'Designed a secure system on Microsoft Azure at work',
      tools: 'Azure data and security',
      next: 'Go deeper into cloud data design.',
    },
    {
      done: 'Built this portfolio with every source listed',
      tools: 'Work in public',
      next: 'Keep sharing work with proven results, clear diagrams and tests others can repeat.',
    },
  ],
};
