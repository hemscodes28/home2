import { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import './styles/animations.css';

/**
 * Main App Component
 * Manages loading sequence and page transitions
 */
function App() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [showHomepage, setShowHomepage] = useState(false);

  const handleLoadingComplete = () => {
    // After loading (10-15s handled by LoadingScreen), go straight to homepage
    setLoadingComplete(true);
    setTimeout(() => setShowHomepage(true), 300);
  };

  const handleTransitionComplete = () => {
    setTransitionComplete(true);
    setTimeout(() => {
      setShowHomepage(true);
    }, 500);
  };

  // Cursor light effect
  useEffect(() => {
    if (!showHomepage) return;

    const cursorLight = document.createElement('div');
    cursorLight.className = 'cursor-light';
    document.body.appendChild(cursorLight);

    const handleMouseMove = (e) => {
      cursorLight.style.left = `${e.clientX - 200}px`;
      cursorLight.style.top = `${e.clientY - 200}px`;
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeChild(cursorLight);
    };
  }, [showHomepage]);

  return (
    <div className="App">
      {/* Loading Screen */}
      {!loadingComplete && (
        <LoadingScreen onComplete={handleLoadingComplete} />
      )}

      {/* Homepage (shown after loading) */}
      {showHomepage && (
        <>
          <Navbar />
          <main>
            <section id="home">
              <Hero />
            </section>
            
            {/* About Section */}
            <section 
              id="about" 
              className="relative min-h-screen flex items-center justify-center overflow-hidden"
              style={{
                backgroundImage: 'linear-gradient(rgba(5, 5, 5, 0.8), rgba(26, 26, 26, 0.7)), url(/assets/about-section.jpeg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed'
              }}
            >
              <div className="absolute inset-0 bg-int-charcoal/60" />
              <div className="relative z-10 text-center px-4">
                <h2 className="text-5xl md:text-7xl font-heading font-bold text-int-glow mb-4 premium-glow-text">About</h2>
                <p className="text-white font-body text-lg md:text-xl max-w-3xl mx-auto">Coming soon...</p>
              </div>
            </section>
            
            {/* Prizes Section */}
            <section 
              id="prizes" 
              className="relative min-h-screen flex items-center justify-center overflow-hidden"
              style={{
                backgroundImage: 'linear-gradient(rgba(7, 18, 51, 0.8), rgba(5, 5, 5, 0.7)), url(/assets/prizes-section.jpeg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed'
              }}
            >
              <div className="absolute inset-0 bg-int-navy/60" />
              <div className="relative z-10 text-center px-4">
                <h2 className="text-5xl md:text-7xl font-heading font-bold text-int-glow mb-4 premium-glow-text">Prizes</h2>
                <p className="text-white font-body text-lg md:text-xl max-w-3xl mx-auto">Coming soon...</p>
              </div>
            </section>
            
            {/* Sponsors Section */}
            <section 
              id="sponsors" 
              className="relative min-h-screen flex items-center justify-center overflow-hidden"
              style={{
                backgroundImage: 'linear-gradient(rgba(5, 5, 5, 0.8), rgba(26, 26, 26, 0.7)), url(/assets/sponsors-section.jpeg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed'
              }}
            >
              <div className="absolute inset-0 bg-int-charcoal/60" />
              <div className="relative z-10 text-center px-4">
                <h2 className="text-5xl md:text-7xl font-heading font-bold text-int-glow mb-4 premium-glow-text">Sponsors</h2>
                <p className="text-white font-body text-lg md:text-xl max-w-3xl mx-auto">Coming soon...</p>
              </div>
            </section>
            
            {/* Contact Section */}
            <section 
              id="contact" 
              className="relative min-h-screen flex items-center justify-center overflow-hidden"
              style={{
                backgroundImage: 'linear-gradient(rgba(7, 18, 51, 0.8), rgba(5, 5, 5, 0.7)), url(/assets/contact-section.jpeg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed'
              }}
            >
              <div className="absolute inset-0 bg-int-navy/60" />
              <div className="relative z-10 text-center px-4">
                <h2 className="text-5xl md:text-7xl font-heading font-bold text-int-glow mb-4 premium-glow-text">Contact</h2>
                <p className="text-white font-body text-lg md:text-xl max-w-3xl mx-auto">Coming soon...</p>
              </div>
            </section>
            
            <section id="register" className="min-h-screen bg-int-charcoal flex items-center justify-center">
              <div className="text-center">
                <h2 className="text-5xl font-heading font-bold text-int-glow mb-4">Register</h2>
                <p className="text-white font-body">Coming soon...</p>
              </div>
            </section>
          </main>
        </>
      )}

      {/* Grain overlay (always visible) */}
      <div className="grain-overlay" />
    </div>
  );
}

export default App;

