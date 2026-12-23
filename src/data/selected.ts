// The four projects on the front page. Every figure here also appears on the
// project's own page, where a tick links to its source.
export const selected = [
  {
    id: 'finance-lakehouse',
    title: 'Finance lakehouse',
    line: 'A data platform that publishes finance figures only when they reconcile.',
    text: 'A synthetic group with three offices gets its ledgers in three formats. Simply added up, 2025 revenue comes out €24.5m too high. My pipeline on Databricks cleans the files, runs 65 tests and stops the release if a single invoice is missing. A language model then answers questions about the published figures.',
    result: '61 of 64 test questions answered correctly, none with a wrong figure',
    demo: { label: 'Try the demo', href: '/lakehouse-demo/' },
    code: 'https://github.com/morichtereur/finance-lakehouse',
    stack: ['Databricks', 'dbt', 'MLflow', 'Python', 'GitHub Actions'],
  },
  {
    id: 'finance-control-agent',
    title: 'Finance control agent',
    line: 'An AI agent that reviews supplier invoices and hands the risky ones to a person.',
    text: 'This synthetic invoice looks fine, because its price is only 1.09% above the order. The supplier had left out three discounts. Code finds that, and a language model explains it. Fixed rules decide who has to look, so the model cannot wave a risky invoice through.',
    result: '0 of 48 risky test cases slipped past a person',
    demo: { label: 'Try the demo', href: 'https://morichtereur.github.io/finance-close-control-agent/' },
    code: 'https://github.com/morichtereur/finance-close-control-agent',
    stack: ['Python', 'AWS Bedrock', 'Databricks', 'LangChain', 'Next.js'],
  },
  {
    id: 'dax-intelligence',
    title: 'DAX annual report search',
    line: 'Ask 30 annual reports a question and see the page behind every answer.',
    text: 'The search covers 15 DAX companies. After the language model has written an answer, code checks whether each cited page was really found and prints the figure. If nothing in the reports comes close, the model is not asked. If the passages do not answer the question, it says so.',
    result: '52 of 53 test questions right, and 13 of 15 on new reports it had never seen',
    demo: { label: 'Read recorded answers', href: '/dax-dashboard/' },
    code: 'https://github.com/morichtereur/dax-intelligence',
    stack: ['Python', 'ChromaDB', 'Anthropic API', 'Databricks'],
  },
  {
    id: 'p2p-process-mining',
    title: 'Purchase-to-pay process mining',
    line: 'How much time rework really adds between order and payment.',
    text: 'In a public log of 251,734 order items, items with rework take 19.6 days longer. That looks like the cost of rework. But some vendors are slower anyway, and compared within the same vendor only 6.2 days are left. A business case on the first number would promise too much.',
    result: 'Two thirds of the gap came from the vendors, not from the rework',
    demo: { label: 'Try the demo', href: '/process-mining-demo/' },
    code: 'https://github.com/morichtereur/p2p-process-mining',
    stack: ['Python', 'DuckDB', 'Polars', 'Anthropic API'],
  },
];
