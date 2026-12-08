import { ArrowUpRight, Github } from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import { EditorialReveal } from './MotionPrimitives';

function ProjectSpread({ project }: { project: ProjectItem }) {
  return (
    <article className="project-spread" aria-labelledby={`project-title-${project.id}`}>
      <div className="project-details-pane">
        <div>
          <div className="project-meta-top">
            <span className="project-number">PROJECT {project.number}</span>
            <span className="mono-label">Selected Work</span>
          </div>

          <h3 id={`project-title-${project.id}`} className="project-title">
            {project.title}
          </h3>

          {project.description.trim().length > 0 ? (
            <p className="project-description">{project.description}</p>
          ) : (
            <div className="project-configurable-box">
              Description, confirmed stack tags, and repository links for this project are
              configurable in <code>src/data/portfolio.ts</code>.
            </div>
          )}
        </div>

        <div>
          {project.technologies.length > 0 && (
            <div className="project-tech-block">
              <span className="mono-label">Technologies</span>
              <ul className="project-tech-tags">
                {project.technologies.map((tech) => (
                  <li key={tech} className="project-tech-tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="project-links-row">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>Live Demo</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}

            {!project.githubUrl && !project.liveUrl && (
              <span className="project-link-placeholder">
                GitHub and live demo URLs can be added in portfolio data when ready.
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container section-layout">
        <EditorialReveal className="section-rail">
          <span className="section-index">Selected Project</span>
          <h2 id="projects-heading" className="section-heading">
            Featured Build
          </h2>
          <p className="section-kicker">Software &amp; Systems</p>
        </EditorialReveal>

        <div className="project-editorial">
          {portfolioData.projects.map((project, index) => (
            <EditorialReveal key={project.id} delay={index * 0.08}>
              <ProjectSpread project={project} />
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
