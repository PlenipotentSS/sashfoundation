import { useReveal } from '../hooks/useReveal'

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfhWxoHae4ICKZIZsMV4t1zBWJ0r4AmhSClZAWSHDLuhXrXAA/viewform?usp=publish-editor'

export default function Contact() {
  const ref = useReveal()

  return (
    <section id="contact">
      <div className="container">
        <div className="contact-centered" ref={ref} data-reveal="">
          <span className="section-label section-label--sky">Connect With Us</span>
          <h2>Let's Start a Conversation</h2>
          <p>
            We're always open to meeting nonprofits whose work aligns with our mission.
            Whether you're an established organization or a newer initiative making a
            difference — we want to hear from you.
          </p>
          <p>
            Fill out our online form to introduce your organization and tell us about your work.
            We only support registered 501(c)3 organizations.
          </p>
          <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="schedule-btn">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Complete Our Online Form
          </a>
          <p className="contact-note">
            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4l3 3" />
            </svg>
            We typically respond within 3–5 business days.
          </p>
        </div>
      </div>
    </section>
  )
}
