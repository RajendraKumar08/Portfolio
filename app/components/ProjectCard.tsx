type Project = {
  title: string
  description: string
  link?: string
  tags?: string[]
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card">
      <h4 className="card-title">{project.title}</h4>
      <p className="card-desc">{project.description}</p>
      {project.tags && (
        <div className="tags">
          {project.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      )}
      {project.link && (
        <a className="button" href={project.link} target="_blank" rel="noreferrer">View</a>
      )}
    </article>
  )
}
