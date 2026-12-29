'use client';

import {
  User,
  Search,
  Mail,
  MousePointerClick,
  TrendingUp,
  Target,
  ArrowRight,
  MousePointer2,
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  AnimatedContent,
  BlurText,
  GradientText,
  Magnet,
  ShinyText,
  SpotlightCard,
  TiltedCard,
} from '@/components/reactbits';

const LOREM =
  'From first click to loyal customer, our campaigns are measured at every step. We plan, launch and optimise — you watch the revenue line climb.';

const steps = [
  { icon: Search, title: 'They search', text: 'Google Ads puts you at the top of results.' },
  { icon: MousePointerClick, title: 'They click', text: 'Landing pages we build convert visitors.' },
  { icon: Mail, title: 'They return', text: 'Email & social bring customers back.' },
  { icon: TrendingUp, title: 'You grow', text: 'Dashboards prove every dollar spent.' },
];

export function MarketingSection() {
  return (
    <section id="marketing" className="relative overflow-hidden py-24 lg:py-28">
      <div className="glow-purple absolute -left-40 top-1/3 h-[420px] w-[420px] opacity-35" />
      <div className="mx-auto grid max-w-[1320px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <AnimatedContent distance={18}>
            <ShinyText
              text="GOOGLE ADS & DIGITAL MARKETING"
              speed={4}
              className="text-xs font-bold uppercase tracking-[0.25em]"
            />
          </AnimatedContent>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[46px]">
            <BlurText text="Google Ads That Turn" as="span" />
            <br />
            <BlurText text="Searches Into" as="span" delay={0.14} />{' '}
            <GradientText>Sales</GradientText>
          </h2>
          <AnimatedContent delay={0.18} distance={20}>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 dark:text-white/75">
              As certified Google Ads partners we plan, launch and optimise search, shopping
              and display campaigns — then prove every dollar with live dashboards. SEO,
              email and social keep the funnel full after the click.
            </p>
          </AnimatedContent>

          <div className="relative mt-10 space-y-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <AnimatedContent
                key={title}
                delay={0.08 * i}
                direction="horizontal"
                distance={24}
                reverse
              >
                <SpotlightCard
                  className={`p-5 ${i % 2 === 0 ? 'lg:mr-10' : 'lg:ml-10'}`}
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-signature shadow-md shadow-violet-950/20 dark:shadow-violet-950/50">
                      <Icon className="h-5 w-5 text-white" />
                    </span>
                    <div>
                      <p className="text-base font-semibold text-slate-900 dark:text-white">{title}</p>
                      <p className="text-sm text-slate-600 dark:text-white/70">{text}</p>
                    </div>
                    {i < steps.length - 1 && (
                      <ArrowRight className="ml-auto hidden h-4 w-4 text-violet-500/70 dark:text-violet-400/70 sm:block" />
                    )}
                  </div>
                </SpotlightCard>
              </AnimatedContent>
            ))}
          </div>
        </div>

        <AnimatedContent delay={0.16} distance={28} scale={0.96}>
          <TiltedCard maxTilt={7} scaleOnHover={1.015}>
            <div className="relative flex h-[520px] items-center justify-center">
              <div className="glow-purple animate-glow absolute h-[90%] w-[90%]" />

              {/* Campaign dashboard */}
              <div className="animate-float absolute left-0 top-14 w-[290px] -rotate-6 rounded-2xl border border-violet-700/50 bg-gradient-to-br from-[#221533] via-[#1a1028] to-[#120a1e] p-6 shadow-2xl shadow-violet-950/60">
                <div className="flex items-center justify-between">
                  <p className="text-[12px] font-semibold text-white">Ad Performance</p>
                  <Target className="h-4 w-4 text-[#f4846c]" />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {[
                    ['Reach', '182k'],
                    ['Clicks', '9.4k'],
                    ['CTR', '5.2%'],
                    ['ROAS', '4.8x'],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-xl border border-white/5 bg-white/5 px-3 py-2.5">
                      <p className="text-[9px] uppercase tracking-wide text-white/50">{k}</p>
                      <p className="text-[15px] font-bold text-white">{v}</p>
                    </div>
                  ))}
                </div>
                <svg viewBox="0 0 240 70" className="mt-4 w-full" aria-hidden>
                  <defs>
                    <linearGradient id="mktGraph" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="#8b5cf6" />
                      <stop offset="1" stopColor="#f4846c" />
                    </linearGradient>
                  </defs>
                  <motion.polyline
                    points="0,58 35,50 70,44 105,30 140,34 175,18 210,22 240,8"
                    fill="none"
                    stroke="url(#mktGraph)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
                <div className="mt-4 rounded-xl bg-gradient-to-r from-violet-700 to-[#f4846c] px-4 py-2.5">
                  <p className="text-[10px] font-semibold text-white">Top Channel · Google Ads</p>
                  <p className="text-[9px] text-white/80">62% of conversions this week</p>
                </div>
              </div>

              {/* Social / email card */}
              <div
                className="animate-float relative ml-auto w-[230px] rotate-3 rounded-[28px] border border-violet-700/60 bg-[#120a1e]/95 p-5 shadow-2xl shadow-violet-950/60 backdrop-blur-md"
                style={{ animationDelay: '1.2s' }}
              >
                <div className="mx-auto mb-4 h-1.5 w-14 rounded-full bg-white/20" />
                <p className="text-sm font-semibold text-white">New Lead Captured</p>
                <div className="mt-4 flex flex-col items-center rounded-2xl border border-white/5 bg-white/5 py-5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-[#f4846c]">
                    <User className="h-6 w-6 text-white" />
                  </span>
                  <p className="mt-2 text-[12px] font-semibold text-white">Sarah Mills</p>
                  <p className="text-[10px] text-white/50">via Instagram Ad</p>
                  <p className="mt-2 text-lg font-bold text-[#f4846c]">$249 cart</p>
                </div>
                <div className="mt-4 space-y-2.5 text-[11px]">
                  {[
                    ['Source', 'IG Story · Fashion'],
                    ['Campaign', 'Spring Launch'],
                    ['Status', 'Auto-follow-up sent'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-2">
                      <span className="text-white/50">{k}</span>
                      <span className="text-right font-semibold text-white/90">{v}</span>
                    </div>
                  ))}
                </div>
                <button className="mt-5 w-full rounded-full bg-signature py-2.5 text-[12px] font-semibold text-white shadow-md shadow-violet-950/50">
                  View in CRM
                </button>
                <p className="mt-3 flex items-center justify-center gap-1 text-[11px] font-medium text-violet-300">
                  <MousePointer2 className="h-3 w-3" /> 34 leads this week
                </p>
              </div>
            </div>
          </TiltedCard>
        </AnimatedContent>
      </div>
    </section>
  );
}

export function ProcessBanner() {
  return (
    <section className="border-y border-violet-200/80 bg-violet-100/45 py-20 dark:border-violet-900/40 dark:bg-violet-950/10 lg:py-24">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <AnimatedContent distance={18}>
            <ShinyText
              text="HOW WE WORK"
              speed={4}
              className="text-xs font-bold uppercase tracking-[0.25em]"
            />
          </AnimatedContent>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[44px]">
            <BlurText text="One Team For Your Website," as="span" />
            <br />
            <BlurText text="Marketing &" as="span" delay={0.14} />{' '}
            <GradientText>In-Store Sales</GradientText>
          </h2>
          <AnimatedContent delay={0.2} distance={18}>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 dark:text-white/75">{LOREM}</p>
            <div className="mt-8">
              <Magnet strength={0.2}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-signature px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-violet-900/30 transition-transform hover:scale-105"
                >
                  Talk to Us
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Magnet>
            </div>
          </AnimatedContent>
        </div>

        <div className="grid grid-cols-2 gap-5">
          {[
            { n: '01', t: 'Discover', d: 'We audit your site, market and checkout flow.' },
            { n: '02', t: 'Build', d: 'Website, campaigns and POS configured in weeks.' },
            { n: '03', t: 'Launch', d: 'Go live with training for you and your staff.' },
            { n: '04', t: 'Grow', d: 'Monthly optimisation backed by live data.' },
          ].map((s, i) => (
            <AnimatedContent
              key={s.n}
              delay={i * 0.1}
              distance={24}
              className={i % 2 === 1 ? 'lg:mt-8' : ''}
            >
              <SpotlightCard className="h-full p-6">
                <p className="text-signature text-3xl font-bold">{s.n}</p>
                <p className="mt-2.5 text-base font-semibold text-slate-900 dark:text-white">{s.t}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-white/65">{s.d}</p>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
