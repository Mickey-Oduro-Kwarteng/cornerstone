import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Scene from './Scene'
import { site } from '../data/site'
import { findService, stageIndex } from '../data/services'
import { projects, isSample } from '../data/projects'

export function useTitle(title) {
  useEffect(() => { document.title = title ? `${title} | ${site.name}` : `${site.name} | Project and facility management` }, [title])
}

export function Label({ children }) {
  return <p className="label">{children}</p>
}

export function More({ to, children }) {
  return (
    <Link className="more" to={to}>
      {children}
      <svg viewBox="0 0 18 14" width="18" aria-hidden="true"><path d="M0 7h16M10 1l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
    </Link>
  )
}

export function Banner({ title, children, stage = 2, view = '640 120 800 300', crumbs = [] }) {
  return (
    <>
      <section className="banner">
        <Scene className="banner-art" stage={stage} view={view} fit="xMidYMid slice" />
        <div className="wrap"><h1><span>{title}</span></h1></div>
      </section>
      <div className="wrap intro">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb"><ol className="crumbs">{crumbs.map(([label, to]) => <li key={to}><Link to={to}>{label}</Link></li>)}</ol></nav>
        )}
        <p>{children}</p>
      </div>
    </>
  )
}

// Different crops of the drawing, so neighbouring cards do not look alike.
// The first two stages are mostly empty plot, so they get their own.
const earlyCrops = ['850 385 300 214', '690 370 330 236', '760 90 540 386', '610 330 380 271', '980 330 370 264']
const crops = ['760 150 420 300', '640 330 360 257', '980 180 420 300', '780 240 300 214', '900 330 400 286', '700 90 560 400']

export function ServiceCards({ practice }) {
  return (
    <ul className="cards">
      {practice.services.map((s, i) => (
        <li key={s.slug}>
          <Link className="card" to={`/services/${practice.id}/${s.slug}`}>
            <Scene className="card-art" stage={stageIndex(s.stage)} view={stageIndex(s.stage) < 2 ? earlyCrops[i % earlyCrops.length] : crops[i % crops.length]} fit="xMidYMid slice" />
            <div className="card-body">
              <h3>{s.title}</h3>
              <p>{s.short}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function ContactBand({ title = 'Tell us what you are building, or running', service }) {
  return (
    <section className="contact-band">
      <div className="wrap">
        <h2>{title}</h2>
        <div>
          <p>A short description is enough to start. We will reply with questions, or with the name of the service that fits.</p>
          <Link className="btn" to="/contact" state={service ? { service } : undefined}>Talk to us</Link>
        </div>
      </div>
    </section>
  )
}

export function ProjectList() {
  return (
    <>
      {isSample && <p className="note">These are sample entries to show the layout. Your own projects go here.</p>}
      <ul className="cards">
        {projects.map((p) => (
          <li key={p.title} className="card">
            <Scene className="card-art" stage={stageIndex(p.stage)} view={p.view} fit="xMidYMid slice" />
            <div className="card-body">
              <p className="card-tag">{p.practice.replace('-', ' ')}</p>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <ul className="links">
                {p.services.map((slug) => { const s = findService(p.practice, slug); return <li key={slug}><Link to={s.path}>{s.title}</Link></li> })}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
