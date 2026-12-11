import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ExternalLink, Github } from 'lucide-react';
import Button from '../components/Button';
import { projectsData } from '../data/projects';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projectsData.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return (
      <section className="project-detail-page container">
        <Link to="/" className="btn btn-secondary">
          <ArrowLeft size={16} />
          Back to Portfolio
        </Link>
        <div className="detail-hero-card" style={{ padding: '3rem' }}>
          <h1 className="section-title">Project Not Found</h1>
          <p className="section-subtitle">
            The project route you requested does not exist. Return to the main portfolio to browse
            all featured builds.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="project-detail-page container">
      <Link to="/" className="btn btn-secondary">
        <ArrowLeft size={16} />
        Back to Portfolio
      </Link>

      <article className="detail-hero-card">
        {project.image && (
          <div className="detail-banner">
            <img src={project.image} alt={project.name} />
          </div>
        )}

        <div className="detail-content">
          <div>
            <span className="section-eyebrow">
              <span className="section-eyebrow-rule" />
              {project.category}
            </span>
            <h1 className="section-title">{project.name}</h1>
            <p className="about-lead">{project.overview}</p>
          </div>

          <div className="detail-columns">
            <div className="editorial-card" style={{ padding: '1.5rem', borderRadius: '16px' }}>
              <h2 className="service-title" style={{ marginBottom: '1rem' }}>
                Key Engineering Highlights
              </h2>
              <ul style={{ display: 'grid', gap: '0.8rem' }}>
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', color: 'var(--text-secondary)' }}
                  >
                    <CheckCircle2 size={18} style={{ color: 'var(--green-sage)', flexShrink: 0, marginTop: '3px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="editorial-card" style={{ padding: '1.5rem', borderRadius: '16px' }}>
              <h2 className="service-title" style={{ marginBottom: '1rem' }}>
                Tech Stack & Links
              </h2>
              <div className="project-tech-list" style={{ marginBottom: '1.5rem' }}>
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <Button href={project.liveUrl} target="_blank" rel="noreferrer" variant="primary">
                  <ExternalLink size={16} />
                  Live Demo
                </Button>
                <Button href={project.githubUrl} target="_blank" rel="noreferrer" variant="secondary">
                  <Github size={16} />
                  GitHub Repository
                </Button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
