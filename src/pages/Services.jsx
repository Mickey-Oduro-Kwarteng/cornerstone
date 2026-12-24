import { Link, useParams } from 'react-router-dom'
import { Banner, ContactBand, Label, ServiceCards, useTitle } from '../components/ui'
import { practices, stages, stageIndex, allServices, findService } from '../data/services'
import NotFound from './NotFound'

export function Services() {
  useTitle('Services')
  return (
    <>
      <Banner title="Services" stage={3}>Two practices that share one view of a building: how it is delivered decides how well it runs.</Banner>
      {practices.map((p) => (
        <section className="section flush" key={p.id}>
          <div className="wrap">
            <h2 className="ruled"><Link to={`/services/${p.id}`}>{p.name}</Link></h2>
            <ServiceCards practice={p} />
          </div>
        </section>
      ))}
      <ContactBand />
    </>
  )
}

export function Practice() {
  const { practice: id } = useParams()
  const practice = practices.find((p) => p.id === id)
  useTitle(practice?.name)
  if (!practice) return <NotFound />
  return (
    <>
      <Banner title={practice.name} stage={stageIndex(practice.stage)} crumbs={[['Services', '/services']]}>{practice.intro}</Banner>
      <section className="section flush"><div className="wrap"><ServiceCards practice={practice} /></div></section>
      <ContactBand />
    </>
  )
}

export function Service() {
  const { practice: id, slug } = useParams()
  const s = findService(id, slug)
  useTitle(s?.title)
  if (!s) return <NotFound />
  const related = allServices.filter((o) => o.stage === s.stage && o.path !== s.path).slice(0, 4)
  const stage = stages[stageIndex(s.stage)]
  return (
    <>
      <Banner title={s.title} stage={stageIndex(s.stage)} crumbs={[['Services', '/services'], [s.practiceName, `/services/${id}`]]}>{s.intro}</Banner>
      <section className="section flush">
        <div className="wrap detail">
          <div>
            <Label>{stage.name}</Label>
            <h2>What it covers</h2>
            <ul className="covers">{s.covers.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div className="outputs">
            <h2>What you receive</h2>
            <ul>{s.outputs.map((o) => <li key={o}>{o}</li>)}</ul>
            <Link className="btn" to="/contact" state={{ service: s.path }}>Ask about this service</Link>
          </div>
        </div>
      </section>
      <section className="section related">
        <div className="wrap">
          <div className="life" role="img" aria-label={`This service belongs to the ${stage.name} stage, ${stageIndex(s.stage) + 1} of ${stages.length}`}>
            {stages.map((x) => <span key={x.id} className={x.id === s.stage ? 'here' : ''}>{x.name}</span>)}
          </div>
          <h2>{related.length ? 'Often needed at the same stage' : 'More services'}</h2>
          <ul className="links">{(related.length ? related : allServices.slice(0, 3)).map((o) => <li key={o.path}><Link to={o.path}>{o.title}</Link></li>)}</ul>
        </div>
      </section>
      <ContactBand title="Not sure this is the service you need?" service={s.path} />
    </>
  )
}
