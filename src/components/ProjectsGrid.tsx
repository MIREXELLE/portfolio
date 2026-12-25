import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, X } from '@/components/slab'
import { projects, type Project } from '@/data/projects'

/** A plain left-to-right flow: the only diagram company work gets. */
function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="flow">
      {steps.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ol>
  )
}

function ProjectModal({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => closeRef.current?.focus())
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return createPortal(
    <div
      className="pmodal"
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <button ref={closeRef} type="button" className="pmodal__close" onClick={onClose} aria-label="Close">
        <X size={18} weight="bold" />
      </button>
      <article className="work-doc">
        <span className="bento__kicker">{p.kicker}</span>
        <h2>{p.title}</h2>
        {p.steps && <Flow steps={p.steps} />}
        <dl>
          <dt>Problem</dt>
          <dd>{p.problem}</dd>
          <dt>My part</dt>
          <dd>{p.part}</dd>
          <dt>Tools</dt>
          <dd>{p.tools}</dd>
          <dt>Result</dt>
          <dd>{p.result}</dd>
        </dl>
        {p.link && (
          <a className="home__cta" href={p.link.href} target="_blank" rel="noopener noreferrer">
            {p.link.label}
            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
          </a>
        )}
        {p.images?.map((i) => (
          <img key={i.src} src={i.src} alt={i.alt} width={1280} height={686} loading="lazy" />
        ))}
      </article>
    </div>,
    document.body,
  )
}

export default function ProjectsGrid() {
  const [open, setOpen] = useState<Project | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    setOpen(null)
    requestAnimationFrame(() => triggerRef.current?.focus())
  }, [])

  return (
    <section className="pgrid" aria-labelledby="projects-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Projects</span>
        <h1 className="pgrid__title" id="projects-title">
          Things I built and analyzed.
        </h1>
        <p className="pgrid__lede">Data, full-stack and school work. Open a card for the problem, my part and the result.</p>
      </header>

      <div className="home__glass pgrid__glass">
        <div className="work-grid">
          {projects.map((p) => (
            <button
              key={p.id}
              type="button"
              className="bento__card bento__card--btn work-card"
              data-id={p.id}
              onClick={(e) => {
                triggerRef.current = e.currentTarget
                setOpen(p)
              }}
              aria-haspopup="dialog"
            >
              <span className="bento__kicker">{p.kicker}</span>
              <span className="bento__title">{p.title}</span>
              <span className="bento__desc">{p.desc}</span>
              {p.images?.map((i) => <img key={i.src} className="work-card__shot" src={i.src} alt="" loading="lazy" />)}
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="bento__arrow" />
            </button>
          ))}
        </div>
      </div>

      {open && <ProjectModal project={open} onClose={close} />}
    </section>
  )
}
