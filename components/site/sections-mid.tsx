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
  Check,
  Code2,
  Zap,
  ShieldCheck,
  Globe,
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  AnimatedContent,
  BlurText,
  GradientText,
  Magnet,
  ShinyText,
  SpotlightCard,
  StarBorder,
  TiltedCard,
} from '@/components/reactbits';

const googleAdsPlans = [
  {
    name: 'Starter Search',
    price: '$200',
    unit: 'per month + ad spend',
    desc: 'Ideal for local businesses launching their first Google Search campaigns.',
    features: [
      'Up to 2 Search campaigns',
      'Keyword research & negative lists',
      'Conversion & call tracking setup',
      'Monthly performance report',
    ],
  },
  {
    name: 'Growth Performance',
    price: '$350',
    unit: 'per month + ad spend',
    desc: 'Full-funnel Google Search, Shopping & Remarketing built to scale ROAS.',
    featured: true,
    features: [
      'Search, Shopping & Display ads',
      'Custom high-converting landing page',
      'A/B ad copy & bid optimisation',
      'Live ROI dashboard + bi-weekly calls',
    ],
  },
  {
    name: 'Scale & Multi-Channel',
    price: '$500',
    unit: 'per month + ad spend',
    desc: 'Dedicated growth team across Google Ads, YouTube, Meta & SEO.',
    features: [
      'Unlimited campaigns & PMax',
      'Google Ads + Meta + YouTube retargeting',
      'CRM lead sync & funnel automation',
      'Weekly strategy & creative refresh',
    ],
  },
];

const steps = [
  { icon: Search, title: 'They search', text: 'Google Ads puts you at the top of results.' },
  { icon: MousePointerClick, title: 'They click', text: 'Landing pages we build convert visitors.' },
  { icon: Mail, title: 'They return', text: 'Email & social bring customers back.' },
  { icon: TrendingUp, title: 'You grow', text: 'Dashboards prove every dollar spent.' },
];

export function MarketingSection() {
  return (
    <section id="marketing" className="relative scroll-mt-24 overflow-hidden py-24 lg:py-28">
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
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300">
              As certified Google Ads partners we plan, launch and optimise search, shopping
              and display campaigns — then prove every dollar with live dashboards. SEO,
              email and social keep the funnel full after the click.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#google-ads-pricing"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#4285F4]/35 bg-[#4285F4]/10 px-4 py-2 text-xs font-semibold text-[#4285F4] transition-colors hover:bg-[#4285F4] hover:text-white"
              >
                Google Ads Pricing · From $200/mo
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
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
                      <p className="text-sm text-slate-600 dark:text-slate-300">{text}</p>
                    </div>
                    {i < steps.length - 1 && (
                      <ArrowRight className="ml-auto hidden h-4 w-4 text-[#4285F4]/80 dark:text-[#60a5fa] sm:block" />
                    )}
                  </div>
                </SpotlightCard>
              </AnimatedContent>
            ))}
          </div>
        </div>

        <AnimatedContent delay={0.16} distance={28} scale={0.96}>
          <TiltedCard maxTilt={7} scaleOnHover={1.015}>
            <div className="relative flex h-[430px] items-center justify-center sm:h-[520px]">

              {/* Campaign dashboard */}
              <div className="animate-float absolute left-0 top-10 w-[225px] -rotate-6 rounded-2xl border border-[#4285F4]/35 bg-gradient-to-br from-[#0f1636] via-[#0A0E27] to-[#070a1c] p-4 shadow-2xl shadow-slate-950/50 sm:top-14 sm:w-[290px] sm:p-6">
                <div className="flex items-center justify-between">
                  <p className="text-[12px] font-semibold text-white">Ad Performance</p>
                  <Target className="h-4 w-4 text-[#EA4335]" />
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
                      <stop offset="0" stopColor="#4285F4" />
                      <stop offset="1" stopColor="#34A853" />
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
                <div className="mt-4 rounded-xl bg-signature px-4 py-2.5">
                  <p className="text-[10px] font-semibold text-white">Top Channel · Google Ads</p>
                  <p className="text-[9px] text-white/80">62% of conversions this week</p>
                </div>
              </div>

              {/* Social / email card */}
              <div
                className="animate-float relative ml-auto w-[195px] rotate-3 rounded-[28px] border border-[#4285F4]/35 bg-[#0A0E27]/95 p-4 shadow-2xl shadow-slate-950/50 backdrop-blur-md sm:w-[230px] sm:p-5"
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
                <p className="mt-3 flex items-center justify-center gap-1 text-[11px] font-medium text-[#4285F4]">
                  <MousePointer2 className="h-3 w-3" /> 34 leads this week
                </p>
              </div>
            </div>
          </TiltedCard>
        </AnimatedContent>
      </div>

      {/* Dedicated Google Ads Pricing */}
      <div id="google-ads-pricing" className="mx-auto mt-20 max-w-[1320px] scroll-mt-24 px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-14 dark:border-white/10 sm:flex-row sm:items-end">
          <div>
            <ShinyText
              text="GOOGLE ADS PRICING"
              speed={4}
              className="text-xs font-bold uppercase tracking-[0.25em]"
            />
            <h3 className="mt-2 text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC] sm:text-3xl">
              Choose Your <GradientText>Google Ads</GradientText> Plan
            </h3>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-300">
            Transparent monthly management fees — your ad spend goes directly to Google with zero markup.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {googleAdsPlans.map((plan, i) => {
            const inner = (
              <div className="flex h-full flex-col p-7">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {plan.name}
                  </p>
                  {plan.featured && (
                    <span className="rounded-full bg-[#34A853]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#34A853]">
                      Most Popular
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{plan.desc}</p>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-[#4285F4]">{plan.price}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{plan.unit}</span>
                </div>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#34A853]/15 text-[#34A853]">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {feat}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <Magnet strength={0.15} className="w-full">
                    <a
                      href="#contact"
                      className={`block w-full rounded-full py-3 text-center text-sm font-semibold transition-all ${
                        plan.featured
                          ? 'bg-signature text-white shadow-md shadow-[#4285F4]/30 hover:scale-[1.02]'
                          : 'border border-slate-300 text-[#0F172A] hover:border-[#4285F4] hover:text-[#4285F4] dark:border-slate-700 dark:text-[#F8FAFC] dark:hover:border-[#4285F4]'
                      }`}
                    >
                      Get a Quote
                    </a>
                  </Magnet>
                </div>
              </div>
            );

            return (
              <AnimatedContent key={plan.name} delay={i * 0.08} distance={24} className="h-full">
                {plan.featured ? (
                  <StarBorder className="h-full" innerClassName="bg-card text-card-foreground h-full">
                    {inner}
                  </StarBorder>
                ) : (
                  <SpotlightCard className="h-full">{inner}</SpotlightCard>
                )}
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SocialAdsSection() {
  const socialPlans = [
    {
      name: 'Meta Ads Starter',
      price: '$200',
      unit: 'per month + ad spend',
      desc: 'Targeted Facebook & Instagram campaigns built to drive consistent leads and messages.',
      features: [
        'Facebook & Instagram campaign setup',
        'Audience targeting & Meta Pixel wiring',
        '4 ad creatives & copy variations / mo',
        'Weekly optimisation & monthly report',
      ],
    },
    {
      name: 'Meta + TikTok Growth',
      price: '$300',
      unit: 'per month + ad spend',
      desc: 'Full-funnel Meta & TikTok video ads with retargeting to scale e-commerce & store sales.',
      featured: true,
      features: [
        'Meta (FB & IG) + TikTok Ads management',
        'Short-form video hook & script guidance',
        'Dynamic catalog & cart retargeting',
        'Live ROAS dashboard + bi-weekly strategy',
      ],
    },
  ];

  return (
    <section id="social-ads" className="relative scroll-mt-24 overflow-hidden py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <AnimatedContent distance={18}>
              <ShinyText
                text="META ADS & TIKTOK ADS"
                speed={4}
                className="text-xs font-bold uppercase tracking-[0.25em]"
              />
            </AnimatedContent>
            <h2 className="mt-3 text-3xl font-bold leading-[1.2] text-[#0F172A] dark:text-[#F8FAFC] sm:text-4xl lg:text-[46px]">
              <BlurText text="Meta & TikTok Ads" as="span" />{' '}
              <GradientText>That Scale</GradientText>
            </h2>
            <AnimatedContent delay={0.14} distance={18}>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Reach ready-to-buy audiences on Facebook, Instagram and TikTok with scroll-stopping
                creatives, conversion API tracking and daily ROAS optimisation.
              </p>
            </AnimatedContent>
          </div>
          <a
            href="#social-ads-pricing"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#4285F4]/35 bg-[#4285F4]/10 px-5 py-2.5 text-xs font-semibold text-[#4285F4] transition-colors hover:bg-[#4285F4] hover:text-white"
          >
            Meta &amp; TikTok Pricing · From $200/mo
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div id="social-ads-pricing" className="mt-12 grid scroll-mt-24 grid-cols-1 gap-8 md:grid-cols-2">
          {socialPlans.map((plan, i) => {
            const inner = (
              <div className="flex h-full flex-col p-7 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    {plan.name}
                  </p>
                  {plan.featured && (
                    <span className="rounded-full bg-[#34A853]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#34A853]">
                      Best Value
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{plan.desc}</p>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-4xl font-bold tabular-nums text-[#4285F4]">{plan.price}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{plan.unit}</span>
                </div>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#34A853]/15 text-[#34A853]">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {feat}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <Magnet strength={0.15} className="w-full">
                    <a
                      href="#contact"
                      className={`block w-full rounded-full py-3 text-center text-sm font-semibold transition-all ${
                        plan.featured
                          ? 'bg-signature text-white shadow-md shadow-[#4285F4]/30 hover:scale-[1.02]'
                          : 'border border-slate-300 text-[#0F172A] hover:border-[#4285F4] hover:text-[#4285F4] dark:border-slate-700 dark:text-[#F8FAFC] dark:hover:border-[#4285F4]'
                      }`}
                    >
                      Get a Quote
                    </a>
                  </Magnet>
                </div>
              </div>
            );

            return (
              <AnimatedContent key={plan.name} delay={i * 0.09} distance={24} className="h-full">
                {plan.featured ? (
                  <StarBorder className="h-full" innerClassName="bg-card text-card-foreground h-full">
                    {inner}
                  </StarBorder>
                ) : (
                  <SpotlightCard className="h-full">{inner}</SpotlightCard>
                )}
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function WebDevSection() {
  const deliverables = [
    'Custom UI/UX tailored to your brand',
    'Next.js & React blazing-fast frontend',
    'Mobile-first responsive across all screens',
    'Technical SEO & Google Analytics wired in',
    'E-commerce, booking & payment gateways',
    'Cloud hosting, SSL & ongoing maintenance',
  ];

  const webPlans = [
    {
      name: 'Business Website',
      price: '$250',
      unit: 'one-time · 5–7 days',
      desc: 'High-converting company site with custom design, SEO & contact forms.',
      features: [
        'Up to 5 custom-designed pages',
        'Mobile-first responsive layout',
        'Technical SEO & Google Analytics',
        'Quote form & WhatsApp integration',
      ],
    },
    {
      name: 'E-Commerce / SaaS',
      price: '$1,499',
      unit: 'one-time · 2–3 weeks',
      desc: 'Full online store or web portal with payments, dashboard & CMS.',
      featured: true,
      features: [
        'Unlimited products or user accounts',
        'Card, mobile & COD payment gateways',
        'Admin dashboard & inventory sync',
        'Speed-optimised Next.js frontend',
      ],
    },
    {
      name: 'Custom Enterprise',
      price: '$2,900+',
      unit: 'scoped per project',
      desc: 'Bespoke software, API integrations & dedicated engineering support.',
      features: [
        'Custom architecture & database',
        'Third-party ERP / CRM / POS APIs',
        'Role-based auth & cloud deployment',
        'Priority SLA & ongoing maintenance',
      ],
    },
  ];

  return (
    <section id="web-development" className="relative scroll-mt-24 overflow-hidden py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <AnimatedContent distance={18}>
            <ShinyText
              text="CUSTOM WEBSITES & SOFTWARE"
              speed={4}
              className="text-xs font-bold uppercase tracking-[0.25em]"
            />
          </AnimatedContent>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-[#0F172A] dark:text-[#F8FAFC] sm:text-4xl lg:text-[46px]">
            <BlurText text="Custom-Made Websites" as="span" />
            <br />
            <BlurText text="Built To" as="span" delay={0.12} />{' '}
            <GradientText>Convert</GradientText>
          </h2>
          <AnimatedContent delay={0.18} distance={20}>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300">
              No cookie-cutter templates. We design and engineer custom websites, e-commerce
              storefronts and internal web portals that load under half a second and turn visitors
              into paying customers.
            </p>
          </AnimatedContent>

          <AnimatedContent delay={0.22} distance={20}>
            <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#34A853]/15 text-[#34A853]">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnet strength={0.2}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-signature px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#4285F4]/30 transition-transform hover:scale-105"
                >
                  Start Your Website
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Magnet>
              <a
                href="#web-pricing"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#4285F4]/35 bg-[#4285F4]/10 px-5 py-3 text-xs font-semibold text-[#4285F4] transition-colors hover:bg-[#4285F4] hover:text-white"
              >
                Website Pricing · From $250
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </AnimatedContent>
        </div>

        <AnimatedContent delay={0.18} distance={28} scale={0.97}>
          <TiltedCard maxTilt={6} scaleOnHover={1.015}>
            <div className="overflow-hidden rounded-3xl border border-[#4285F4]/35 bg-gradient-to-br from-[#0f1636] via-[#0A0E27] to-[#070a1c] p-6 shadow-2xl shadow-slate-950/60 ring-1 ring-inset ring-white/10 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EA4335]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FBBC05]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#34A853]" />
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-300">
                  tecsolvr-build.app
                </span>
                <Code2 className="h-4 w-4 text-[#4285F4]" />
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { label: 'Performance', value: '99/100', color: 'text-[#34A853]' },
                  { label: 'Load Speed', value: '0.4s', color: 'text-[#4285F4]' },
                  { label: 'SEO Score', value: '100%', color: 'text-[#FBBC05]' },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-center"
                  >
                    <p className={`text-xl font-bold tabular-nums sm:text-2xl ${metric.color}`}>
                      {metric.value}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-400">{metric.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                {[
                  { icon: Globe, title: 'Custom Frontend & CMS', tag: 'Next.js 14', badge: 'bg-[#4285F4]/15 text-[#60a5fa]' },
                  { icon: Zap, title: 'Edge Caching & CDN', tag: 'Global', badge: 'bg-[#FBBC05]/15 text-[#FBBC05]' },
                  { icon: ShieldCheck, title: 'SSL, Auth & Backups', tag: 'Secured', badge: 'bg-[#34A853]/15 text-[#34A853]' },
                ].map(({ icon: Icon, title, tag, badge }) => (
                  <div key={title} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-medium text-slate-200">{title}</span>
                    </div>
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${badge}`}>
                      {tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </TiltedCard>
        </AnimatedContent>
      </div>

      {/* Custom Website Pricing */}
      <div id="web-pricing" className="mx-auto mt-20 max-w-[1320px] scroll-mt-24 px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-14 dark:border-white/10 sm:flex-row sm:items-end">
          <div>
            <ShinyText
              text="CUSTOM WEBSITE PRICING"
              speed={4}
              className="text-xs font-bold uppercase tracking-[0.25em]"
            />
            <h3 className="mt-2 text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC] sm:text-3xl">
              Choose Your <GradientText>Custom Website</GradientText> Plan
            </h3>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-300">
            Fixed-scope pricing with full source code ownership, launch support and zero hidden fees.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {webPlans.map((plan, i) => {
            const inner = (
              <div className="flex h-full flex-col p-7">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {plan.name}
                  </p>
                  {plan.featured && (
                    <span className="rounded-full bg-[#34A853]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#34A853]">
                      Most Popular
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{plan.desc}</p>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-4xl font-bold tabular-nums text-[#4285F4]">{plan.price}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{plan.unit}</span>
                </div>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#34A853]/15 text-[#34A853]">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {feat}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <Magnet strength={0.15} className="w-full">
                    <a
                      href="#contact"
                      className={`block w-full rounded-full py-3 text-center text-sm font-semibold transition-all ${
                        plan.featured
                          ? 'bg-signature text-white shadow-md shadow-[#4285F4]/30 hover:scale-[1.02]'
                          : 'border border-slate-300 text-[#0F172A] hover:border-[#4285F4] hover:text-[#4285F4] dark:border-slate-700 dark:text-[#F8FAFC] dark:hover:border-[#4285F4]'
                      }`}
                    >
                      Get a Quote
                    </a>
                  </Magnet>
                </div>
              </div>
            );

            return (
              <AnimatedContent key={plan.name} delay={i * 0.08} distance={24} className="h-full">
                {plan.featured ? (
                  <StarBorder className="h-full" innerClassName="bg-card text-card-foreground h-full">
                    {inner}
                  </StarBorder>
                ) : (
                  <SpotlightCard className="h-full">{inner}</SpotlightCard>
                )}
              </AnimatedContent>
            );
          })}
        </div>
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
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300">
              From first click to loyal customer, our campaigns are measured at every step. We plan,
              launch and optimise — you watch the revenue line climb.
            </p>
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
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{s.d}</p>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
