import { useState, type FormEvent } from 'react'
import { useReveal } from '../hooks/useReveal'

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/appointments/schedules/YOUR_SCHEDULING_ID'
// Replace YOUR_SCHEDULING_ID with your Google Calendar Appointment Scheduling link.

const FOCUS_OPTIONS = [
  { value: 'education',     label: 'Education & Youth Development' },
  { value: 'arts',          label: 'Arts & Culture' },
  { value: 'sustainability',label: 'Sustainability & Environment' },
  { value: 'community',     label: 'Community & Social Programs' },
  { value: 'other',         label: 'Other' },
]

const EMPTY_FIELDS = { name: '', email: '', org: '', focus: '', message: '' }

export default function Contact() {
  const infoRef = useReveal()
  const formRef = useReveal()

  const [fields, setFields]           = useState(EMPTY_FIELDS)
  const [toastVisible, setToastVisible] = useState(false)

  function setField(key: keyof typeof fields) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setFields(prev => ({ ...prev, [key]: e.target.value }))
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const { name, email, org, focus, message } = fields
    const subject = encodeURIComponent(`Partnership Inquiry — ${org}`)
    const body    = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nOrganization: ${org}\nFocus Area: ${focus}\n\n${message}`
    )
    window.location.href = `mailto:info@sash.foundation?subject=${subject}&body=${body}`
    setFields(EMPTY_FIELDS)
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 6000)
  }

  return (
    <section id="contact">
      <div className="container contact-grid">

        <div className="contact-info" ref={infoRef} data-reveal="">
          <span className="section-label section-label--sky">Connect With Us</span>
          <h2>Let's Start a Conversation</h2>
          <p>
            We're always open to meeting nonprofits whose work aligns with our mission.
            Whether you're an established organization or a newer initiative making a
            difference — we want to hear from you.
          </p>
          <p>
            Prefer to schedule time directly? Use the link below to book a meeting with
            the SASH Foundation team.
          </p>
          <a href={GOOGLE_CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="schedule-btn">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Schedule a Meeting
          </a>
          <p className="contact-note">
            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4l3 3" />
            </svg>
            We typically respond within 3–5 business days.
          </p>
        </div>

        <div className="contact-form" ref={formRef} data-reveal="">
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your Name *</label>
                <input
                  id="name" type="text" placeholder="Jane Smith"
                  required autoComplete="name"
                  value={fields.name} onChange={setField('name')}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email" type="email" placeholder="jane@org.org"
                  required autoComplete="email"
                  value={fields.email} onChange={setField('email')}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="org">Organization Name *</label>
              <input
                id="org" type="text" placeholder="Your 501(c)3 organization"
                required
                value={fields.org} onChange={setField('org')}
              />
            </div>

            <div className="form-group">
              <label htmlFor="focus">Primary Focus Area *</label>
              <select id="focus" required value={fields.focus} onChange={setField('focus')}>
                <option value="" disabled>Select your focus area</option>
                {FOCUS_OPTIONS.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Tell Us About Your Organization *</label>
              <textarea
                id="message" required
                placeholder="Share your mission, the communities you serve, and how a partnership with SASH Foundation could create impact..."
                value={fields.message} onChange={setField('message')}
              />
            </div>

            <div className="form-footer">
              <span className="form-disclaimer">We only fund 501(c)3 registered nonprofits.</span>
              <button type="submit" className="form-submit">Send Message →</button>
            </div>

            {toastVisible && (
              <div className="toast visible">
                ✅ Message sent! We'll be in touch within 3–5 business days.
              </div>
            )}
          </form>
        </div>

      </div>
    </section>
  )
}
