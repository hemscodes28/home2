import { useEffect, useState } from 'react';
import { useLoaderProgress } from '../hooks/useLoaderProgress';
import DecryptedText from './DecryptedText';
import '../styles/animations.css';

/**
 * LoadingScreen Component
 * Full-screen loading page with new animated loader and torn paper particles
 */
const LoadingScreen = ({ onComplete }) => {
  const { progress } = useLoaderProgress();
  const [showReady, setShowReady] = useState(false);

  // Show loader for 10s, then show "Ready to roar" and wait for quote reveal to complete
  useEffect(() => {
    const tShow = setTimeout(() => setShowReady(true), 10000); // 10s

    return () => {
      clearTimeout(tShow);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-int-black overflow-hidden flex items-center justify-center">
      {/* Background fog and grain */}
      <div className="fog-overlay" />
      <div className="grain-overlay" />

      {/* Red crack/vein glow behind image */}
      <div 
        className="absolute inset-0 flex items-center justify-center"
        style={{
          animation: 'crack-glow 2s ease-in-out infinite'
        }}
      >
        <svg className="w-full h-full opacity-30" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet">
          <path
            d="M 200 100 Q 150 200 200 300 Q 250 200 200 100 M 100 200 Q 200 150 300 200 Q 200 250 100 200"
            stroke="#FF2E2E"
            strokeWidth="2"
            fill="none"
            filter="url(#glow)"
          >
            <animate
              attributeName="opacity"
              values="0.3;0.8;0.3"
              dur="2s"
              repeatCount="indefinite"
            />
          </path>
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>

      {/* Main Image Container */}
      {/* Main Image Container - only show during initial loading, hide for Ready screen */}
      {!showReady && (
        <div className="absolute inset-0 z-20">
          <div className="relative w-full h-full">
            {/* Background gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-br from-int-black/20 via-transparent to-int-navy/30 z-10" />
            
            <img
              src="/assets/loading-hero2.png"
              alt="INTELLINA 2K26"
              className="w-full h-full object-contain"
              style={{
                filter: 'brightness(1.15) contrast(1.1) saturate(1.05)',
                transform: 'scale(1.02)', // Slight zoom for dynamic feel
                animation: 'subtle-zoom 20s ease-in-out infinite alternate'
              }}
            />
            
            {/* Subtle animated overlay for atmosphere */}
            <div 
              className="absolute inset-0 z-20"
              style={{
                background: 'radial-gradient(circle at 30% 40%, rgba(255, 46, 46, 0.03) 0%, transparent 50%), radial-gradient(circle at 70% 60%, rgba(255, 46, 46, 0.02) 0%, transparent 50%)',
                animation: 'pulse-overlay 8s ease-in-out infinite'
              }}
            />
          </div>
        </div>
      )}

      {/* Content Container */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-40" style={{ fontFamily: 'Courier New, monospace' }}>
        {!showReady ? (
          <>
            {/* Title */}
            <h1 
              className="text-6xl md:text-8xl font-heading font-black text-white mb-12 tracking-wider"
              style={{
                animation: 'fade-in 1s ease-in'
              }}
            >
              INTELLINA 2K26
            </h1>

            {/* New Animated Loader */}
            <div className="loader" style={{ '--text-color': '#000000', '--shadow-color': '#333333', '--shine-color': '#00000020' }}>
              <div className="text"><span>Loading</span></div>
              <div className="text"><span>Loading</span></div>
              <div className="text"><span>Loading</span></div>
              <div className="text"><span>Loading</span></div>
              <div className="text"><span>Loading</span></div>
              <div className="text"><span>Loading</span></div>
              <div className="text"><span>Loading</span></div>
              <div className="text"><span>Loading</span></div>
              <div className="text"><span>Loading</span></div>
              <div className="line"></div>
            </div>

            {/* Subtitle */}
            <p 
              className="text-lg md:text-xl text-white font-body font-light mt-8"
              style={{
                animation: 'fade-in 1.5s ease-in'
              }}
            >
              A National Level Technical Fest
            </p>
          </>
        ) : (
          // Ready to roar screen (shown for 5s) - full black quote box
          <div className="flex flex-col items-center">
            <div className="p-8 bg-black rounded-md shadow-lg max-w-3xl border-2 border-int-glow"
                 style={{
                   boxShadow: '0 0 30px rgba(255, 46, 46, 0.5), inset 0 0 30px rgba(255, 46, 46, 0.1)',
                   animation: 'neon-pulse 2s ease-in-out infinite'
                 }}>
              <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-white mb-4 text-center">Ready to roar</h2>
              <div className="text-center text-white text-lg md:text-xl">
                <DecryptedText
                  text={'Learning has no boundaries- technical or non-technical. Every skill matters, every idea counts, and every effort builds the future.'}
                  speed={80}
                  sequential={true}
                  revealDirection="start"
                  className="text-white"
                  parentClassName="decrypted-parent"
                  encryptedClassName="decrypted-encrypted"
                  animateOn={'view'}
                  onRevealComplete={() => {
                    try { onComplete(); } catch (e) {}
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoadingScreen;
