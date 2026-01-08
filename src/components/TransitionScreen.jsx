import { useEffect, useState } from 'react';
import '../styles/animations.css';

/**
 * TransitionScreen Component
 * Shows "READY TO ROAR" with shake, glow, and glitch effects
 */
const TransitionScreen = ({ onComplete }) => {
  const [showGlitch, setShowGlitch] = useState(false);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    // Fade to black first
    setTimeout(() => {
      setShowText(true);
    }, 200);

    // Add glitch effect
    setTimeout(() => {
      setShowGlitch(true);
    }, 800);

    // Complete transition - shorter timing
    setTimeout(() => {
      onComplete();
    }, 2000);
  }, [onComplete]);

  return (
    <div 
      className="fixed inset-0 z-[60] bg-int-black flex items-center justify-center"
      style={{
        animation: showText ? 'fade-in 0.5s ease-in' : 'none'
      }}
    >
      {/* Red pulse background */}
      <div 
        className="absolute inset-0 bg-int-red opacity-0"
        style={{
          animation: showText ? 'pulse 1s ease-in-out infinite' : 'none'
        }}
      />

      {/* Main Text */}
      {showText && (
        <div className="flex flex-col items-center">
          <h1
            className={`text-5xl md:text-7xl font-heading font-black text-int-glow tracking-wider text-center mb-8 ${
              showGlitch ? 'animate-glitch' : ''
            }`}
            style={{
              textShadow: '0 0 30px rgba(255, 46, 46, 0.9), 0 0 60px rgba(255, 46, 46, 0.6)',
              animation: showGlitch 
                ? 'glitch-text 0.3s ease-in-out infinite, shake 0.5s ease-in-out, glow-expand 2s ease-out forwards'
                : 'fade-in 0.5s ease-in'
            }}
          >
            READY TO ROAR
          </h1>
          
          {/* Technical Event Quote */}
          <p 
            className="text-xl md:text-2xl text-int-teal font-heading font-light italic text-center px-4"
            style={{
              textShadow: '0 0 10px rgba(14, 91, 91, 0.6)',
              animation: 'fade-in 1s ease-in 0.5s both'
            }}
          >
            "Where Innovation Meets Excellence"
          </p>
        </div>
      )}
    </div>
  );
};

export default TransitionScreen;

