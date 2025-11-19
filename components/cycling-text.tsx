"use client";

import { useState, useEffect } from "react";

interface CyclingTextProps {
  words: string[];
  interval?: number;
}

export function CyclingText({ words, interval = 2500 }: CyclingTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % words.length);
        setIsAnimating(false);
      }, 300);
    }, interval);

    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span
      className={`inline-block transition-all duration-300 ${
        isAnimating ? "opacity-0 -translate-y-2" : "opacity-100 translate-y-0"
      }`}
    >
      {words[currentIndex]}
    </span>
  );
}
