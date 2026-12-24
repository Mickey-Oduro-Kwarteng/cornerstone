import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { site } from '../data/site'
import { practices } from '../data/services'

function Logo() {
  return (
    <Link to="/" className="logo">
      <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M4 28V12h11v16z" /><path fill="var(--brand)" d="M17 28V4l11 7v17z" /></svg>
      <span>{site.name}</span>
    </Link>
  )
}

function ServiceLinks() {
  return practices.map((p) => (
    <div key={p.id}>
      <Link className="menu-title" to={`/services/${p.id}`}>{p.name}</Link>
      <ul>
        {p.services.map((s) => <li key={s.slug}><NavLink to={`/services/${p.id}/${s.slug}`}>{s.title}</NavLink></li>)}
      </ul>
    </div>
  ))
}

function Header() {
  const [menu, setMenu] = useState(false) // services panel
  const [drawer, setDrawer] = useState(false) // small screens
  const ref = useRef(null)
  const servicesBtn = useRef(null)
  const drawerBtn = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => { setMenu(false); setDrawer(false) }, [pathname])
  useEffect(() => {
    const key = (e) => {
      if (e.key !== 'Escape') return
      if (menu) servicesBtn.current?.focus()
      else if (drawer) drawerBtn.current?.focus()
      setMenu(false); setDrawer(false)
    }
    const away = (e) => { if (!ref.current?.contains(e.target)) setMenu(false) }
    document.addEventListener('keydown', key)
    document.addEventListener('pointerdown', away)
    document.addEventListener('focusin', away)
    return () => {
      document.removeEventListener('keydown', key)
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('focusin', away)
    }
  }, [menu, drawer])

  return (
    <header className="header" ref={ref}>
      <div className="wrap header-row">
        <Logo />
        <button ref={drawerBtn} className="burger" aria-expanded={drawer} aria-controls="nav" onClick={() => { setDrawer(!drawer); setMenu(false) }}>{drawer ? 'Close' : 'Menu'}</button>
        <nav id="nav" className={drawer ? 'nav open' : 'nav'} aria-label="Main">
          <button ref={servicesBtn} className={`nav-item${pathname.startsWith('/services') ? ' active' : ''}`} aria-expanded={menu} aria-controls="services-menu" onClick={() => setMenu(!menu)}>
            Services
            <svg viewBox="0 0 12 8" width="12" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
          </button>
          <div id="services-menu" className="mega" hidden={!menu}>
            <div className="wrap mega-grid">
              <ServiceLinks />
              <Link className="mega-all" to="/services">See all services</Link>
            </div>
          </div>
          <NavLink className="nav-item" to="/approach">How we work</NavLink>
          <NavLink className="nav-item" to="/projects">Projects</NavLink>
          <Link className="btn" to="/contact">Talk to us</Link>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <address>
            {site.address}<br />
            {site.phone}<br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </address>
          <ul className="footer-pages">
            <li><Link to="/services">All services</Link></li>
            <li><Link to="/approach">How we work</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <ServiceLinks />
      </div>
      <div className="wrap legal">© {new Date().getFullYear()} {site.name}</div>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  const main = useRef(null)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])
  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus() }}>Skip to content</a>
      <Header />
      <main id="main" ref={main} tabIndex={-1}><Outlet /></main>
      <Footer />
    </>
  )
}
