import { useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroAboutStage from './components/HeroAboutStage';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Services from './sections/Services';
import Contact from './sections/Contact';
import ProjectDetail from './pages/ProjectDetail';
import { initPortfolioScrollAnimations } from './animations/scrollAnimations';

function HomePage() {
  const mainRef = useRef(null);

  useEffect(() => {
    return initPortfolioScrollAnimations(mainRef);
  }, []);

  return (
    <div ref={mainRef}>
      <HeroAboutStage />
      <Skills />
      <Projects />
      <Experience />
      <Services />
      <Contact />
    </div>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/') return;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <div className="app-grain" aria-hidden="true" />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
