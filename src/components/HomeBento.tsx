import type React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  FolderOpen,
  User,
  Robot,
  Medal,
  Stack,
  Quotes,
  Gear,
  Globe,
  AppWindow,
  SealCheck,
} from '@/components/slab'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'

/**
 * Home's showcase: cards that index the other pages. Every card is a link.
 * Motion is transform-only on a clipped inner track, so a card never adds
 * height and Home stays a single viewport.
 */

const SHOTS = projects.flatMap((p) => p.images ?? [])

const AREAS = [
  { Icon: AppWindow, title: 'Data analytics', note: 'Checks, reports and dashboards' },
  { Icon: Gear, title: 'Data science', note: 'Detection rules and forecasts' },
  { Icon: Globe, title: 'Full stack', note: 'Web apps and automation' },
] as const

const HIGHLIGHTS = [
  { name: '30+ bill formats', role: 'Data analytics', work: 'Gemini · Python · pandas' },
  { name: '608s to 9s', role: 'Full stack: one layout step', work: 'Python · FastAPI · PostgreSQL' },
  { name: '76% precision, 75% recall', role: 'Data science: generator rule', work: 'BigQuery · Python' },
]

const SKILL_ROWS = [
  ['Python', 'pandas', 'SQL', 'BigQuery', 'Excel', 'XGBoost'],
  ['FastAPI', 'PostgreSQL', 'React', 'Docker', 'Supabase', 'Git'],
]

function CardHead({
  Icon,
  title,
  desc,
}: {
  Icon: typeof FolderOpen
  title: string
  desc: string
}) {
  return (
    <header className="bento__head">
      <span className="bento__label">
        <span className="bento__icon">
          <Icon size={20} weight="fill" aria-hidden="true" />
        </span>
        <h3 className="bento__title">{title}</h3>
      </span>
      <p className="bento__desc">{desc}</p>
      <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="bento__arrow" />
    </header>
  )
}

export default function HomeBento() {
  return (
    <nav className="bento" aria-label="Explore the portfolio">
      <Link to="/projects" className="bento__card bento__card--projects">
        <CardHead Icon={FolderOpen} title="Projects" desc="PHONIX, data work and automation." />
        <div className="bento__media bento__reel" aria-hidden="true">
          <div className="bento__reel-track">
            {[...SHOTS, ...SHOTS].map((f, i) => (
              <span key={i} className="bento__shot">
                <img src={f.src} alt="" loading="lazy" decoding="async" />
              </span>
            ))}
          </div>
        </div>
      </Link>

      <Link to="/about" className="bento__card bento__card--about">
        <CardHead Icon={User} title="About" desc="IT student at PUP." />
        <div className="bento__media bento__fan" aria-hidden="true">
          <span className="bento__photo" style={{ ['--i' as string]: 1 }}>
            <img src={profile.avatarSrc} alt="" loading="lazy" decoding="async" />
          </span>
        </div>
      </Link>

      <Link to="/about" className="bento__card bento__card--ai">
        <CardHead Icon={Robot} title="Skills" desc="What I work with." />
        <div className="bento__media bento__chips" aria-hidden="true">
          {SKILL_ROWS.map((row, r) => (
            <div key={r} className="bento__chip-row" data-dir={r ? 'right' : 'left'}>
              <div className="bento__chip-track">
                {[...row, ...row].map((n, i) => (
                  <span key={`${n}-${i}`} className="bento__chip">
                    {n}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Link>

      <Link to="/about" className="bento__card bento__card--creds">
        <CardHead Icon={Medal} title="Credentials" desc="NCIII Visual Graphic Design, TESDA." />
        <div className="bento__media bento__badge" aria-hidden="true">
          <span className="bento__badge-ring">
            <Medal size={48} weight="duotone" />
          </span>
          <span className="bento__badge-tag">
            <SealCheck size={14} weight="fill" />
            2026
          </span>
        </div>
      </Link>

      <Link to="/projects" className="bento__card bento__card--services">
        <CardHead Icon={Stack} title="What I do" desc="Three areas of work." />
        <ul className="bento__media bento__offers" role="list">
          {AREAS.map(({ Icon, title, note }, i) => (
            <li key={title} className="bento__offer" style={{ '--i': i } as React.CSSProperties}>
              <span className="bento__offer-tile">
                <Icon size={15} weight="duotone" aria-hidden="true" />
              </span>
              <span className="bento__offer-text">
                <span className="bento__offer-title">{title}</span>
                <span className="bento__offer-note">{note}</span>
              </span>
              <span className="bento__offer-num" aria-hidden="true">
                0{i + 1}
              </span>
            </li>
          ))}
        </ul>
      </Link>

      <Link to="/projects" className="bento__card bento__card--quotes">
        <CardHead Icon={Quotes} title="Results" desc="Numbers from my work." />
        <div className="bento__media bento__reviews" aria-hidden="true">
          <div className="bento__reviews-track">
            {[...HIGHLIGHTS, ...HIGHLIGHTS].map((c, i) => (
              <span key={i} className="bento__review">
                <span className="bento__review-top">
                  <b>{c.name}</b>
                </span>
                <span className="bento__review-role">{c.role}</span>
                <span className="bento__review-work">{c.work}</span>
              </span>
            ))}
          </div>
        </div>
      </Link>
    </nav>
  )
}
