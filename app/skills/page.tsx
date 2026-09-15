const skillGroups = [
  {
    title: 'Languages',
    items: ['C++', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Responsive Design'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'Prisma'],
  },
  {
    title: 'Tools & Workflow',
    items: ['GitHub', 'VS Code', 'Postman', 'Socket.IO', 'Razorpay', 'Shiprocket'],
  },
]

export default function SkillsPage() {
  return (
    <div className="container page-section reveal">
      <div className="section-heading">
        <span className="section-kicker">Skills</span>
        <h1>Strong fundamentals, modern tooling, and a product-first engineering mindset.</h1>
      </div>

      <div className="feature-grid">
        {skillGroups.map((group) => (
          <div key={group.title} className="glass-card small-card reveal">
            <h3>{group.title}</h3>
            <div className="tag-row">
              {group.items.map((item) => (
                <span key={item} className="tag-pill">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="glass-panel extra-space reveal">
        <h2>Approach</h2>
        <p>
          I focus on building interfaces that are quick, intuitive, and conversion-friendly, while backing them
          with reliable architecture and clean engineering practices. My work is driven by a desire to deliver
          products that not only look strong but scale well and feel genuinely polished in production.
        </p>
      </div>
    </div>
  )
}
