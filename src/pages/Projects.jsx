import { Banner, ContactBand, ProjectList, useTitle } from '../components/ui'

export default function Projects() {
  useTitle('Projects')
  return (
    <>
      <Banner title="Projects" stage={2}>Work we have managed, and the services each client used.</Banner>
      <section className="section flush"><div className="wrap"><ProjectList /></div></section>
      <ContactBand />
    </>
  )
}
