/** The work shown on /projects. Company work is described in words and simple
 *  diagrams only: no company code, screenshots, data or client names. */
export type Project = {
  id: string
  kicker: string
  title: string
  desc: string
  problem: string
  part: string
  tools: string
  result: string
  /** Simple flow diagram, left to right. */
  steps?: string[]
  images?: { src: string; alt: string }[]
  link?: { href: string; label: string }
}

export const projects: Project[] = [
  {
    id: 'phonix',
    kicker: 'Capstone · Lead developer',
    title: 'PHONIX',
    desc: 'A phonics web app that helps young learners read.',
    problem: 'Teachers need to see which learners struggle with letter sounds, blending and word reading.',
    part: 'Lead developer of our capstone team. Built and deployed the learner, teacher and admin apps.',
    tools: 'React, Vite, Supabase (PostgreSQL, row-level security), Vercel, on-device speech check',
    result: 'A live web app with offline use and microphone reading checks that run on the device.',
    images: [
      { src: '/projects/phonix-learner.jpg', alt: 'PHONIX learner home screen with sample data' },
      { src: '/projects/phonix-teacher.jpg', alt: 'PHONIX teacher dashboard with sample data' },
    ],
    link: { href: 'https://phonix-app-rho.vercel.app', label: 'Open PHONIX' },
  },
  {
    id: 'drawings',
    kicker: 'Full stack',
    title: 'Drawing automation',
    desc: 'Turns Excel files into engineering drawings.',
    problem: 'Making engineering drawings by hand takes hours.',
    part: 'Primary developer, from my internship into my contract.',
    tools: 'React, TypeScript, FastAPI, PostgreSQL, Docker, Python, ezdxf',
    result: 'Used by a Design & Engineering team. One layout step on a 31-sheet drawing went from 608 seconds to 9 seconds.',
    steps: ['Excel workbook', 'Web app and API', 'Job queue', 'CAD worker', 'DWG and PDF'],
  },
  {
    id: 'bills',
    kicker: 'Data analytics',
    title: 'Bill data extraction',
    desc: 'Checks what AI reads from electric bills.',
    problem: 'Bills come in many layouts, and values read by AI must be checked before anyone trusts them.',
    part: 'Wrote and tuned the extraction and verification rules, and scored every run.',
    tools: 'Gemini, Python, pandas, Jupyter, Excel',
    result: '30+ bill formats. Most 100-bill test sets reached 99%+ field accuracy.',
    steps: ['Bill file', 'AI reads fields', 'Rules flag doubts', 'Score against checked answers', 'Fix and rerun'],
  },
  {
    id: 'power',
    kicker: 'Data science',
    title: 'Power data analysis',
    desc: 'Grid outages, generator use and supply forecasts.',
    problem: 'Find when a site lost grid power and whether a generator ran, using meter readings. Forecast monthly supply and demand.',
    part: 'Wrote the queries, detection rules and forecast models.',
    tools: 'BigQuery SQL, Python, pandas, XGBoost, random forest, linear regression, Excel',
    result: 'Generator rule: 76% precision and 75% recall on a held-out day. Forecasts delivered as Excel charts and slide decks.',
    steps: ['Meter and grid data', 'SQL and pandas', 'Rules and models', 'Charts and reports'],
  },
  {
    id: 'aidquest',
    kicker: 'Hackathon · DevKada 2026',
    title: 'Aid Quest',
    desc: 'Scenario-based practice for emergency response.',
    problem: 'Steps like CPR and first aid are hard to remember from text alone.',
    part: 'Member of the hackathon team that prototyped it.',
    tools: 'React, TypeScript, Tailwind CSS, Supabase',
    result: 'A scenario-based e-learning prototype.',
  },
]
