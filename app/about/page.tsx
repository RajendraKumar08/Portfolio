import Link from 'next/link'

const strengths = [
  {
    title: 'Product-minded engineering',
    text: 'I build interfaces and systems that balance speed, scalability, and a premium user experience from the first click to the final conversion.',
  },
  {
    title: 'Full-stack execution',
    text: 'From frontend polish to backend architecture, I enjoy shipping features that are not only visually strong but also robust, maintainable, and production-ready.',
  },
  {
    title: 'User-first thinking',
    text: 'I care deeply about clarity, trust, usability, and conversion — the small details that make a digital product feel intentional and high quality.',
  },
]

export default function AboutPage() {
  return (
    <div className="container page-section reveal">
      <div className="section-heading">
        <span className="section-kicker">About</span>
        <h1>Building digital experiences that feel polished, purposeful, and memorable.</h1>
      </div>

      <div className="split-grid">
        <div className="glass-panel">
          <p>
            I&apos;m Rajendra Kumar, a developer with a strong eye for product design, engineering quality,
            and user experience. My work sits at the intersection of creative interface design and scalable
            web development, where I enjoy turning raw ideas into refined digital products that feel premium
            and perform reliably.
          </p>
          <p>
            I&apos;m currently pursuing B.Tech in Civil Engineering at MNNIT Allahabad, and my work reflects the
            same discipline, problem-solving mindset, and execution focus that drives strong engineering. I
            enjoy building modern web solutions with React, Next.js, Node.js, and thoughtful backend systems.
          </p>
        </div>

        <div className="glass-panel">
          <p>
            What I value most is clarity of thinking and craftsmanship. I like working on projects where UX,
            performance, and business impact all matter equally — whether it&apos;s a commerce platform, a content
            experience, or an AI-powered workflow built for real users.
          </p>
          <p>
            I&apos;m open to meaningful collaborations, product builds, and opportunities where I can contribute
            with both technical depth and creative instinct.
          </p>
        </div>
      </div>

      <div className="feature-grid">
        {strengths.map((item) => (
          <article key={item.title} className="glass-card small-card reveal">
            <span className="mini-dot" />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>

      <div className="cta-row">
        <Link href="/projects" className="primary-btn">
          Explore My Work
        </Link>
        <Link href="/contact" className="secondary-btn">
          Connect With Me
        </Link>
      </div>
    </div>
  )
}
