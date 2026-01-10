import { useEffect, useState } from 'react';
import { useLoaderProgress } from '../hooks/useLoaderProgress';
import DecryptedText from './DecryptedText';
import '../styles/animations.css';

/**
 * LoadingScreen Component
 * Full-screen loading page with hover effect images and animated loader
 */
const LoadingScreen = ({ onComplete }) => {
  const { progress } = useLoaderProgress();
  const [showReady, setShowReady] = useState(false);
  const [showCracking, setShowCracking] = useState(false);

  // Show loader for 10s, then show "Ready to roar"
  useEffect(() => {
    const tShow = setTimeout(() => setShowReady(true), 10000); // 10s

    return () => {
      clearTimeout(tShow);
    };
  }, []);

  return (
    <div className={`fixed inset-0 z-50 overflow-hidden flex items-center justify-center ${showCracking ? 'bg-int-red' : 'bg-int-black'}`}>
      {/* Background fog and grain */}
      <div className="fog-overlay" />
      <div className="grain-overlay" />

      {/* Red crack/vein glow behind image (subtle background effect) */}
      <div 
        className="absolute inset-0 flex items-center justify-center"
        style={{
          animation: 'crack-glow 2s ease-in-out infinite'
        }}
      >
        <svg className="w-full h-full opacity-20" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet">
          <path
            d="M 200 100 Q 150 200 200 300 Q 250 200 200 100 M 100 200 Q 200 150 300 200 Q 200 250 100 200"
            stroke="#FF2E2E"
            strokeWidth="2"
            fill="none"
            filter="url(#glow)"
          >
            <animate
              attributeName="opacity"
              values="0.2;0.6;0.2"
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

      {/* Main Image Container with Hover Effect - only show during initial loading */}
      {!showReady && (
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="relative w-full h-full max-w-4xl max-h-[70vh]">
            {/* Background gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-br from-int-black/30 via-transparent to-int-navy/40 z-10 rounded-2xl" />
            
            {/* Loading Hero Image */}
            <div 
              className="w-full h-full rounded-2xl overflow-hidden"
              style={{
                filter: 'brightness(1.1) contrast(1.05) saturate(1.05)',
                animation: 'subtle-zoom 20s ease-in-out infinite alternate'
              }}
            >
              <img
                src="/assets/loading-hero2.png"
                alt="Loading Hero"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            
            {/* Subtle animated overlay for atmosphere */}
            <div 
              className="absolute inset-0 z-20 rounded-2xl pointer-events-none"
              style={{
                background: 'radial-gradient(circle at 30% 40%, rgba(255, 46, 46, 0.05) 0%, transparent 50%), radial-gradient(circle at 70% 60%, rgba(255, 46, 46, 0.03) 0%, transparent 50%)',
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
            {/* Title - RED COLOR */}
            <h1 
              className="text-6xl md:text-8xl font-heading font-black text-int-glow mb-12 tracking-wider premium-glow-text"
              style={{
                animation: 'fade-in 1s ease-in',
                textShadow: '0 0 20px rgba(255, 46, 46, 0.8), 0 0 40px rgba(255, 46, 46, 0.5)'
              }}
            >
              INTELLINA 2K26
            </h1>

            {/* New Animated Loader */}
            <div className="loader" style={{ '--text-color': '#FFFFFF', '--shadow-color': '#333333', '--shine-color': '#FFFFFF20' }}>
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
        ) : !showCracking && (
          // Ready to roar screen - full black quote box
          <div className="flex flex-col items-center">
            <div className="p-8 bg-black rounded-md shadow-lg max-w-3xl border-4 border-int-glow"
                 style={{
                   boxShadow: '0 0 50px rgba(255, 46, 46, 1), inset 0 0 50px rgba(255, 46, 46, 0.2)',
                   animation: 'neon-pulse 2s ease-in-out infinite'
                 }}>
              <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-white mb-4 text-center">Ready to roar</h2>
              <div className="text-center text-white text-lg md:text-xl">
                <DecryptedText
                  text={
                    'Learning has no boundaries- technical or non-technical. Every skill matters, every idea counts, and every effort builds the future.'
                  }
                  speed={80}
                  sequential={true}
                  revealDirection="start"
                  className="text-white"
                  parentClassName="decrypted-parent"
                  encryptedClassName="decrypted-encrypted"
                  animateOn={'view'}
                  onRevealComplete={() => {
                    // After quote finishes decrypting, start cracking phase,
                    // then smoothly transition into the homepage.
                    setShowCracking(true);
                    setTimeout(() => {
                      try {
                        onComplete();
                      } catch (e) {}
                    }, 3500); // allow crack animation to play (~3.5s)
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Cracking Effect Overlay - smooth animated crack (no video) */}
      {showCracking && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-int-red">
          <svg
            className="w-full h-full"
            viewBox="0 0 800 600"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Main central crack */}
            <path
              d="M 400 0 Q 360 120 400 240 Q 440 360 400 480 Q 360 540 380 600"
              stroke="#ffffff"
              strokeWidth="4"
              fill="none"
              style={{
                animation: 'lightning-crack 3s ease-out forwards',
                strokeLinecap: 'round'
              }}
            />

            {/* Side cracks left */}
            <path
              d="M 260 80 Q 290 150 260 220 Q 230 290 260 360 Q 230 430 250 500"
              stroke="#ffffff"
              strokeWidth="2"
              fill="none"
              style={{
                animation: 'lightning-crack-secondary 3s ease-out forwards',
                strokeLinecap: 'round'
              }}
            />

            {/* Side cracks right */}
            <path
              d="M 540 60 Q 510 150 540 240 Q 570 330 540 420 Q 520 490 540 560"
              stroke="#ffffff"
              strokeWidth="2"
              fill="none"
              style={{
                animation: 'lightning-crack-secondary 3s ease-out forwards',
                strokeLinecap: 'round'
              }}
            />

            {/* Small branches */}
            <path
              d="M 400 200 L 370 230 M 400 320 L 430 300 M 260 260 L 230 280 M 540 300 L 570 280"
              stroke="#ffffff"
              strokeWidth="1.5"
              fill="none"
              style={{
                animation: 'lightning-crack-branch 3s ease-out forwards',
                strokeLinecap: 'round'
              }}
            />
          </svg>

          {/* Extra red glow overlay to keep Upside Down feel */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-int-black/80 via-transparent to-int-red/90" />
        </div>
      )}
    </div>
  );
};

export default LoadingScreen;
