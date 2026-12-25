import type { CSSProperties } from 'react'
import { ArrowUpRight, MapPin, Medal, DownloadSimple } from '@/components/slab'
import { profile } from '@/data/profile'

/**
 * AboutGrid - the About view as a fixed viewport.
 *
 * One glass sheet, two columns: who you are on the left, the illustration
 * on the right. Sized to the panel, so nothing here scrolls.
 *
 * The left column is a ladder, not a paragraph block: one display statement,
 * one line of context, then the four things you do - each carrying the marks
 * of the tools it is built with. The tools are the proof, so they are the
 * visual. Swap the marks below for your own (any square SVG/PNG in public/).
 */

const GITHUB = { src: '/icons/ai/github.svg', name: 'GitHub' }

type Capability = {
  index: string
  title: string
  marks: { src: string; name: string }[]
}

const CAPABILITIES: Capability[] = [
  { index: '01', title: 'Data analytics: Python, pandas, SQL, Excel', marks: [] },
  { index: '02', title: 'Data science: forecasting, detection rules', marks: [] },
  { index: '03', title: 'Full stack: React, FastAPI, PostgreSQL, Docker', marks: [GITHUB] },
  { index: '04', title: 'Design: Figma, Canva', marks: [] },
]

export default function AboutGrid() {
  return (
    <section className="pgrid agrid" aria-labelledby="about-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">About</span>
        <h1 className="pgrid__title" id="about-title">
          {`Hi, I’m ${profile.firstName}.`}
        </h1>
        <p className="pgrid__lede">
          Information Technology student, aiming for data analyst and data engineer work.
        </p>
      </header>

      <div className="home__glass agrid__glass">
        <div className="agrid__copy">
          <p className="agrid__lead">
            I’m an IT student who turns messy data into things people can use.
          </p>

          <p className="agrid__note">
            <strong>Third-year IT student at PUP</strong>, working part-time in data analytics, data science and{' '}
            <a className="agrid__link" href="https://github.com/MIREXELLE">
              full-stack development
            </a>
            . Outside tech I play video games, listen to music and play instruments.
          </p>

          <ul className="agrid__caps" role="list">
            {CAPABILITIES.map((c) => (
              <li key={c.index} className="agrid__cap">
                <span className="agrid__cap-marks">
                  {c.marks.map((m, i) => (
                    <span
                      key={m.name}
                      className="agrid__mark"
                      style={{ '--i': c.marks.length - i } as CSSProperties}
                    >
                      <img src={m.src} alt={m.name} loading="lazy" decoding="async" />
                    </span>
                  ))}
                </span>
                <span className="agrid__cap-title">{c.title}</span>
                <span className="agrid__cap-index" aria-hidden="true">
                  {c.index}
                </span>
              </li>
            ))}
          </ul>

          {/* One plate, two cells sharing a mark / title / meta anatomy. */}
          <div className="agrid__bar">
            <span className="agrid__cell">
              <span className="agrid__cell-mark">
                <Medal size={16} weight="fill" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">NCIII Visual Graphic Design</span>
                <span className="agrid__cell-meta">TESDA · 2026</span>
              </span>
            </span>

            <span className="agrid__cell">
              <span className="agrid__cell-mark">
                <MapPin size={16} weight="fill" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">{profile.location}</span>
                <span className="agrid__cell-meta">Open to remote work</span>
              </span>
            </span>

            <a className="agrid__cell agrid__cell--wide" href="/resume.pdf" download="Piol_Mirexelle_Resume.pdf">
              <span className="agrid__cell-mark">
                <DownloadSimple size={16} weight="fill" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">Download my resume</span>
                <span className="agrid__cell-meta">PDF, one page</span>
              </span>
              <ArrowUpRight className="agrid__cell-go" size={15} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="agrid__portrait">
          <img
            src={profile.avatarSrc}
            alt="Portrait of Mirexelle Vincent Piol"
            loading="eager"
            decoding="async"
            width={400}
            height={400}
          />
        </div>
      </div>
    </section>
  )
}
