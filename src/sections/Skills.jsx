import { useRef, useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { skillCategories, skillsData } from '../data/skills';
import { prefersReducedMotion, registerGsapPlugins } from '../animations/gsapConfig';

const { gsap, Flip } = registerGsapPlugins();

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(skillsData[3]); // React.js default inspect
  const listRef = useRef(null);

  const visibleSkills =
    activeCategory === 'All'
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  const handleCategoryChange = (category) => {
    if (category === activeCategory) return;

    const nextVisible =
      category === 'All'
        ? skillsData
        : skillsData.filter((skill) => skill.category === category);

    if (nextVisible.length && !nextVisible.some((s) => s.id === selectedSkill.id)) {
      setSelectedSkill(nextVisible[0]);
    }

    if (!listRef.current || prefersReducedMotion()) {
      setActiveCategory(category);
      return;
    }

    const state = Flip.getState(listRef.current.children);
    setActiveCategory(category);

    requestAnimationFrame(() => {
      if (!listRef.current) return;
      Flip.from(state, {
        duration: 0.5,
        ease: 'power3.out',
        stagger: 0.02,
        absolute: false,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }
          ),
      });
    });
  };

  return (
    <section id="skills" className="section section-warm">
      <div className="container">
        <div className="skills-layout">
          <div className="skills-sidebar">
            <SectionHeading
              eyebrow="03 · Digital Toolkit"
              title="Capabilities & Stack."
              subtitle="A structured full-stack engineering toolkit across frontend architecture, Node/Express APIs, databases, and creative motion."
            />

            <div className="skills-filter-bar gsap-reveal" role="tablist" aria-label="Skill Categories">
              {skillCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`filter-tab ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {selectedSkill && (
              <aside className="skill-inspector-box gsap-reveal" aria-live="polite">
                <div className="skill-inspector-label">
                  {selectedSkill.category} · {selectedSkill.focus}
                </div>
                <h3 className="skill-inspector-title">{selectedSkill.name}</h3>
                <p className="skill-inspector-desc">{selectedSkill.details}</p>
              </aside>
            )}
          </div>

          <div ref={listRef} className="skills-editorial-list gsap-stagger-group">
            {visibleSkills.map((skill) => {
              const isSelected = selectedSkill?.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  className={`skill-row gsap-stagger-item ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedSkill(skill)}
                  onMouseEnter={() => setSelectedSkill(skill)}
                >
                  <span className="skill-row-code">{skill.short}</span>
                  <span className="skill-row-name">{skill.name}</span>
                  <span className="skill-row-focus">{skill.focus}</span>
                  <span className="skill-row-cat">{skill.category}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
