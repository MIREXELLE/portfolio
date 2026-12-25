export type QA = { q: string; a: string }

/**
 * The questions people ask before they email. One list, used by the FAQ
 * accordion on the Contact view (and the legacy long-scroll FAQ section).
 * Five questions, two or three sentences each: the accordion sits in a
 * fixed panel and more than that pushes the email row off the plate.
 */
export const FAQS: QA[] = [
  {
    q: 'What do you do?',
    a: 'Data analytics, data science and full-stack work: cleaning and checking data, reports and charts, and small web apps that automate repeat tasks.',
  },
  {
    q: 'What tools do you use?',
    a: 'Python, pandas, SQL, BigQuery, Excel, FastAPI, PostgreSQL, React and Docker.',
  },
  {
    q: 'Where are you based?',
    a: 'In the Philippines (GMT+8).',
  },
]
