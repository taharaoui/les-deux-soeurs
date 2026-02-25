'use client';

import { motion } from 'framer-motion';
import { useMousePosition } from '@/hooks/use-in-view';

interface FloatingBalloonProps {
  color?: string;
  size?: number;
  className?: string;
}

export default function FloatingBalloon({
  color = '#FF69B4',
  size = 80,
  className = '',
}: FloatingBalloonProps) {
  const { x, y } = useMousePosition();

  const balloonVariants = {
    float: {
      y: [0, -20, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  const stringVariants = {
    wave: {
      d: [
        'M 0 0 Q 5 20 0 40',
        'M 0 0 Q -5 20 0 40',
        'M 0 0 Q 5 20 0 40',
      ],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <motion.div
      className={`absolute ${className}`}
      style={{
        x: x * 0.02,
        y: y * 0.02,
      }}
      variants={balloonVariants}
      animate="float"
    >
      <svg
        width={size}
        height={size * 1.5}
        viewBox="0 0 100 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Balloon */}
        <ellipse
          cx="50"
          cy="50"
          rx="35"
          ry="42"
          fill={color}
          filter="url(#glow)"
        />
        
        {/* Highlight */}
        <ellipse
          cx="40"
          cy="35"
          rx="12"
          ry="18"
          fill="white"
          opacity="0.4"
        />

        {/* String */}
        <motion.path
          variants={stringVariants}
          animate="wave"
          stroke={color}
          strokeWidth="1.5"
          fill="none"
          d="M 50 92 Q 55 112 50 132"
          opacity="0.6"
        />

        {/* Glow effect */}
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>
    </motion.div>
  );
}
