import { Banner, ContactBand, useTitle } from '../components/ui'

const steps = [
  ['Understand', 'We visit the site or the building, read what exists and talk to the people involved. You get a short note of what we found and what we think the job is.'],
  ['Agree the plan', 'We set out the scope, who does what, how progress will be measured and what it will cost. Nothing starts until you are comfortable with it.'],
  ['Manage the work', 'We coordinate the people doing the work, check it on site and report on a fixed date. If something is slipping, you hear it from us first.'],
  ['Hand it back', 'We close out with complete records and train your team to carry on. If you would like us to stay involved in running the building, we can.'],
]
const principles = [
  ['Your side of the table', 'Our advice serves the client. We say so when an option suits a supplier better than it suits you.'],
  ['Plan for the operator', 'Facility managers join projects early, so maintenance access, spare parts and running costs are considered before drawings are final.'],
  ['Evidence before opinion', 'Site checks, measurements and records come first. Recommendations show what they are based on.'],
  ['Plain reporting', 'Reports state where things stand, what has changed and which decisions are needed from you.'],
]

export default function Approach() {
  useTitle('How we work')
  return (
    <>
      <Banner title="How we work" stage={1}>The people who deliver a building and the people who run it rarely meet. We put both in the same team.</Banner>
      <section className="section flush">
        <div className="wrap">
          <h2 className="ruled">What happens when you hire us</h2>
          <ol className="steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>
      <section className="section principles">
        <div className="wrap practice-grid">
          <h2>What you can hold us to</h2>
          <dl>{principles.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        </div>
      </section>
      <ContactBand />
    </>
  )
}
