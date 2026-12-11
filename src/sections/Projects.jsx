import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { projectsData } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="section section-offwhite">
      <div className="container">
        <SectionHeading
          eyebrow="04 · Selected Work"
          title="Things I've Built."
          subtitle="Full-stack e-commerce platforms, medical SaaS POS software, business management tooling, and cloud media infrastructure."
        />

        <div className="projects-gallery gsap-stagger-group">
          {projectsData.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              featuredWide={idx === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
