'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

export function Reveal({
  children,
  className,
  delay = 0,
  variant = 'up',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: 'up' | 'left' | 'right' | 'flip' | 'zoom';
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add('reveal-visible');
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const base =
    'opacity-0 transition-all duration-700 ease-out will-change-transform';
  const variants: Record<string, string> = {
    up: 'translate-y-10',
    left: '-translate-x-16',
    right: 'translate-x-16',
    flip: '[transform:perspective(1200px)_rotateY(60deg)]',
    zoom: 'scale-90',
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(base, variants[variant], className)}
    >
      {children}
    </div>
  );
}
