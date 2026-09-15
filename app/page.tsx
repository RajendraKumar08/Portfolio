import Link from 'next/link'

const quickStats = [
  { value: '2+', label: 'End-to-end product builds' },
  { value: '3+', label: 'Creative execution streams' },
  { value: '8.1', label: 'Current CPI' },
]

export default function HomePage() {
  return (
    <div className="container page-section hero-section reveal">
      <div className="hero-grid-layout">
        <div className="hero-copy">
          <span className="section-kicker">Full-Stack Developer • Editor • Creator</span>
          <h1>
            I design and build digital products that feel <span>premium</span>, fast, and highly purposeful.
          </h1>
          <p>
            I&apos;m Rajendra Kumar — a developer with a strong product mindset, modern frontend skills, and a
            creative edge in editing and content storytelling. I build polished experiences that merge technical
            depth with user-first thinking.
          </p>

          <div className="cta-row">
            <Link href="/projects" className="primary-btn">
              View Projects
            </Link>
            <Link href="/contact" className="secondary-btn">
              Let&apos;s Talk
            </Link>
          </div>
        </div>

        <div className="glass-card profile-card reveal">
          <div className="profile-top">
            <div>
              <span className="profile-label">Profile</span>
              <h2>Rajendra Kumar</h2>
            </div>
            <div className="brand-mark large">RK</div>
          </div>

          <div className="mini-list">
            <div>
              <span>Roll No.</span>
              <strong>2041080</strong>
            </div>
            <div>
              <span>Degree</span>
              <strong>B.Tech. Civil Engineering</strong>
            </div>
            <div>
              <span>Institute</span>
              <strong>MNNIT Allahabad</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        {quickStats.map((stat) => (
          <div key={stat.label} className="glass-card small-card reveal">
            <span className="metric">{stat.value}</span>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
