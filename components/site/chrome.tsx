'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useScrollTop } from '@/lib/hooks';
import { Magnet } from '@/components/reactbits';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#6d28d9] via-[#a78bfa] to-[#f4846c]"
      style={{ scaleX }}
    />
  );
}

export function CursorRing() {
  const ref = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (ref.current) {
        ref.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
      const target = e.target as HTMLElement | null;
      setHovering(
        !!target?.closest('a, button, input, textarea, [role="button"]')
      );
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <div
      ref={ref}
      className={`cursor-ring ${hovering ? 'cursor-hover' : ''}`}
      aria-hidden
    />
  );
}

export function ScrollTopButton() {
  const visible = useScrollTop();
  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
        visible ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <Magnet strength={0.3}>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-violet-400/30 bg-signature text-white shadow-lg shadow-violet-900/50 transition-transform hover:scale-110"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      </Magnet>
    </div>
  );
}
