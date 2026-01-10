import { useState, useEffect } from 'react';

/**
 * Custom hook to manage loading progress
 * Simulates a loading progress from 0 to 100%
 */
export const useLoaderProgress = () => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Simulate loading progress over ~10 seconds
    const totalDuration = 10000; // 10 seconds
    const steps = 100;
    const intervalTime = totalDuration / steps; // 100ms per step

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsComplete(true);
          return 100;
        }
        return Math.min(prev + 1, 100);
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, []);

  return { progress, isComplete };
};

