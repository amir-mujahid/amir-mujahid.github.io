import { SourcesData } from '@/types';
import { artifactsData } from '@/data/artifacts';
import { externalProjectsData } from '@/data/externalProjects';
import { aiHelp, pageNames, payments, video } from '@/data/facts';

const projectsBy = (madeBy: string) =>
  externalProjectsData.filter((project) => project.madeBy === madeBy).map((project) => project.creditName);
const courseworkBy = (madeBy: string) =>
  artifactsData.filter((artifact) => artifact.madeBy === madeBy).map((artifact) => artifact.shortName);

export const sourcesData: SourcesData = {
  title: pageNames['/sources/'],
  overview: 'Authorship, references, tools and AI disclosure for this portfolio.',
  makers: [
    {
      name: 'Solo work',
      people: 1,
      caption: '1 contributor',
      work: [...projectsBy('solo'), ...courseworkBy('solo')],
    },
    {
      name: 'Pair work',
      people: 2,
      caption: '2 contributors',
      partner: payments.partner,
      work: projectsBy('pair'),
    },
    {
      name: 'Group S03-G7',
      people: 4,
      caption: '4 members · filled block is me',
      work: courseworkBy('group'),
    },
  ],
  teamNote:
    'GrowBot was built with a separate team: I led the team and built the Android app while a teammate led the hardware.',
  aiHelp: [
    {
      work: 'Portfolio & software projects',
      help: aiHelp.projects,
    },
    {
      work: 'SCST1133 group coursework',
      help: aiHelp.coursework,
    },
  ],
  sourceGroups: [
    {
      name: 'Course & textbooks',
      href: '/journey/',
      sources: [
        {
          title: 'SCST1133 Data Engineering Ecosystem course site',
          by: 'Mohd Shahizan Othman and Aryati Bakri, UTM',
          link: 'https://drshahizan.github.io/scst1133/',
        },
        {
          title: 'Fundamentals of Data Engineering',
          by: 'Joe Reis and Matt Housley, 2022',
          link: 'https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/',
        },
        {
          title: 'The Elements of Big Data Value',
          by: 'Edward Curry and others, 2021',
          link: 'https://link.springer.com/book/10.1007/978-3-030-68176-0',
        },
        {
          title: 'Defining Architecture Components of the Big Data Ecosystem',
          by: 'Yuri Demchenko, Cees de Laat and Peter Membrey, 2014',
          link: 'https://doi.org/10.1109/CTS.2014.6867550',
        },
      ],
    },
    {
      name: 'Industry talk papers',
      href: '/industry-talk/',
      sources: [
        { title: 'A Taxonomy for Learning, Teaching and Assessing', by: 'Lorin Anderson and David Krathwohl, 2001' },
        {
          title: 'Computational Thinking',
          by: 'Jeannette Wing, 2006',
          link: 'https://doi.org/10.1145/1118178.1118215',
        },
        {
          title: 'Spade: A Real-Time Fraud Detection Framework on Evolving Graphs',
          by: 'Jiaxin Jiang and others, 2022',
          link: 'https://doi.org/10.14778/3570690.3570696',
        },
        {
          title: 'The Role of Project Management in Achieving Project Success',
          by: 'A. K. Munns and B. F. Bjeirmi, 1996',
          link: 'https://doi.org/10.1016/0263-7863(95)00057-7',
        },
        {
          title: 'Models and Methods for Information Systems Project Success Evaluation',
          by: 'João Varajão, João Lourenço and João Gomes, 2022',
          link: 'https://doi.org/10.1016/j.heliyon.2022.e11977',
        },
      ],
    },
    {
      name: 'Google Flu Trends',
      href: '/case-studies/#google-flu-trends',
      sources: [
        {
          title: 'The Parable of Google Flu: Traps in Big Data Analysis',
          by: 'David Lazer, Ryan Kennedy, Gary King and Alessandro Vespignani, 2014',
          link: 'https://www.science.org/doi/10.1126/science.1248506',
        },
      ],
    },
    {
      name: 'Formula 1 video',
      href: '/lifecycle-video/',
      sources: [
        {
          title: 'Race winner photo in the video cover',
          by: 'Formula 1, 2025',
          link: 'https://www.formula1.com/en/latest/article/sainz-recalls-his-favourite-memories-with-ferrari-and-the-one-moment-he-will.2qec6asn36D4KwTNkmBPCH',
        },
        {
          title: 'All 10 references and image credits',
          by: 'Listed under the video on YouTube',
          link: video.url,
        },
      ],
    },
    {
      name: 'Payment dataset',
      href: '/selected-projects/payment-pipeline-analytics/',
      sources: [{ title: `Synthetic payment dataset, ${payments.millions} million rows`, by: 'Created by Swift. No real customers or payments.' }],
    },
    {
      name: 'University logo',
      href: '/',
      sources: [
        {
          title: 'UTM Faculty of Computing logo',
          by: 'Faculty of Computing, Universiti Teknologi Malaysia',
          link: 'https://comp.utm.my/wp-content/uploads/2025/09/logo-FC-website-header.webp',
        },
      ],
    },
  ],
  tools: [
    { job: 'Framework', names: 'Next.js and TypeScript' },
    { job: 'Testing', names: 'Vitest and Playwright' },
    { job: 'Design & diagrams', names: 'Figma, draw.io and Canva' },
    { job: 'Hosting', names: 'GitHub Actions and GitHub Pages' },
  ],
};
