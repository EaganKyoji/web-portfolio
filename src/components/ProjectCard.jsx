import { useInView } from '../hooks/useInView';

export function ProjectCard({ project, index }) {
  const [ref, open] = useInView({ threshold: 0.45, triggerOnce: true });
  return (
    <div ref={ref} className={`card card-${index} ${open ? 'is-open' : ''}`}
      style={{ '--tilt': `${project.tiltDeg}deg`, '--delay': `${index * 0.25}s` }}>
      <div className="card-flip">
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="card-inside" data-koi-avoid>
        {project.isComingSoon ? <h3 className="card-soon">{project.title}</h3> : (
          <>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <strong>{project.ctaText}</strong>
          </>
        )}
      </a>
      <span className="card-cover" aria-hidden="true">{'一二三'[index]}</span>
      </div>
    </div>
  );
}
