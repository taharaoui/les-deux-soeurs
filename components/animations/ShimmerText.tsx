'use client';

import { cn } from '@/lib/utils';

type HTMLTag = 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'div';

interface ShimmerTextProps {
  text: string;
  className?: string;
  as?: HTMLTag;
  shimmerColor?: string;
}

export default function ShimmerText({
  text,
  className = '',
  as: Component = 'span',
  shimmerColor = 'rgba(244, 196, 48, 0.5)',
}: ShimmerTextProps) {
  return (
    <Component
      className={cn(
        'inline-block bg-gradient-to-r from-transparent via-accent to-transparent bg-[length:200%_100%] bg-clip-text text-transparent animate-shimmer',
        className
      )}
      style={{
        backgroundImage: `linear-gradient(90deg, transparent, ${shimmerColor}, transparent)`,
      }}
    >
      {text}
    </Component>
  );
}
