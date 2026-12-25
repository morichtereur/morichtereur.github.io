// The four projects on the front page. Every figure here also appears on the
// project's own page, where a tick links to its source.
export const selected = [
  {
    id: 'finance-lakehouse',
    title: 'Finance lakehouse',
    line: 'Get a company’s revenue right, even when the source files are wrong.',
    problem: 'A company has three offices, and each sends its accounts in a different file format. One file was loaded twice, another is in Polish złoty. Added up as they are, 2025 revenue comes out €24.5m too high, and no error message appears.',
    built: 'A Databricks pipeline that cleans the files, runs 65 checks and only then releases the numbers. An AI assistant answers questions about them, such as “How long do customers take to pay?”',
    data: 'Made up. I generated two years of accounts and invoices for a fictional company, and planted the errors myself.',
    result: 'The AI assistant answered 61 of 64 test questions correctly, none with a wrong figure',
    demo: { label: 'Try the demo', href: '/lakehouse-demo/' },
    code: 'https://github.com/morichtereur/finance-lakehouse',
    stack: ['Databricks', 'dbt', 'MLflow', 'Python', 'GitHub Actions'],
  },
  {
    id: 'finance-control-agent',
    title: 'Finance control agent',
    line: 'Catch supplier invoices that should not be paid.',
    problem: 'A wrong invoice can look fine. In this example, the price is only 1.09% above the order. But the supplier left out three agreed discounts, and the company would have paid €46,812 too much.',
    built: 'Code compares every invoice with its order. An AI model explains what is wrong. Fixed rules decide when a person has to look, and the AI cannot overrule them.',
    data: 'Made up. 334 invoices I generated, with orders and typical errors.',
    result: '48 of 48 risky test cases went to a person',
    demo: { label: 'Try six invoices yourself', href: 'https://morichtereur.github.io/finance-close-control-agent/play/' },
    code: 'https://github.com/morichtereur/finance-close-control-agent',
    stack: ['Python', 'AWS Bedrock', 'Databricks', 'LangChain', 'Next.js'],
  },
  {
    id: 'dax-intelligence',
    title: 'DAX annual report search',
    line: 'Ask 30 annual reports a question and see the page behind every answer.',
    problem: 'Finding one figure in annual reports takes time, and AI chatbots sometimes invent figures or sources.',
    built: 'A search that answers in plain language and names the report and page. Code then looks up the page itself: it corrects a wrong page number and marks figures that are not printed there.',
    data: 'Real. 30 published annual reports from 15 of the largest listed companies in Germany.',
    result: '52 of 53 test questions right, and 13 of 15 on new reports it had never seen',
    demo: { label: 'Read recorded answers', href: '/dax-dashboard/' },
    code: 'https://github.com/morichtereur/dax-intelligence',
    stack: ['Python', 'ChromaDB', 'Anthropic API', 'Databricks'],
  },
  {
    id: 'cash-out-forecast',
    title: 'AP cash-out forecast',
    line: 'Know in which week supplier invoices will be paid.',
    problem: 'Counting days until payment sounds reasonable. But at this company, 65% of the invoice value was cleared on just 12 days, so most of the money lands in the wrong week of the plan.',
    built: 'A Databricks job and app that put each open invoice into the payment run its supplier is usually paid in. I tested it on 21 dates against two simpler rules.',
    data: 'Real. 1.6 million events from the SAP system of an international paint manufacturer, anonymised and published for research.',
    result: 'The weekly plan was off by 31% on average, against 96% when counting days',
    demo: { label: 'Try the demo', href: '/cash-out-demo/' },
    code: 'https://github.com/morichtereur/cash-out-forecast',
    stack: ['Databricks', 'PySpark', 'MLflow', 'FastAPI'],
  },
];

// Not on the front page any more, but the page stays where it was.
export const earlier: typeof selected = [
  {
    id: 'p2p-process-mining',
    title: 'Purchase-to-pay process mining',
    line: 'Find out what really slows down purchasing.',
    problem: 'When an order has to be corrected along the way, it takes 19.6 days longer until it is paid. It looks as if fixing corrections would save all of that time.',
    built: 'An analysis that compares each order only with others from the same supplier. Just 6.2 days are left. The rest is because some suppliers are slower anyway.',
    data: 'Real. 251,734 order items from the SAP system of an international paint manufacturer, anonymised and published for research.',
    result: 'A savings plan based on the first number would have promised three times too much',
    demo: { label: 'Try the demo', href: '/process-mining-demo/' },
    code: 'https://github.com/morichtereur/p2p-process-mining',
    stack: ['Python', 'DuckDB', 'Polars', 'Anthropic API'],
  },
];
