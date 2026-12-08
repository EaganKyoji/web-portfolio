import { useEffect, useState } from 'react';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';

export function Navbar() {
  const [activeId, setActiveId] = useState('home');

  const mainNav = PORTFOLIO_CONFIG.navigation.filter((item) => !item.isPillRight);
  const rightNav = PORTFOLIO_CONFIG.navigation.find((item) => item.isPillRight);

  useEffect(() => {
    const sections = PORTFOLIO_CONFIG.navigation
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    setActiveId(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="nav-header" role="banner">
      <nav className="nav-pill-group" aria-label="Primary Navigation">
        {mainNav.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToSection(item.id)}
            className={`nav-link ${activeId === item.id ? 'active' : ''}`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {rightNav && (
        <div className="nav-contact-pill">
          <button
            type="button"
            onClick={() => scrollToSection(rightNav.id)}
            className={`nav-link ${activeId === rightNav.id ? 'active' : ''}`}
          >
            {rightNav.label}
          </button>
        </div>
      )}
    </header>
  );
}