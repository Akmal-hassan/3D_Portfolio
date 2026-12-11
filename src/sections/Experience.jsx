import SectionHeading from '../components/SectionHeading';
import { experienceData } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="section section-dark">
      <div className="container">
        <SectionHeading
          eyebrow="05 · Journey"
          title="My Development Journey."
          subtitle="From web foundations to architecting full-stack MERN platforms and purposeful 3D digital experiences."
          centered
        />

        <div className="timeline-wrapper">
          <div className="timeline-track" aria-hidden="true">
            <div className="timeline-progress" />
          </div>

          <div className="timeline-list">
            {experienceData.map((item) => (
              <article key={item.id} className="timeline-item">
                <span className="timeline-node" aria-hidden="true" />
                <div className="timeline-meta">
                  <span className="timeline-period">{item.period}</span>
                  <span className="timeline-stage">{item.stage}</span>
                </div>
                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-desc">{item.description}</p>
                <div className="timeline-highlights">
                  {item.highlights.map((chip) => (
                    <span key={chip} className="timeline-highlight-chip">
                      {chip}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
