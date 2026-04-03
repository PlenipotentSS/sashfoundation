import { useReveal } from '../hooks/useReveal'

export default function Why() {
  const headerRef = useReveal()
  const quoteRef  = useReveal()
  const card1Ref  = useReveal()
  const card2Ref  = useReveal()
  const card3Ref  = useReveal()

  return (
    <section id="why">
      <div className="why-bg-shape" aria-hidden="true" />

      <div className="container why-inner">
        <div className="why-header" ref={headerRef} data-reveal="">
          <span className="section-label section-label--amber">Why We Give</span>
          <h2>Sustainability is More Than a Donation</h2>
          <p>
            We believe every dollar given with intention carries the power to change the
            trajectory of a life, strengthen the fabric of a community, or preserve something
            irreplaceable for future generations.
          </p>
        </div>

        <div className="why-quote" ref={quoteRef} data-reveal="">
          <blockquote>
            We want to know what a gift can ultimately do — whether it changes a life, improves
            its quality, or saves one. That understanding is at the heart of every decision we make.
          </blockquote>
        </div>

        <div className="why-values">
          <div className="value-card" ref={card1Ref} data-reveal="">
            <div className="value-badge value-badge--amber">🔍</div>
            <h3>Intentional Giving</h3>
            <p>
              We don't write checks and walk away. We take the time to understand the
              organizations we support, the outcomes they pursue, and the communities they serve.
            </p>
          </div>

          <div className="value-card" ref={card2Ref} data-reveal="" style={{ transitionDelay: '0.1s' }}>
            <div className="value-badge value-badge--terra">🌿</div>
            <h3>Generational Thinking</h3>
            <p>
              Our foundation was built to last across generations — and so is our approach to
              philanthropy. We think in decades, not quarters, prioritizing lasting change over
              short-term metrics.
            </p>
          </div>

          <div className="value-card" ref={card3Ref} data-reveal="" style={{ transitionDelay: '0.2s' }}>
            <div className="value-badge value-badge--sky">🤝</div>
            <h3>Local Focus, Human Scale</h3>
            <p>
              We prioritize the Pacific Northwest — local people, local culture, local
              organizations — because we believe meaningful change starts close to home
              and ripples outward.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
