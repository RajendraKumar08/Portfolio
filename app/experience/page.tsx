const education = [
  {
    school: 'Motilal Nehru National Institute of Technology Allahabad',
    degree: 'B.Tech. in Civil Engineering',
    period: '2024 – 2028',
    detail: 'CPI: 8.1 (till 8th semester)',
  },
  {
    school: 'PPS, Kotda, Jalore',
    degree: 'RBSE (Class 12th)',
    period: '2022',
    detail: '89.40%',
  },
  {
    school: 'Govt. Senior Secondary School, Bhopat, Jalore',
    degree: 'RBSE (Class 10th)',
    period: '2020',
    detail: '87%',
  },
]

const roles = [
  {
    title: 'Student Mentor, Student Mentorship Program (SMP)',
    period: '2025 – Present',
    description: 'Mentored candidates and guided students through recruitment readiness, structured support, and growth-oriented feedback.',
  },
  {
    title: 'Videographer, Media House of MNNIT (MHM)',
    period: '2024 – Present',
    description: 'Handled camera operations and event coverage, capturing interviews and campus moments with a strong emphasis on story and quality.',
  },
]

const editingExperience = [
  {
    title: 'Video Editor & Content Creator',
    period: '2024 – Present',
    description: 'Edited short-form videos, reels, event highlights, and social content with a refined visual style focused on pacing, clarity, and engagement.',
  },
  {
    title: 'Campus Media & Event Coverage',
    period: '2024 – Present',
    description: 'Worked on interviews, live coverage, promotional material, and concise storytelling assets that elevated the quality of campus media output.',
  },
  {
    title: 'Freelance Content Work',
    period: '2023 – Present',
    description: 'Produced creative, high-impact social content for digital audiences, emphasizing visual consistency and strong audience retention.',
  },
]

export default function ExperiencePage() {
  return (
    <div className="container page-section reveal">
      <div className="section-heading">
        <span className="section-kicker">Experience</span>
        <h1>Execution, mentorship, and creative work shaped by curiosity and consistency.</h1>
      </div>

      <div className="two-column-grid">
        <div className="glass-panel">
          <h2>Education</h2>
          <div className="timeline-list">
            {education.map((item) => (
              <div key={item.school} className="timeline-item">
                <div>
                  <h3>{item.school}</h3>
                  <p>{item.degree}</p>
                </div>
                <div className="timeline-meta">
                  <span>{item.period}</span>
                  <strong>{item.detail}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel">
          <h2>Responsibilities</h2>
          <div className="timeline-list">
            {roles.map((role) => (
              <div key={role.title} className="timeline-item">
                <div>
                  <h3>{role.title}</h3>
                  <p>{role.description}</p>
                </div>
                <span className="timeline-meta">{role.period}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-panel extra-space reveal">
        <h2>Editing & Content Experience</h2>
        <div className="timeline-list">
          {editingExperience.map((item) => (
            <div key={item.title} className="timeline-item">
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <span className="timeline-meta">{item.period}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
