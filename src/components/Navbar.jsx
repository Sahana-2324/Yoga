import { useEffect, useState } from 'react';
import Logo from './Logo';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Instructors', href: '#instructors' },
  { label: 'Yoga Classes', href: '#classes' },
  { label: 'Student Reviews', href: '#reviews' },
  { label: 'Contact Us', href: '#contact' },
];

function Navbar({ onJoinClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const sectionEl = document.querySelector(NAV_LINKS[i].href);
        if (sectionEl && sectionEl.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].href);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavLinkClick = (href) => {
    setActiveSection(href);
    setIsMenuOpen(false);
  };

  const handleJoinButtonClick = () => {
    setIsMenuOpen(false);
    if (onJoinClick) {
      onJoinClick();
    }
  };

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          className="navbar__brand"
          aria-label="Prana Sanctuary Home"
          onClick={() => handleNavLinkClick('#home')}
        >
          <Logo variant="dark" />
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`navbar__link ${
                    activeSection === item.href ? 'navbar__link--active' : ''
                  }`}
                  onClick={() => handleNavLinkClick(item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="btn btn--primary btn--sm navbar__cta"
            onClick={handleJoinButtonClick}
          >
            Join a Class
          </button>

          <button
            type="button"
            className={`navbar__toggle ${isMenuOpen ? 'is-open' : ''}`}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className="navbar__toggle-line" />
            <span className="navbar__toggle-line" />
            <span className="navbar__toggle-line" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`navbar__drawer ${isMenuOpen ? 'navbar__drawer--open' : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul className="navbar__drawer-list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`navbar__drawer-link ${
                    activeSection === item.href ? 'navbar__drawer-link--active' : ''
                  }`}
                  tabIndex={isMenuOpen ? 0 : -1}
                  onClick={() => handleNavLinkClick(item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="btn btn--primary navbar__drawer-cta"
            tabIndex={isMenuOpen ? 0 : -1}
            onClick={handleJoinButtonClick}
          >
            Join a Class
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
