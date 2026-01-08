import { useEffect, useRef, useState } from 'react';
import '../styles/animations.css';
import TornPaperParticles from './TornPaperParticles';

/**
 * Hero Component
 * Main hero section with parallax, floating particles, and premium CTA button
 */
const Hero = () => {
  const heroRef = useRef(null);
  const buttonRef = useRef(null);
  const [particles, setParticles] = useState([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [buttonTransform, setButtonTransform] = useState({ x: 0, y: 0 });

  // Generate floating red particles
  useEffect(() => {
    const particleCount = 20;
    const newParticles = Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  // Parallax effect on mouse move
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      setMousePos({ x, y });

      // Magnetic button effect
      if (buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();
        const buttonCenterX = rect.left + rect.width / 2;
        const buttonCenterY = rect.top + rect.height / 2;
        
        const distanceX = clientX - buttonCenterX;
        const distanceY = clientY - buttonCenterY;
        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
        
        // Magnetic effect within 150px radius
        if (distance < 150) {
          const strength = (150 - distance) / 150;
          const pullX = (distanceX / distance) * strength * 10;
          const pullY = (distanceY / distance) * strength * 10;
          setButtonTransform({ x: pullX, y: pullY });
        } else {
          setButtonTransform({ x: 0, y: 0 });
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Handle CTA button click
  const handleCTAClick = () => {
    // Scroll to next section (About)
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(rgba(5, 5, 5, 0.7), rgba(7, 18, 51, 0.5)), url(/assets/hero-background.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Parallax background */}
      <div 
        className="absolute inset-0 parallax"
        style={{
          backgroundImage: 'url(/assets/hero-background.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
          filter: 'blur(2px) brightness(0.3)'
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-int-black/80 via-int-navy/60 to-int-black/80" />

      {/* Floating Red Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-int-glow"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              boxShadow: `0 0 ${particle.size * 3}px rgba(255, 46, 46, 0.6)`,
              animation: `float ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`,
              opacity: 0.7
            }}
          />
        ))}
      </div>

      {/* Torn Paper Particles */}
      <TornPaperParticles />

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        {/* Title (logo removed here to avoid duplicate) */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <h1 
            className="text-7xl md:text-9xl font-heading font-black text-int-glow tracking-wider premium-glow-text"
            style={{
              animation: 'fade-in 1s ease-in, slide-up 1s ease-out'
            }}
          >
            INTELLINA 2K26
          </h1>
        </div>
        
        {/* Glowing underline */}
        <div 
          className="mx-auto w-64 h-1 bg-int-glow mb-12"
          style={{
            boxShadow: '0 0 20px rgba(255, 46, 46, 0.8)',
            animation: 'neon-pulse 2s ease-in-out infinite'
          }}
        />

        <p 
          className="text-2xl md:text-3xl text-white font-body font-light mb-12 max-w-3xl mx-auto"
          style={{
            animation: 'fade-in 1.5s ease-in'
          }}
        >
          A National Level Technical Fest
        </p>

        {/* Premium CTA Button */}
        <button
          ref={buttonRef}
          onClick={handleCTAClick}
          className="premium-button px-12 py-4 md:px-16 md:py-5 text-xl md:text-2xl font-heading font-bold text-int-glow border-2 border-int-glow bg-int-black/50 backdrop-blur-sm rounded-lg"
          style={{
            transform: `translate(${buttonTransform.x}px, ${buttonTransform.y}px)`,
            transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}
        >
          <span>Enter the Upside Down</span>
        </button>
      </div>

      {/* Scroll indicator */}
      <div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce"
        style={{
          animation: 'bounce 2s infinite'
        }}
      >
        <div className="w-6 h-10 border-2 border-int-glow rounded-full flex justify-center p-2">
          <div className="w-1 h-3 bg-int-glow rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

