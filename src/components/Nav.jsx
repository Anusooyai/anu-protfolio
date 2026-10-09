import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import styles from './Nav.module.css';

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container flex items-center justify-between ${styles.navInner}`}>
        <a href="#" className={styles.logo} onClick={closeMenu}>
          Anu
        </a>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav} aria-label="Main navigation">
          <ul className="flex items-center gap-32">
            <li><a href="#about" className={styles.link}>About</a></li>
            <li><a href="#skills" className={styles.link}>Skills</a></li>
            <li><a href="#projects" className={styles.link}>Projects</a></li>
            <li><a href="#education" className={styles.link}>Education</a></li>
            <li>
              <a href="#contact" className={styles.contactBtn}>Contact</a>
            </li>
          </ul>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className={styles.mobileToggle}
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <div className={styles.mobileNavOverlay} onClick={closeMenu}>
          <nav 
            className={styles.mobileNav} 
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
          >
            <ul className="flex flex-col gap-24 items-center">
              <li><a href="#about" className={styles.link} onClick={closeMenu}>About</a></li>
              <li><a href="#skills" className={styles.link} onClick={closeMenu}>Skills</a></li>
              <li><a href="#projects" className={styles.link} onClick={closeMenu}>Projects</a></li>
              <li><a href="#education" className={styles.link} onClick={closeMenu}>Education</a></li>
              <li>
                <a href="#contact" className={styles.contactBtn} onClick={closeMenu}>Contact</a>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
