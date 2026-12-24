import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter, Route, Routes } from 'react-router-dom'
import '@fontsource-variable/roboto-condensed/wght.css'
import './styles.css'
import Layout from './components/Layout'
import Home from './pages/Home'
import { Services, Practice, Service } from './pages/Services'
import Approach from './pages/Approach'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

// `vite build --mode embed` keeps navigation in memory, for previews hosted inside another page.
const Router = import.meta.env.MODE === 'embed' ? MemoryRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:practice" element={<Practice />} />
          <Route path="services/:practice/:slug" element={<Service />} />
          <Route path="approach" element={<Approach />} />
          <Route path="projects" element={<Projects />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  </StrictMode>,
)
