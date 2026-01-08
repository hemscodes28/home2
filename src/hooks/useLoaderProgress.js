import { useState, useEffect } from 'react';

/**
 * Custom hook to manage loading progress
 * Simulates a loading progress from 0 to 100%
 */
export const useLoaderProgress = () => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Simulate loading progress - faster loading
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsComplete(true);
          return 100;
        }
        // Faster loading: quick progression
        const increment = prev < 30 ? 2 : prev < 80 ? 3 : 1.5;
        return Math.min(prev + increment, 100);
      });
    }, 30); // Update every 30ms for faster loading

    return () => clearInterval(interval);
  }, []);

  return { progress, isComplete };
};

