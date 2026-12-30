'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

/* -------------------------------------------------------------------------- */
/*                                  BlurText                                  */
/* -------------------------------------------------------------------------- */

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  stepDelay?: number;
  animateBy?: 'words' | 'chars';
  direction?: 'top' | 'bottom';
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
}

/**
 * React Bits-style BlurText: reveals words or characters from a soft blur
 * with staggered spring motion when entering the viewport.
 */
export function BlurText({
  text,
  className,
  delay = 0,
  stepDelay = 0.04,
  animateBy = 'words',
  direction = 'bottom',
  as = 'p',
}: BlurTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const elements = animateBy === 'words' ? text.split(' ') : text.split('');
  const yOffset = direction === 'top' ? -14 : 14;
  const MotionTag = motion[as];

  return (
    <MotionTag
      ref={ref as React.Ref<never>}
      className={cn('inline-flex flex-wrap', className)}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      {elements.map((segment, i) => (
        <motion.span
          key={`${segment}-${i}`}
          className="inline-block will-change-transform"
          variants={{
            hidden: { opacity: 0, filter: 'blur(5px)', y: yOffset },
            visible: {
              opacity: 1,
              filter: 'blur(0px)',
              y: 0,
              transition: {
                duration: 0.4,
                delay: delay + i * stepDelay,
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
        >
          {segment === ' ' ? '\u00A0' : segment}
          {animateBy === 'words' && i < elements.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </MotionTag>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 SplitText                                  */
/* -------------------------------------------------------------------------- */

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

/**
 * React Bits-style SplitText: crisp staggered character rise inside an overflow-clipped line.
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.025,
}: SplitTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <span ref={ref} className={cn('inline-flex flex-wrap', className)}>
      {text.split(' ').map((word, wi, words) => (
        <span key={`${word}-${wi}`} className="inline-flex overflow-hidden py-[0.12em] -my-[0.12em]">
          {word.split('').map((char, ci) => {
            const index = words.slice(0, wi).join('').length + wi + ci;
            return (
              <motion.span
                key={`${char}-${ci}`}
                className="inline-block will-change-transform"
                initial={{ y: '110%', opacity: 0 }}
                animate={inView ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
                transition={{
                  duration: 0.5,
                  delay: delay + index * stagger,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {char}
              </motion.span>
            );
          })}
          {wi < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 ShinyText                                  */
/* -------------------------------------------------------------------------- */

interface ShinyTextProps {
  text: string;
  className?: string;
  speed?: number;
}

/**
 * React Bits-style ShinyText: continuous metallic light sweep across text.
 */
export function ShinyText({ text, className, speed = 4 }: ShinyTextProps) {
  return (
    <span
      className={cn(
        'inline-block bg-clip-text text-transparent animate-shiny-text pb-[0.12em] -mb-[0.12em]',
        className
      )}
      style={{
        backgroundImage: 'var(--shiny-gradient)',
        backgroundSize: '220% 100%',
        animationDuration: `${speed}s`,
      }}
    >
      {text}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*                                GradientText                                */
/* -------------------------------------------------------------------------- */

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  animationSpeed?: number;
}

/**
 * React Bits-style GradientText: smoothly flowing multi-stop gradient text.
 */
export function GradientText({
  children,
  className,
  colors = ['#4285F4', '#60a5fa', '#34A853', '#4285F4'],
  animationSpeed = 6,
}: GradientTextProps) {
  return (
    <span
      className={cn(
        'inline-block bg-clip-text text-transparent animate-gradient-flow leading-[1.25] pb-[0.22em] -mb-[0.22em]',
        className
      )}
      style={{
        backgroundImage: `linear-gradient(90deg, ${colors.join(', ')})`,
        backgroundSize: '300% 100%',
        animationDuration: `${animationSpeed}s`,
      }}
    >
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  CountUp                                   */
/* -------------------------------------------------------------------------- */

interface CountUpProps {
  to: number;
  from?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

/**
 * React Bits-style CountUp: spring-driven numeric counter triggered on viewport entry.
 */
export function CountUp({
  to,
  from = 0,
  decimals = 0,
  suffix = '',
  prefix = '',
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const motionVal = useMotionValue(from);
  const spring = useSpring(motionVal, { stiffness: 70, damping: 20, mass: 1 });
  const [display, setDisplay] = useState<string>(from.toFixed(decimals));

  useEffect(() => {
    if (inView) {
      motionVal.set(to);
    }
  }, [inView, motionVal, to]);

  useEffect(() => {
    return spring.on('change', (latest) => {
      setDisplay(decimals > 0 ? latest.toFixed(decimals) : Math.round(latest).toString());
    });
  }, [spring, decimals]);

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
