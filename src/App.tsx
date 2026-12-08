import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { portfolioData } from './data/portfolio';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { TechStack } from './components/TechStack';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Achievements } from './components/Achievements';
import { Resume } from './components/Resume';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export type Theme = 'dark' | 'light';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('about');
  const [theme, setTheme] = useState<Theme>(() => {
    const storedTheme = window.localStorage.getItem('portfolio-theme');
    return storedTheme === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const sectionIds = portfolioData.navigation.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const updateActiveFromScroll = () => {
      const scrollMarker = window.scrollY + 140;
      let current = sectionIds[0];

      for (const el of elements) {
        if (el.offsetTop <= scrollMarker) {
          current = el.id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActiveSection(current);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('resize', updateActiveFromScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('resize', updateActiveFromScroll);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navigation activeSection={activeSection} theme={theme} onThemeChange={setTheme} />

      <main id="main-content">
        <Hero />
        <Projects />
        <TechStack />
        <Experience />
        <Education />
        <Achievements />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  );
}

export default App;
