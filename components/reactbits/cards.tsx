'use client';

import { useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { cn } from '@/lib/utils';

/* -------------------------------------------------------------------------- */
/*                               SpotlightCard                                */
/* -------------------------------------------------------------------------- */

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

/**
 * React Bits-style SpotlightCard: cursor-tracked radial glow over glass surfaces.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = 'rgba(66, 133, 244, 0.16)',
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const [hovered, setHovered] = useState(false);

  const background = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        'relative overflow-hidden rounded-2xl border border-slate-200/90 bg-card/95 text-card-foreground shadow-lg shadow-slate-900/[0.04] backdrop-blur-md transition-colors duration-300 hover:border-[#4285F4]/60 dark:border-white/10 dark:shadow-none dark:hover:border-[#4285F4]/50',
        className
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{ background, opacity: hovered ? 1 : 0 }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 TiltedCard                                 */
/* -------------------------------------------------------------------------- */

interface TiltedCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scaleOnHover?: number;
}

/**
 * React Bits-style TiltedCard: smooth spring-based 3D perspective tilt on hover.
 */
export function TiltedCard({
  children,
  className,
  maxTilt = 8,
  scaleOnHover = 1.02,
}: TiltedCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springCfg = { stiffness: 260, damping: 24, mass: 0.6 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]), springCfg);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]), springCfg);
  const scale = useSpring(1, springCfg);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    scale.set(scaleOnHover);
  };
  const handleLeave = () => {
    x.set(0);
    y.set(0);
    scale.set(1);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        scale,
        transformPerspective: 950,
        transformStyle: 'preserve-3d',
      }}
      className={cn('will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 StarBorder                                 */
/* -------------------------------------------------------------------------- */

interface StarBorderProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  color?: string;
  speed?: string;
}

/**
 * React Bits-style StarBorder: animated orbital light beam tracing the card/button perimeter.
 */
export function StarBorder({
  children,
  className,
  innerClassName,
  color = '#4285F4',
  speed = '5s',
}: StarBorderProps) {
  return (
    <div className={cn('relative overflow-hidden rounded-2xl p-[1.5px]', className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-[100%] animate-spin-slow"
        style={{
          animationDuration: speed,
          background: `conic-gradient(from 0deg, transparent 0deg, ${color} 45deg, #34A853 95deg, transparent 150deg, transparent 360deg)`,
        }}
      />
      <div
        className={cn(
          'relative z-10 h-full w-full rounded-[calc(1rem-1.5px)] bg-card text-card-foreground',
          innerClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Magnet                                   */
/* -------------------------------------------------------------------------- */

interface MagnetProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * React Bits-style Magnet: subtle magnetic pull toward the cursor on hover.
 */
export function Magnet({ children, className, strength = 0.25 }: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 20 });
  const y = useSpring(rawY, { stiffness: 280, damping: 20 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    rawX.set((e.clientX - cx) * strength);
    rawY.set((e.clientY - cy) * strength);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x, y }}
      className={cn('inline-block will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              AnimatedContent                               */
/* -------------------------------------------------------------------------- */

interface AnimatedContentProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'vertical' | 'horizontal';
  distance?: number;
  reverse?: boolean;
  delay?: number;
  duration?: number;
  scale?: number;
}

/**
 * React Bits-style AnimatedContent: spring-eased scroll reveal container.
 */
export function AnimatedContent({
  children,
  className,
  direction = 'vertical',
  distance = 28,
  reverse = false,
  delay = 0,
  duration = 0.4,
  scale = 1,
}: AnimatedContentProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.04 });
  const offset = reverse ? -distance : distance;

  const initial = {
    opacity: 0,
    x: direction === 'horizontal' ? offset : 0,
    y: direction === 'vertical' ? offset : 0,
    scale,
  };

  const target = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
  };

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? target : initial}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn('will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
}
