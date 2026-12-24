import { Link } from 'react-router-dom'
import { Banner, useTitle } from '../components/ui'

export default function NotFound() {
  useTitle('Page not found')
  return (
    <>
      <Banner title="Nothing has been built here" stage={0}>This page does not exist, or it has moved.</Banner>
      <section className="section"><div className="wrap"><Link className="btn" to="/">Go to the home page</Link></div></section>
    </>
  )
}
