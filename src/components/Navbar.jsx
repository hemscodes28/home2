import { useState, useEffect } from 'react';
import DevelopersModal from './DevelopersModal';
import '../styles/animations.css';

/**
 * Navbar Component
 * Sticky navigation with premium hover effects
 */
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showDevelopersModal, setShowDevelopersModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'prizes', label: 'Prizes' },
    { id: 'sponsors', label: 'Sponsors' },
    { id: 'contact', label: 'Contact' },
    { id: 'register', label: 'Register' }
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-int-black/95 backdrop-blur-md border-b border-int-red/30' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Left: Logo + INTELLINA (left-most) */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <img src="/assets/cit-logo.png" alt="CIT Logo" className="h-10 w-auto" />
              <div>
                <div className="text-2xl md:text-3xl font-heading font-bold text-int-glow">INTELLINA</div>
                <div className="text-sm text-int-glow">2K26</div>
              </div>
            </div>

            {/* Spacer to leave a gap for future features */}
            <div className="hidden md:block flex-1" />

            {/* Desktop Menu (center/right area) */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="premium-link text-white font-heading font-bold text-sm uppercase tracking-wider"
                  aria-label={item.label}
                >
                  {item.label}
                </a>
              ))}

              {/* Developers Icon */}
              <button
                onClick={() => setShowDevelopersModal(true)}
                className="p-2 text-int-glow group"
                aria-label="Developers"
              >
                <svg 
                  className="w-5 h-5 premium-icon"
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" 
                  />
                </svg>
              </button>

              {/* (removed duplicate right-side logo) */}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-int-glow p-2"
              aria-label="Toggle menu"
            >
              <svg 
                className="w-6 h-6" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-int-red/30">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="block py-3 text-white font-heading font-bold text-sm uppercase tracking-wider premium-link"
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setShowDevelopersModal(true);
                  setIsMenuOpen(false);
                }}
                className="block py-3 text-int-glow font-body font-medium text-sm uppercase tracking-wider"
              >
                Developers
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Developers Modal */}
      {showDevelopersModal && (
        <DevelopersModal onClose={() => setShowDevelopersModal(false)} />
      )}
    </>
  );
};

export default Navbar;

