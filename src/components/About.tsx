import { useReveal } from '../hooks/useReveal'

export default function About() {
  const textRef  = useReveal()
  const cardsRef = useReveal()

  return (
    <section id="about">
      <div className="container about-grid">

        <div className="about-text" ref={textRef} data-reveal="">
          <span className="section-label section-label--green">Our Story</span>
          <h2>A Generational Commitment to Community</h2>
          <p>
            SASH Foundation — formerly known as the <strong>Bryce &amp; Mary Stevenson
            Foundation</strong> and the <strong>Anne Stevenson Fund</strong> — was established
            to support and improve communities across the Pacific Northwest. Over the years,
            that mission has deepened and grown, carried forward by each new generation of the
            Stevenson family.
          </p>
          <p>
            We are a family-led foundation. Under the leadership of Executive Director{' '}
            <strong>Steven Stevenson</strong>, and with the Stevenson family serving as
            directors, we operate with a personal commitment to the people, places, and
            programs we fund.
          </p>
          <p>
            We exclusively support <strong>501(c)3 nonprofit organizations</strong> and
            actively welcome conversations with nonprofits whose work aligns with our
            mission — whether in education, arts, sustainable communities, or local cultural
            initiatives.
          </p>
          <div className="highlight-box">
            <strong>Open to New Partnerships</strong>
            {' '}We welcome nonprofits aligned with our mission to reach out. Use the contact
            form below to introduce your organization and share how a partnership could create
            lasting impact.
          </div>
        </div>

        <div className="about-cards" ref={cardsRef} data-reveal="">
          <div className="pillar-card pillar-card--edu">
            <div className="pillar-icon pillar-icon--edu">📚</div>
            <div>
              <h3>Education Programs</h3>
              <p>
                Supporting access to quality learning, scholarships, and educational resources
                that give young people and communities the tools to thrive.
              </p>
            </div>
          </div>

          <div className="pillar-card pillar-card--arts">
            <div className="pillar-icon pillar-icon--arts">🎨</div>
            <div>
              <h3>Arts &amp; Youth Development</h3>
              <p>
                Investing in creative expression, cultural programming, and youth arts
                initiatives that build identity, confidence, and community connection.
              </p>
            </div>
          </div>

          <div className="pillar-card pillar-card--earth">
            <div className="pillar-icon pillar-icon--earth">🌱</div>
            <div>
              <h3>Sustainable Communities</h3>
              <p>
                Backing organizations that steward the natural world and foster resilient,
                environmentally conscious communities across the Northwest.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
