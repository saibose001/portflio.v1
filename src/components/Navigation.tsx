import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { EDITORIAL_EASE } from './MotionPrimitives';
import type { Theme } from '../App';

interface NavigationProps {
  activeSection: string;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
}

export function Navigation({ activeSection, theme, onThemeChange }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className="site-nav">
        <div className="container site-nav-inner">
          <a href="#about" className="nav-brand" aria-label="Sai Bose — Home">
            <span className="nav-brand-mark" aria-hidden="true" />
            <span>{portfolioData.personal.brand}</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {portfolioData.navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`nav-link ${isActive ? 'is-active' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                    >
                      {item.label}
                      {isActive &&
                        (prefersReducedMotion ? (
                          <span className="nav-link-indicator" aria-hidden="true" />
                        ) : (
                          <motion.span
                            layoutId="nav-active-underline"
                            className="nav-link-indicator"
                            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                            aria-hidden="true"
                          />
                        ))}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            className="nav-theme-toggle"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            onClick={() => onThemeChange(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="nav-menu-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          >
            <nav aria-label="Mobile sections">
              <ul className="mobile-drawer-list">
                {portfolioData.navigation.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={`mobile-drawer-link ${isActive ? 'is-active' : ''}`}
                        onClick={handleLinkClick}
                        aria-current={isActive ? 'location' : undefined}
                      >
                        <span>{item.label}</span>
                        <span className="mono-label">0{idx + 1}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mobile-drawer-meta">
              <span>{portfolioData.personal.fullName}</span>
              <span>{portfolioData.personal.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
