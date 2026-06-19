import type { Project } from "../data/projects";

type ProjectRowProps = {
  project: Project;
};

export function ProjectRow({ project }: ProjectRowProps) {
  return (
    <article className="project-row">
      <div>
        <p className="project-row__eyebrow">{project.eyebrow}</p>
        <h2>{project.name}</h2>
      </div>
      <div className="project-row__body">
        <p>{project.description}</p>
        <dl>
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
          <div>
            <dt>Note</dt>
            <dd>{project.note}</dd>
          </div>
        </dl>
        {project.href ? (
          <a href={project.href} target="_blank" rel="noreferrer">
            View reference
          </a>
        ) : null}
      </div>
    </article>
  );
}
