export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-blobs" aria-hidden="true">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="blob blob-4" />
      </div>

      <div className="container hero-content">
        <div className="hero-text animate-in">
          <p className="eyebrow">Northwest 501(c)3 Philanthropic Foundation</p>
          <h1>
            Rooted in <em>Community.</em>
            <br />
            Growing Generations.
          </h1>
          <p>
            SASH Foundation supports education programs, arts &amp; youth development, and
            sustainable community organizations across the Pacific Northwest — year after year,
            generation after generation.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Get In Touch
            </a>
            <a href="#about" className="btn btn-outline">Our Story</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-logo-wrap">
            <div className="hero-logo-ring" aria-hidden="true" />
            <div className="hero-logo-ring-2" aria-hidden="true" />
            <img src="/sash_foundation_logo.png" alt="SASH Foundation" className="hero-logo-img" />
            <div className="float-tag float-tag-1" style={{ color: '#2B6E9C' }}>
              <span className="dot" style={{ background: '#4D9FCC' }} />
              Education &amp; Youth
            </div>
            <div className="float-tag float-tag-2" style={{ color: '#5A3A8A' }}>
              <span className="dot" style={{ background: '#8B6BB0' }} />
              Arts &amp; Culture
            </div>
            <div className="float-tag float-tag-3" style={{ color: '#1E6B44' }}>
              <span className="dot" style={{ background: '#6DB88F' }} />
              Sustainability
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
