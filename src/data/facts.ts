export const pageNames: Record<string, string> = {
  '/': 'Profile',
  '/journey/': 'Learning Journey',
  '/selected-projects/': 'Selected Projects',
  '/reflection/': 'Reflections',
  '/summary/': 'Learning Summary',
  '/sources/': 'Sources & Credits',
};

const rawGb = 4.95;
const parquetGb = 1.33;

export const payments = {
  millions: 10,
  trainMillions: 7,
  holdoutMillions: 3,
  fxCheckedMillions: 9.23,
  rawGb,
  parquetGb,
  featureGb: 1.29,
  smallerPercent: Math.round((1 - parquetGb / rawGb) * 100),
  partner: {
    name: 'Aqiff Ieman Kamarulzaman',
    url: 'https://www.linkedin.com/in/aqiffiemankamarulzaman2007/',
  },
};

export const survey = {
  students: 37,
  unequalWorkload: 28,
  interviews: 3,
  simulatedAnswers: 12,
};

export const jomkerjaDesign = {
  screens: 10,
  simulatedRows: 312,
};

export const flu = {
  googlePercent: 11,
  officialPercent: 6,
  slides: 8,
};

export const video = {
  id: 'sKSmwrLoU8Y',
  url: 'https://www.youtube.com/watch?v=sKSmwrLoU8Y',
  length: '5:00',
  millionReadings: 1.1,
  chapters: [
    { time: '0:00', name: 'Introduction' },
    { time: '0:50', name: 'Generation' },
    { time: '1:28', name: 'Ingestion' },
    { time: '2:16', name: 'Storage' },
    { time: '2:58', name: 'Transformation', mine: true },
    { time: '3:29', name: 'Serving', mine: true },
    { time: '4:04', name: 'Security and orchestration' },
    { time: '4:43', name: 'Conclusion' },
  ],
};

export const ctf = {
  points: '5,613',
  challenges: 22,
};

export const aiHelp = {
  thisSite: 'AI coding assistants helped with components, layouts and tests.',
  projects:
    'AI coding assistants helped with boilerplate code, layout adjustments and automated tests. All architecture decisions, verified facts and written reflections are my own.',
  coursework:
    'Digital and AI tools assisted with research summaries, editing and diagram drafts for Group S03-G7 reports and the Formula 1 video. All recorded voices, camera appearances and submitted work are our own.',
};
