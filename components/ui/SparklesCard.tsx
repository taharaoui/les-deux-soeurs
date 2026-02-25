'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SparklesCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function SparklesCard({ children, className }: SparklesCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    // Generate sparkles
    const newSparkles = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }));
    setSparkles(newSparkles);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setSparkles([]);
  };

  return (
    <motion.div
      className={cn(
        'relative overflow-hidden rounded-3xl bg-surface p-8 border border-accent-3/30 transition-all duration-300',
        className
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileHover={{
        y: -8,
        scale: 1.02,
        boxShadow: '0 20px 40px rgba(255, 105, 180, 0.3)',
      }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {/* Gradient border effect */}
      <motion.div
        className="absolute inset-0 rounded-3xl opacity-0"
        style={{
          background: 'linear-gradient(135deg, #FF69B4, #FF1493, #FFB6C1)',
          padding: '2px',
        }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Sparkles */}
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          className="absolute w-1 h-1 bg-gold rounded-full"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1,
            ease: 'easeOut',
            times: [0, 0.5, 1],
          }}
        />
      ))}

      {/* Spotlight effect */}
      <motion.div
        className="absolute inset-0 opacity-0 bg-gradient-to-br from-accent-3/20 via-transparent to-transparent"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
