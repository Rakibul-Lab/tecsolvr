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
    <section id="home" className="relative overflow-hidden pt-24 pb-14 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-24">
      <div aria-hidden className="bg-tech-grid pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <AnimatedContent distance={20} duration={0.55}>
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 shadow-sm shadow-slate-900/[0.04] backdrop-blur-md dark:border-[#4285F4]/35 dark:bg-[#0f1636]/90 dark:shadow-none">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34A853] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34A853]" />
              </span>
              <ShinyText
                text="Google & Meta Ads · Software · Custom Website & SEO · POS · ERP"
                speed={3.5}
                className="text-center text-[10px] font-semibold uppercase tracking-[0.08em] sm:whitespace-nowrap sm:text-[11px] sm:tracking-[0.12em]"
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
            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[17px]">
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
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-card/85 px-8 py-4 text-sm font-semibold text-foreground backdrop-blur-md transition-all hover:border-[#4285F4] hover:text-[#4285F4] dark:border-white/15 dark:hover:border-[#4285F4]"
                >
                  Explore POS
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Magnet>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4285F4]" />
                Certified Google Ads Partner
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34A853]" />
                99.9% POS Cloud Uptime
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FBBC05]" />
                24h Custom Quote
              </span>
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
  { icon: Target, title: 'Google Ads', tone: 'from-[#1a73e8] to-[#4285F4]', text: 'Certified campaign management that puts you at the top of Google and turns searches into sales.' },
  { icon: Code2, title: 'Software Development', tone: 'from-[#4285F4] to-[#34A853]', text: 'Custom web apps, portals and integrations engineered around how your business works.' },
  { icon: MonitorSmartphone, title: 'POS Software', tone: 'from-[#4285F4] to-[#FBBC05]', text: 'Our own in-house point-of-sale platform — built, hosted and supported by our team.' },
  { icon: Boxes, title: 'ERP Solutions', tone: 'from-[#EA4335] to-[#FBBC05]', text: 'Inventory, accounting, HR and supply chain unified in one system that runs your whole operation.' },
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
                <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border border-[#4285F4]/30 bg-[#4285F4]/10 p-3 dark:border-[#4285F4]/40">
                  <Icon className="h-6 w-6 text-[#4285F4]" />
                </span>
                <div>
                  <p className="text-3xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] sm:text-4xl">
                    <CountUp to={target} suffix={suffix} />
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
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
