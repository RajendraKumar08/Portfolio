import Link from 'next/link'
import { projects } from '../data/projects'

export default function ProjectsPage() {
  return (
    <div className="container page-section reveal">
      <div className="section-heading">
        <span className="section-kicker">Projects</span>
        <h1>Selected product builds focused on usability, speed, and real-world impact.</h1>
      </div>

      <div className="stack-list">
        {projects.map((project) => (
          <article key={project.title} className="glass-card project-card reveal">
            <div className="project-head">
              <div>
                <span className="project-period">{project.period}</span>
                <h2>{project.title}</h2>
              </div>
            </div>

            <p className="project-description">{project.description}</p>

            <div className="tag-row">
              {project.tags.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>

            <ul className="bullet-list">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="project-actions">
              {project.title === 'Fabric Commerce Platform' && (
                <>
                  <a href="https://github.com/RajendraKumar08/Payal-Fabrics" target="_blank" rel="noreferrer" className="secondary-btn small-btn">
                    GitHub
                  </a>
                  <a href="https://www.payalfabricstore.com/" target="_blank" rel="noreferrer" className="primary-btn small-btn">
                    Live Demo
                  </a>
                </>
              )}
              {project.title === 'Re-check – AI Powered Interview Platform' && (
                <>
                  <a href="https://github.com/RajendraKumar08/Re_check" target="_blank" rel="noreferrer" className="secondary-btn small-btn">
                    GitHub
                  </a>
                  <a href="https://re-check-gamma.vercel.app/" target="_blank" rel="noreferrer" className="primary-btn small-btn">
                    Live Demo
                  </a>
                </>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="cta-row">
        <Link href="/experience" className="primary-btn">
          View Experience
        </Link>
      </div>
    </div>
  )
}
