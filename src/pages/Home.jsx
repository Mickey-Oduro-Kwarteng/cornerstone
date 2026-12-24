import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Scene from '../components/Scene'
import { ContactBand, Label, More, ProjectList, useTitle } from '../components/ui'
import { stages, servicesAt, practices, situations, findService, stageIndex } from '../data/services'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-pic">
        <Scene className="hero-art" stage={2} view="690 80 840 400" fit="xMidYMin slice" label="Illustration of a building under construction with a tower crane" />
        <div className="hero-blue" />
      </div>
      <div className="wrap hero-row">
        <h1>We get it built, then keep it working</h1>
        <p>Project management and facility management consultants for the whole life of a building.</p>
      </div>
    </section>
  )
}

function Arrow({ flip }) {
  return <svg viewBox="0 0 16 26" width="16" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}><path d="M2 2l11 11L2 24" fill="none" stroke="currentColor" strokeWidth="4" /></svg>
}

function Stages() {
  const [i, setI] = useState(0)
  const tabs = useRef([])
  const stage = stages[i]
  const last = stages.length - 1
  const onKey = (e) => {
    const n = { ArrowRight: Math.min(i + 1, last), ArrowLeft: Math.max(i - 1, 0), Home: 0, End: last }[e.key]
    if (n !== undefined) { e.preventDefault(); setI(n); tabs.current[n]?.focus() }
  }
  return (
    <section className="stages" aria-label="Services by stage in a building's life">
      <div className="wrap stages-grid">
        <div className="stage-text" id="stage-panel" role="tabpanel" aria-labelledby={`tab-${stage.id}`}>
          <Label>{stage.name}</Label>
          <h2>{stage.head}</h2>
          <p>{stage.line}</p>
          <ul className="links">
            {servicesAt(stage.id).map((s) => <li key={s.path}><Link to={s.path}>{s.title}</Link></li>)}
          </ul>
        </div>
        <div className="stage-pic">
          <Scene className="stage-art" stage={i} view="640 60 800 580" fit="xMidYMax slice" label={`Illustration of the building at the ${stage.name.toLowerCase()} stage`} />
          <div className="arrows">
            <button aria-label="Previous stage" disabled={i === 0} onClick={() => setI(i - 1)}><Arrow flip /></button>
            <button aria-label="Next stage" disabled={i === last} onClick={() => setI(i + 1)}><Arrow /></button>
          </div>
        </div>
        <div className="dots" role="tablist" aria-label="Stages" onKeyDown={onKey}>
          {stages.map((s, k) => (
            <button key={s.id} ref={(el) => { tabs.current[k] = el }} role="tab" id={`tab-${s.id}`} aria-selected={k === i} aria-controls="stage-panel" tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}>{s.name}</button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  useTitle()
  return (
    <>
      <Hero />
      <Stages />

      <section className="blue">
        <div className="blue-pic" aria-hidden="true"><Scene stage={3} view="720 120 560 420" fit="xMidYMid slice" /></div>
        <div className="wrap blue-row">
          <h2>Two practices, one view of the building</h2>
          <div>
            <p>How a building is delivered decides how well it runs. Our project managers and facility managers work together, so what is handed over can be looked after.</p>
            <Link className="btn btn-line" to="/approach">How we work</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="ruled">Services</h2>
          <ul className="cards two">
            {practices.map((p, k) => (
              <li key={p.id}>
                <Link className="card" to={`/services/${p.id}`}>
                  <Scene className="card-art" stage={stageIndex(p.stage)} view={k ? '640 150 640 420' : '800 80 640 420'} fit="xMidYMid slice" />
                  <div className="card-body">
                    <p className="card-tag">{p.services.length} services</p>
                    <h3>{p.name}</h3>
                    <p>{p.summary}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <More to="/services">See all services</More>
        </div>
      </section>

      <section className="panel">
        <div className="panel-pic">
          <Scene stage={4} view="620 100 820 400" fit="xMidYMid slice" />
          <div>
            <h2>What is going on with your building?</h2>
            <p>Pick the situation closest to yours and we will take you to the service that deals with it.</p>
          </div>
        </div>
        <ul className="wrap tiles">
          {situations.map(([text, practice, slug]) => {
            const s = findService(practice, slug)
            return (
              <li key={text}>
                <Link to={s.path}>
                  <strong>{text}</strong>
                  <span>{s.title}</span>
                  <svg viewBox="0 0 16 16" width="16" aria-hidden="true"><path d="M8 0v16M0 8h16" stroke="currentColor" strokeWidth="2.4" /></svg>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="ruled">Projects</h2>
          <ProjectList />
          <More to="/projects">See all projects</More>
        </div>
      </section>

      <ContactBand />
    </>
  )
}
