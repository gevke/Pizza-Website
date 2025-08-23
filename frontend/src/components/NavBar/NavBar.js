import React, { useEffect, useState } from 'react';
import styles from './NavBar.module.css';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'menu', label: 'Menu' },
  { id: 'contact', label: 'Contact Us' },
];

const NavBar = () => {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const offsets = sections.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, offset: Infinity };
        const rect = el.getBoundingClientRect();
        return { id, offset: Math.abs(rect.top - 100) };
      });
      const nearest = offsets.reduce((a, b) => (a.offset < b.offset ? a : b));
      setActive(nearest.id);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={styles.navBar}>
      {sections.map(({ id, label }) => (
        <button
          key={id}
          className={active === id ? `${styles.tabButton} ${styles.activeTab}` : styles.tabButton}
          onClick={() => scrollToSection(id)}
        >
          {label}
        </button>
      ))}
    </nav>
  );
};

export default NavBar;
