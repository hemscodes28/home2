import { useEffect } from 'react';
import '../styles/animations.css';

/**
 * DevelopersModal Component
 * Modal showing developer credits
 */
const DevelopersModal = ({ onClose }) => {
  useEffect(() => {
    // Close on Escape key
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const developers = [
    { name: 'Developer 1', role: 'Frontend Developer' },
    { name: 'Developer 2', role: 'UI/UX Designer' },
    { name: 'Developer 3', role: 'Backend Developer' }
  ];

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
      style={{
        backgroundColor: 'rgba(5, 5, 5, 0.9)',
        backdropFilter: 'blur(10px)',
        animation: 'fade-in 0.3s ease-in'
      }}
    >
      <div 
        className="bg-int-charcoal border-2 border-int-red/50 rounded-lg p-8 max-w-2xl w-full relative"
        onClick={(e) => e.stopPropagation()}
        style={{
          boxShadow: '0 0 40px rgba(255, 46, 46, 0.3)',
          animation: 'slide-up 0.3s ease-out'
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-int-glow hover:text-white transition-colors duration-300"
          aria-label="Close modal"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal Content */}
        <h2 className="text-3xl font-heading font-bold text-int-glow mb-6">
          Developers
        </h2>
        
        <div className="space-y-4">
          {developers.map((dev, index) => (
            <div
              key={index}
              className="premium-card p-4 border border-int-red/20 rounded-lg"
            >
              <h3 className="text-xl font-heading font-semibold text-white mb-1 premium-glow-text">
                {dev.name}
              </h3>
              <p className="text-int-teal font-body">
                {dev.role}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-int-red/20">
          <p className="text-center text-int-teal font-body text-sm">
            Built with ❤️ for INTELLINA 2K26
          </p>
        </div>
      </div>
    </div>
  );
};

export default DevelopersModal;

