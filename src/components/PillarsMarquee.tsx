const PILLARS = [
  ['🎨', 'Arts & Culture'],
  ['📚', 'Education Programs'],
  ['🌱', 'Sustainability'],
  ['🤝', 'Community'],
  ['👦', 'Youth Development'],
  ['🌲', 'Pacific Northwest'],
  ['💡', 'Meaningful Impact'],
  ['❤️', 'Humanity First'],
]

// Duplicated for a seamless CSS marquee loop
const ITEMS = [...PILLARS, ...PILLARS]

export default function PillarsMarquee() {
  return (
    <div id="pillars">
      <div className="pillars-track" aria-hidden="true">
        {ITEMS.map(([icon, label], i) => (
          <span key={i}>
            <span className="pillar-item">
              <span className="icon">{icon}</span>
              {label}
            </span>
            {i < ITEMS.length - 1 && <span className="pillar-divider" />}
          </span>
        ))}
      </div>
    </div>
  )
}
