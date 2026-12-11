import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';

function ProceduralBmsPreview() {
  const bars = [44, 68, 56, 86, 72, 95];
  return (
    <div className="project-procedural-preview" aria-hidden="true">
      <div className="bms-dashboard-mock">
        <div className="bms-mock-top">
          <span>BMS · OPERATIONS OVERVIEW</span>
          <span>MERN SUITE</span>
        </div>
        <div className="bms-mock-bars">
          {bars.map((h, i) => (
            <div key={i} className="bms-mock-bar" style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="bms-mock-rows">
          <div className="bms-mock-kpi">Inventory</div>
          <div className="bms-mock-kpi">Invoicing</div>
          <div className="bms-mock-kpi">Analytics</div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, featuredWide = false }) {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = (((e.clientY - rect.top) / rect.height) - 0.5) * -4.5;
    const ry = (((e.clientX - rect.left) / rect.width) - 0.5) * 4.5;
    el.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
  };

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = '';
    }
  };

  return (
    <article
      ref={cardRef}
      className={`project-card gsap-stagger-item ${featuredWide ? 'featured-wide' : ''}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="project-media-wrap">
        <span className="project-type-badge">{project.category}</span>
        {project.image ? (
          <img
            src={project.image}
            alt={project.name}
            className="project-media-img"
            loading="lazy"
          />
        ) : (
          <ProceduralBmsPreview />
        )}
      </div>

      <div className="project-body">
        <div>
          <h3 className="project-title">{project.name}</h3>
          <p className="project-desc">{project.shortDescription}</p>
        </div>

        <div className="project-tech-list">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-actions">
          <div className="project-links-group">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="project-link-btn live"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="project-link-btn repo"
            >
              <Github size={14} />
              GitHub
            </a>
          </div>

          <Link to={`/projects/${project.slug}`} className="project-detail-link">
            Case Study
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
