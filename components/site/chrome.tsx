'use client';

import { ArrowUp } from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useScrollTop } from '@/lib/hooks';
import { Magnet } from '@/components/reactbits';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#4285F4] via-[#34A853] to-[#FBBC05]"
      style={{ scaleX }}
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
