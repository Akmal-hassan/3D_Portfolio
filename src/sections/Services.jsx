import {
  CloudCog,
  Cpu,
  Layers,
  MonitorSmartphone,
  ShoppingBag,
  Webhook,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { servicesData } from '../data/services';

const ICON_MAP = {
  Layers,
  Cpu,
  CloudCog,
  ShoppingBag,
  Webhook,
  MonitorSmartphone,
};

export default function Services() {
  return (
    <section id="services" className="section section-offwhite">
      <div className="container">
        <div className="services-asymmetric">
          <div className="services-intro-sticky">
            <SectionHeading
              eyebrow="06 · Services"
              title="What I Can Build."
              subtitle="Full-stack engineering tailored for startups, growing businesses, and teams seeking reliable web architecture paired with thoughtful design."
            />
          </div>

          <div className="services-grid gsap-stagger-group">
            {servicesData.map((service, idx) => {
              const Icon = ICON_MAP[service.icon] || Layers;
              return (
                <article key={service.id} className="service-card gsap-stagger-item">
                  <div className="service-card-top">
                    <span className="service-index">0{idx + 1}</span>
                    <div className="service-icon-box">
                      <Icon size={20} />
                    </div>
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.description}</p>
                  <div className="service-deliverables">
                    {service.deliverables.map((tag) => (
                      <span key={tag} className="service-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
