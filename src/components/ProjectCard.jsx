import { ArrowUpRight } from "lucide-react";
import ProjectVisual from "./ProjectVisual";

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className={`project-visual ${project.visual}`}>
        <ProjectVisual type={project.visual} />

        <span className="project-number">{project.number}</span>
      </div>

      <div className="project-info">
        <p className="project-category">{project.category}</p>

        <h3>{project.title}</h3>

        <p className="project-description">{project.description}</p>

        <div className="project-tags">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-links">
          {project.demo && (
            <a
              className="project-action project-action-demo"
              href={project.demo}
              target="_blank"
              rel="noreferrer"
            >
              {project.demoLabel || "Live demo"} <ArrowUpRight size={16} />
            </a>
          )}

          {project.github && (
            <a
              className="project-action project-action-source"
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              Source code <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
