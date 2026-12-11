import { Compass, Cpu, Lightbulb, Target } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profile';
import { useDevicePerformance } from '../hooks/useDevicePerformance';

export default function About({ aboutSlotRef }) {
  const { prefersReducedMotion } = useDevicePerformance();

  const pillars = [
    {
      icon: Compass,
      title: 'Development Philosophy',
      text: profileData.about.philosophy,
    },
    {
      icon: Cpu,
      title: 'Technical Interests',
      text: profileData.about.interests,
    },
    {
      icon: Lightbulb,
      title: 'Problem-Solving Approach',
      text: profileData.about.problemSolving,
    },
    {
      icon: Target,
      title: 'Professional Goals',
      text: profileData.about.careerGoals,
    },
  ];

  return (
    <section id="about" className="about-section section-offwhite">
      <div className="container about-grid">
        {/* Destination slot where the shared 3D portrait settles */}
        <div className="about-portrait-column">
          <div ref={aboutSlotRef} className="about-portrait-slot">
            {prefersReducedMotion && (
              <div className="portrait-depth-card" style={{ height: '100%' }}>
                <div className="portrait-cutout-wrap">
                  <img
                    src="/images/akmal-portrait-cutout.png"
                    alt="Akmal Hassan — MERN Stack Developer"
                    className="portrait-cutout-img"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="about-portrait-caption">
            <span>{profileData.name}</span>
            <span>{profileData.location}</span>
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="02 · Background"
            title={profileData.about.heading}
          />

          <p className="about-lead gsap-reveal">{profileData.about.lead1}</p>
          <p className="about-body gsap-reveal">{profileData.about.lead2}</p>

          <div className="about-editorial-grid gsap-stagger-group">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="about-pillar gsap-stagger-item">
                  <div className="about-pillar-head">
                    <Icon size={17} className="about-pillar-icon" />
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
