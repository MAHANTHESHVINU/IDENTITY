import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="work" className="section projects-section">
      <div className="container">
        <div className="projects-header">
          <div>
            <p className="section-label">
              SELECTED WORK <span>— 2024 / 26</span>
            </p>

            <h2>
              Projects with
              <br />
              purpose.
            </h2>
          </div>

          <p className="projects-intro">
            A few things I've built while exploring machine learning, analytics,
            and software engineering.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="projects-footer">
          <p>Always learning. Always building.</p>

          <a href="#contact">
            Have a project in mind? <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
