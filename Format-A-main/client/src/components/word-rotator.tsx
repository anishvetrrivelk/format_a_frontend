import { useState, useEffect } from 'react';

interface WordRotatorProps {
  words: string[];
  interval?: number;
  className?: string;
}

export default function WordRotator({ words, interval = 3000, className = '' }: WordRotatorProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % words.length);
        setIsAnimating(false);
      }, 400);
    }, interval);

    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span className={`inline-block relative ${className}`} style={{ minWidth: '280px', minHeight: '1.2em' }}>
      <span
        className={`inline-block transition-all duration-400 ease-in-out ${
          isAnimating ? 'opacity-0 translate-y-[-10px]' : 'opacity-100 translate-y-0'
        }`}
      >
        {words[currentIndex]}
      </span>
    </span>
  );
}
