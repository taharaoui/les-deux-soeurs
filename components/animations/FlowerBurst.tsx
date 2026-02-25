'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useInView } from '@/hooks/use-in-view';

interface FlowerBurstProps {
  color?: string;
  size?: number;
  className?: string;
}

export default function FlowerBurst({
  color = '#FF69B4',
  size = 100,
  className = '',
}: FlowerBurstProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const { ref: inViewRef, isInView } = useInView({ threshold: 0.5 });

  useEffect(() => {
    if (!isInView || !svgRef.current) return;

    const petals = svgRef.current.querySelectorAll('.petal');

    gsap.fromTo(
      petals,
      {
        scale: 0,
        rotation: -180,
        opacity: 0,
      },
      {
        scale: 1,
        rotation: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.1,
        ease: 'back.out(1.7)',
      }
    );
  }, [isInView]);

  return (
    <div
      ref={(node) => {
        if (node) {
          (inViewRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }
      }}
      className={className}
    >
      <svg
        ref={svgRef}
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Center circle */}
        <circle cx="50" cy="50" r="8" fill="#F4C430" />

        {/* Petals */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, index) => (
          <ellipse
            key={index}
            className="petal"
            cx="50"
            cy="50"
            rx="15"
            ry="25"
            fill={color}
            opacity="0.8"
            transform={`rotate(${angle} 50 50) translate(0 -20)`}
            style={{ transformOrigin: '50px 50px' }}
          />
        ))}

        {/* Inner petals */}
        {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle, index) => (
          <ellipse
            key={`inner-${index}`}
            className="petal"
            cx="50"
            cy="50"
            rx="10"
            ry="18"
            fill="#FFB6C1"
            opacity="0.6"
            transform={`rotate(${angle} 50 50) translate(0 -12)`}
            style={{ transformOrigin: '50px 50px' }}
          />
        ))}
      </svg>
    </div>
  );
}
