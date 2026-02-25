'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useInView } from '@/hooks/use-in-view';

type HTMLTag = 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: HTMLTag;
}

export default function SplitText({
  text,
  className = '',
  delay = 0,
  stagger = 0.03,
  as: Component = 'h1',
}: SplitTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { ref: inViewRef, isInView } = useInView({ threshold: 0.1 });

  useEffect(() => {
    if (!isInView || !containerRef.current) return;

    const chars = containerRef.current.querySelectorAll('.char');

    gsap.fromTo(
      chars,
      {
        y: 100,
        opacity: 0,
        rotateX: -90,
      },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.8,
        stagger: stagger,
        delay: delay,
        ease: 'power3.out',
      }
    );
  }, [isInView, delay, stagger]);

  const chars = text.split('').map((char, i) => (
    <span
      key={i}
      className="char inline-block"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {char === ' ' ? '\u00A0' : char}
    </span>
  ));

  return (
    <Component
      ref={(node) => {
        if (node) {
          containerRef.current = node;
          (inViewRef as React.MutableRefObject<HTMLElement | null>).current = node;
        }
      }}
      className={className}
    >
      {chars}
    </Component>
  );
}
