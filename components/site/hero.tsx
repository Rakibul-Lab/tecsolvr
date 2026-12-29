'use client';

import {
  Code2,
  MonitorSmartphone,
  Target,
  Boxes,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Users,
} from 'lucide-react';
import { PosVisual } from './visuals';
import {
  BlurText,
  GradientText,
  ShinyText,
  CountUp,
  SpotlightCard,
  Magnet,
  StarBorder,
  AnimatedContent,
} from '@/components/reactbits';

const LOREM =
  'We design, build and grow digital products for modern businesses — from high-performance websites to data-driven marketing and our own in-house POS platform.';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-24">

      <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <AnimatedContent distance={20} duration={0.55}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-violet-300/80 bg-violet-100/70 px-4 py-2 backdrop-blur-md dark:border-violet-600/45 dark:bg-violet-950/50">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f4846c] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f4846c]" />
              </span>
              <ShinyText
                text="Google Ads · Software · POS · ERP"
                speed={3.5}
                className="text-xs font-semibold uppercase tracking-[0.18em]"
              />
            </span>
          </AnimatedContent>

          <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl xl:text-[66px]">
            <BlurText text="Digital Growth," as="span" stepDelay={0.07} />
            <br />
            <GradientText className="font-bold">Engineered</GradientText>{' '}
            <BlurText text="For You" as="span" delay={0.22} stepDelay={0.07} />
          </h1>

          <AnimatedContent distance={22} delay={0.28}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 dark:text-white/75 sm:text-[17px]">
              {LOREM}
            </p>
          </AnimatedContent>

          <AnimatedContent distance={22} delay={0.38}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Magnet strength={0.22}>
                <StarBorder className="rounded-full" innerClassName="rounded-full bg-transparent">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full bg-signature px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition-transform hover:scale-[1.03]"
                  >
                    <Sparkles className="h-4 w-4" />
                    Start a Project
                  </a>
                </StarBorder>
              </Magnet>

              <Magnet strength={0.18}>
                <a
                  href="#solutions"
                  className="inline-flex items-center gap-2 rounded-full border border-violet-300 bg-white/80 px-8 py-4 text-sm font-semibold text-slate-900 backdrop-blur-md transition-all hover:border-violet-500 hover:bg-violet-50 dark:border-violet-700/70 dark:bg-violet-950/30 dark:text-white dark:hover:border-violet-400 dark:hover:bg-violet-900/40 dark:hover:shadow-lg dark:hover:shadow-violet-900/30"
                >
                  Explore POS
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Magnet>
            </div>
          </AnimatedContent>
        </div>

        <AnimatedContent distance={30} delay={0.2} scale={0.95}>
          <PosVisual />
        </AnimatedContent>
      </div>
    </section>
  );
}

const services = [
  { icon: Target, title: 'Google Ads', tone: 'from-[#4c1d95] to-[#8b5cf6]', text: 'Certified campaign management that puts you at the top of Google and turns searches into sales.' },
  { icon: Code2, title: 'Software Development', tone: 'from-[#6d28d9] to-[#f4846c]', text: 'Custom web apps, portals and integrations engineered around how your business works.' },
  { icon: MonitorSmartphone, title: 'POS Software', tone: 'from-[#2a1a3e] to-[#f4846c]', text: 'Our own in-house point-of-sale platform — built, hosted and supported by our team.' },
  { icon: Boxes, title: 'ERP Solutions', tone: 'from-[#6d28d9] to-[#7c3aed]', text: 'Inventory, accounting, HR and supply chain unified in one system that runs your whole operation.' },
];

export { services };

const stats = [
  { icon: CheckCircle2, target: 120, suffix: '+', label: 'Projects Delivered' },
  { icon: TrendingUp, target: 98, suffix: '%', label: 'Client Retention' },
  { icon: Users, target: 450, suffix: '+', label: 'POS & ERP Users Daily' },
];

export function StatsBar() {
  return (
    <section className="relative z-10 pb-16">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-6 px-5 sm:grid-cols-3 sm:px-8">
        {stats.map(({ icon: Icon, target, suffix, label }, i) => (
          <AnimatedContent key={label} delay={i * 0.1} distance={24}>
            <SpotlightCard className="p-7">
              <div className="flex items-center gap-4">
                <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border border-violet-300/60 bg-signature-soft p-3 dark:border-violet-600/30">
                  <Icon className="h-6 w-6 text-violet-600 dark:text-violet-300" />
                </span>
                <div>
                  <p className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                    <CountUp to={target} suffix={suffix} />
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-600 dark:text-white/65">
                    {label}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
}
