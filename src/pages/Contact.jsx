import { useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useTitle } from '../components/ui'
import { site } from '../data/site'
import { practices } from '../data/services'

const check = {
  name: (v) => (v.trim() ? '' : 'Enter your name'),
  email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? '' : 'Enter an email address, like name@company.com'),
  message: (v) => (v.trim().length >= 10 ? '' : 'Describe what you need in a sentence or two'),
}

export default function Contact() {
  useTitle('Contact')
  const { state } = useLocation()
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed | offline
  const form = useRef(null)

  async function submit(e) {
    e.preventDefault()
    const data = new FormData(form.current)
    const found = Object.fromEntries(Object.entries(check).map(([k, f]) => [k, f(data.get(k))]).filter(([, m]) => m))
    setErrors(found)
    const bad = Object.keys(found)[0]
    if (bad) { form.current.elements[bad].focus(); return }
    if (!site.formEndpoint) { setStatus('offline'); return }
    setStatus('sending')
    try {
      const r = await fetch(site.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!r.ok) throw new Error(r.status)
      form.current.reset()
      setStatus('sent')
    } catch { setStatus('failed') }
  }

  const field = (name) => ({
    id: name, name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    onChange: () => errors[name] && setErrors(({ [name]: _, ...rest }) => rest),
  })
  const error = (name) => errors[name] && <span className="error" id={`${name}-error`}>{errors[name]}</span>

  return (
    <section className="contact">
      <div className="contact-side">
        <h1>Talk to us</h1>
        <p>Tell us about the project or the building. If you already know which service you need, choose it. If not, leave it to us.</p>
        <dl>
          <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt>Phone</dt><dd>{site.phone}</dd></div>
          <div><dt>Office</dt><dd>{site.address}</dd></div>
        </dl>
      </div>
      <form ref={form} onSubmit={submit} noValidate>
        <div className="field"><label htmlFor="name">Name</label><input {...field('name')} autoComplete="name" />{error('name')}</div>
        <div className="field"><label htmlFor="email">Email</label><input {...field('email')} type="email" autoComplete="email" />{error('email')}</div>
        <div className="field"><label htmlFor="company">Company (optional)</label><input id="company" name="company" autoComplete="organization" /></div>
        <div className="field">
          <label htmlFor="service">Service</label>
          <select id="service" name="service" defaultValue={state?.service ?? ''}>
            <option value="">Not sure yet</option>
            {practices.map((p) => (
              <optgroup key={p.id} label={p.name}>{p.services.map((s) => <option key={s.slug} value={`/services/${p.id}/${s.slug}`}>{s.title}</option>)}</optgroup>
            ))}
          </select>
        </div>
        <div className="field wide"><label htmlFor="message">What do you need help with?</label><textarea {...field('message')} rows="6" />{error('message')}</div>
        <div className="wide">
          <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending message' : 'Send message'}</button>
          <p role="status" className="status">
            {status === 'sent' && 'Message sent. We will reply to the email address you gave.'}
            {status === 'failed' && `The message did not send. Try again, or email ${site.email}.`}
            {status === 'offline' && `This form is not connected yet, so nothing was sent. Email ${site.email} instead.`}
          </p>
        </div>
      </form>
    </section>
  )
}
