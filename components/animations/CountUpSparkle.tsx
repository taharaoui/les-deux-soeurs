'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/use-in-view';

interface CountUpSparkleProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export default function CountUpSparkle({
  end,
  duration = 2,
  suffix = '',
  prefix = '',
  className = '',
}: CountUpSparkleProps) {
  const [count, setCount] = useState(0);
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.5 });
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);

      setCount(Math.floor(progress * end));

      // Generate sparkles during counting
      if (Math.random() > 0.7) {
        const newSparkle = {
          id: Date.now() + Math.random(),
          x: Math.random() * 100,
          y: Math.random() * 100,
        };
        setSparkles((prev) => [...prev.slice(-5), newSparkle]);
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return (
    <div ref={ref} className={`relative inline-block ${className}`}>
      <motion.span
        className="text-5xl md:text-6xl font-bold gradient-text"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
        transition={{ duration: 0.5, ease: 'backOut' }}
      >
        {prefix}{count}{suffix}
      </motion.span>

      {/* Sparkles */}
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          className="absolute w-1.5 h-1.5 bg-gold rounded-full"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: [0, 1, 0], opacity: [1, 1, 0], y: -20 }}
          transition={{ duration: 0.8 }}
        />
      ))}
    </div>
  );
}
