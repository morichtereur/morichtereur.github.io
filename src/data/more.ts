const repo = (name: string) => `https://github.com/morichtereur/${name}`;
const site = 'https://morichtereur.github.io';

export const more: { title: string; text: string; demo?: string; code: string }[] = [
  {
    title: 'GBS location selection',
    text: 'Scores cities for finance shared services on public data, and leaves cities tied when the evidence cannot separate them.',
    demo: `${site}/location-dashboard/`,
    code: repo('gbs-location-selection'),
  },
  {
    title: 'GBS target operating model',
    text: 'Assigns 29 purchase-to-pay activities to delivery models and cities with an optimiser that prices every handoff.',
    demo: `${site}/tom-dashboard/`,
    code: repo('gbs-tom-assignment'),
  },
  {
    title: 'GBS business case',
    text: 'Cash flows and a Monte Carlo simulation on the process mining baseline. At central assumptions the case misses its hurdle rate.',
    demo: `${site}/bc-dashboard/`,
    code: repo('gbs-business-case'),
  },
  {
    title: 'GBS and agentic AI',
    text: 'Checks in 6,253 job postings from September 2026 whether AI agents already show up in shared-services roles. About 2% ask for such skills.',
    demo: `${site}/agentic-shift-dashboard/`,
    code: repo('gbs-agentic-shift'),
  },
  {
    title: 'FP&A decision intelligence',
    text: 'A driver-based forecast for adidas from published reports, tested against two past years, including where it was wrong.',
    demo: 'https://fpa-decision-intelligence.vercel.app/priorities',
    code: repo('fpa-decision-intelligence'),
  },
  {
    title: 'Finance data foundation',
    text: 'The local dbt and DuckDB project the lakehouse was ported from, with six reconciliations on every build.',
    demo: `${site}/fdf-dashboard/`,
    code: `${repo('morichtereur.github.io')}/tree/main/finance-data-foundation`,
  },
  {
    title: 'deckpilot',
    text: 'Generates a 21-slide programme status deck from structured data, using native PowerPoint shapes.',
    code: repo('deckpilot'),
  },
];
