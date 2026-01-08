import { useEffect, useState } from 'react';

/**
 * TornPaperParticles Component
 * Creates floating torn paper particles that move automatically across the screen
 */
const TornPaperParticles = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const particleCount = 30; // Increased count for more particles
    const newParticles = Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 6 + 4, // Smaller sizes: 4-10px
      duration: Math.random() * 8 + 10, // Faster: 10-18s instead of 15-25s
      delay: Math.random() * 5,
      rotation: Math.random() * 360,
      // Create irregular torn paper shape
      clipPath: `polygon(
        ${Math.random() * 15}% ${Math.random() * 15}%,
        ${80 + Math.random() * 15}% ${Math.random() * 20}%,
        ${85 + Math.random() * 15}% ${35 + Math.random() * 30}%,
        ${80 + Math.random() * 15}% ${75 + Math.random() * 20}%,
        ${Math.random() * 20}% ${80 + Math.random() * 15}%,
        ${Math.random() * 15}% ${35 + Math.random() * 30}%
      )`
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute paper-particle"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size * 1.5}px`,
            clipPath: particle.clipPath,
            background: 'rgba(156, 163, 175, 0.6)',
            boxShadow: '0 0 6px rgba(156, 163, 175, 0.4), inset 0 0 2px rgba(156, 163, 175, 0.2)',
            filter: 'blur(0.2px)',
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`,
            opacity: 0.5,
            transform: `rotate(${particle.rotation}deg)`
          }}
        />
      ))}
    </div>
  );
};

export default TornPaperParticles;