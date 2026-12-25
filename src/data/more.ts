const repo = (name: string) => `https://github.com/morichtereur/${name}`;
const site = 'https://morichtereur.github.io';

export const more: { title: string; text: string; demo?: string; code: string }[] = [
  {
    title: 'Purchase-to-pay process mining',
    text: 'What really slows down purchasing? Orders with corrections take 19.6 days longer until they are paid. Compared with orders from the same supplier, only 6.2 days are left.',
    demo: `${site}/process-mining-demo/`,
    code: repo('p2p-process-mining'),
  },
  {
    title: 'GBS location selection',
    text: 'Which city suits a shared finance centre? Compares 11 cities on public data such as wages and job postings, and does not rank cities that are too close to call.',
    demo: `${site}/location-dashboard/`,
    code: repo('gbs-location-selection'),
  },
  {
    title: 'GBS target operating model',
    text: 'Which purchasing tasks should be done where? Uses a published purchasing log and public wage data, and counts what it costs each time work changes hands.',
    demo: `${site}/tom-dashboard/`,
    code: repo('gbs-tom-assignment'),
  },
  {
    title: 'GBS business case',
    text: 'Is it worth investing in fewer purchasing corrections? With my central assumptions it is not: it falls about €143,000 short of a 9% return.',
    demo: `${site}/bc-dashboard/`,
    code: repo('gbs-business-case'),
  },
  {
    title: 'GBS and agentic AI',
    text: 'Are companies already hiring people to run AI agents in shared finance centres? Hardly: about 2% of the relevant job postings ask for it.',
    demo: `${site}/agentic-shift-dashboard/`,
    code: repo('gbs-agentic-shift'),
  },
  {
    title: 'FP&A decision intelligence',
    text: 'A forecast for adidas, built only from its published annual reports and compared with what really happened in two past years.',
    demo: 'https://fpa-decision-intelligence.vercel.app/priorities',
    code: repo('fpa-decision-intelligence'),
  },
];
