import { PORTFOLIO_CONFIG } from '../config/portfolioData';
import { ProjectCard } from './ProjectCard';

export function ProjectsSection() {
  return (
    <section id="project" className="projects-section" aria-label="Projects">
      <div className="projects-frame">
      {/* Ink-brush branch silhouettes from Group 33.svg */}
      <img
        src="/assets/branch-ink.svg"
        alt=""
        aria-hidden="true"
        className="projects-bg-ink-left"
      />
      <img
        src="/assets/branch-ink.svg"
        alt=""
        aria-hidden="true"
        className="projects-bg-ink-right"
      />

      <>
        {PORTFOLIO_CONFIG.projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </>
      </div>
    </section>
  );
}