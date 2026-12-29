'use client';

import {
  Star,
  Quote,
  ShoppingCart,
  Target,
  Code2,
  Boxes,
  ArrowRight,
} from 'lucide-react';
import {
  AnimatedContent,
  BlurText,
  CountUp,
  GradientText,
  Magnet,
  ShinyText,
  SpotlightCard,
  StarBorder,
  TiltedCard,
} from '@/components/reactbits';

const LOREM =
  'TecSolvr rebuilt our site, ran our ads and switched all three stores to their POS. Sales are up and everything finally speaks the same language.';

const testimonialColors = [
  'from-violet-500 to-fuchsia-400',
  'from-[#f4846c] to-amber-400',
  'from-sky-400 to-violet-500',
];

type Testimonial = {
  name: string;
  role: string;
  gradient: boolean;
  color: string;
};

const testimonials: Testimonial[] = [
  { name: 'William John', role: 'Founder, RetailHub', gradient: true, color: testimonialColors[0] },
  { name: 'Anna Williams', role: 'Owner, CafeNova', gradient: false, color: testimonialColors[1] },
  { name: 'Maria Rose', role: 'CMO, StyleCo', gradient: true, color: testimonialColors[2] },
];

function TestimonialCard({ t, offset }: { t: Testimonial; offset: boolean }) {
  return (
    <SpotlightCard
      spotlightColor={
        t.gradient ? 'rgba(244, 132, 108, 0.22)' : 'rgba(139, 92, 246, 0.25)'
      }
      className={`p-7 ${
        t.gradient
          ? 'border-violet-300/80 bg-gradient-to-br from-violet-100/90 to-white/95 dark:border-violet-500/45 dark:from-[#231240]/90 dark:to-[#140a24]/95'
          : ''
      } ${offset ? 'lg:ml-10' : 'lg:mr-10'}`}
    >
      <div className="relative">
        <Quote className="absolute right-0 top-0 h-7 w-7 text-violet-400/45 dark:text-violet-400/35" />
        <div className="flex items-center gap-4">
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${t.color} text-sm font-bold text-white shadow-md`}
          >
            {t.name
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </span>
          <div>
            <p className="text-base font-semibold text-slate-900 dark:text-white">{t.name}</p>
            <p className="text-xs text-slate-500 dark:text-white/60">{t.role}</p>
          </div>
        </div>
        <div className="mt-3.5 flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <p className="mt-3.5 text-sm leading-relaxed text-slate-700 dark:text-white/80">
          &ldquo;{LOREM}&rdquo;
        </p>
      </div>
    </SpotlightCard>
  );
}

export function Testimonials() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-28">
      <div className="glow-pink absolute -right-40 top-20 h-[420px] w-[420px] opacity-30" />
      <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <AnimatedContent distance={18}>
            <ShinyText
              text="CLIENT STORIES"
              speed={4}
              className="text-xs font-bold uppercase tracking-[0.25em]"
            />
          </AnimatedContent>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[46px]">
            <BlurText text="What Clients" as="span" />
            <br />
            <BlurText text="say" as="span" delay={0.12} />{' '}
            <GradientText>About Us</GradientText>
          </h2>
          <AnimatedContent delay={0.18} distance={18}>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 dark:text-white/75">{LOREM}</p>
            <div className="mt-10 flex flex-wrap gap-10">
              <div>
                <p className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                  <CountUp to={24} suffix="k+" />
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-white/65">Hours Saved Monthly</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                  <CountUp to={4.9} decimals={1} suffix=" /5" />
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-white/65">Client Rating</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                  <CountUp to={120} suffix="+" />
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-white/65">Projects Shipped</p>
              </div>
            </div>
          </AnimatedContent>
        </div>

        <div className="space-y-6">
          {testimonials.map((t, i) => (
            <AnimatedContent
              key={t.name}
              delay={i * 0.12}
              direction="horizontal"
              distance={26}
            >
              <TestimonialCard t={t} offset={i % 2 === 0} />
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}

const plans = [
  {
    icon: ShoppingCart,
    name: 'POS Starter',
    price: '$49',
    unit: 'per terminal / month',
    desc: 'One terminal, cloud reports and menu/inventory setup included.',
  },
  {
    icon: Boxes,
    name: 'ERP Suite',
    price: '$199',
    unit: 'per month, all modules',
    desc: 'Accounting, HR, payroll and supply chain on top of SolvrPOS.',
  },
  {
    icon: Target,
    name: 'Google Ads Growth',
    price: '$649',
    unit: 'per month + ad spend',
    desc: 'Certified ad management, landing pages and monthly optimisation.',
    featured: true,
  },
  {
    icon: Code2,
    name: 'Custom Software',
    price: '$2,900',
    unit: 'from, per project',
    desc: 'Bespoke web apps and integrations, scoped and built by our engineers.',
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden py-24 lg:py-28">
      <div className="glow-purple absolute -left-40 top-1/4 h-[420px] w-[420px] opacity-35" />
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <AnimatedContent distance={18}>
            <ShinyText
              text="TRANSPARENT PLANS"
              speed={4}
              className="text-xs font-bold uppercase tracking-[0.25em]"
            />
          </AnimatedContent>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[48px]">
            <BlurText text="Simple" as="span" />{' '}
            <GradientText>Pricing Plans</GradientText>
          </h2>
          <AnimatedContent delay={0.18} distance={18}>
            <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-white/75">{LOREM}</p>
          </AnimatedContent>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map(({ icon: Icon, name, price, unit, desc, featured }, i) => {
            const cardInner = (
              <div className="relative flex h-full flex-col p-7">
                {featured && (
                  <span className="mb-4 inline-flex w-fit items-center rounded-full bg-gradient-to-r from-violet-500 to-[#f4846c] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    Most Popular
                  </span>
                )}
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    featured
                      ? 'bg-signature shadow-md shadow-violet-900/30'
                      : 'border border-violet-300 bg-violet-100 text-violet-700 dark:border-violet-700/40 dark:bg-violet-900/45 dark:text-white'
                  }`}
                >
                  <Icon className={`h-6 w-6 ${featured ? 'text-white' : ''}`} />
                </span>
                <p className="mt-5 text-base font-semibold text-slate-900 dark:text-white">{name}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-white/70">{desc}</p>
                <p
                  className={`mt-5 text-4xl font-bold ${
                    featured ? 'text-slate-900 dark:text-white' : 'text-signature'
                  }`}
                >
                  {price}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-white/55">{unit}</p>
                <div className="mt-auto pt-6">
                  <Magnet strength={0.16} className="w-full">
                    <a
                      href="#contact"
                      className={`block w-full rounded-full py-3 text-center text-sm font-semibold transition-all ${
                        featured
                          ? 'bg-signature text-white shadow-md shadow-violet-900/30 hover:scale-[1.03]'
                          : 'border border-violet-300 text-slate-900 hover:border-violet-500 hover:bg-violet-50 dark:border-violet-600/70 dark:text-white dark:hover:border-violet-400 dark:hover:bg-violet-900/40'
                      }`}
                    >
                      Get Started
                    </a>
                  </Magnet>
                </div>
              </div>
            );

            return (
              <AnimatedContent key={name} delay={i * 0.09} distance={28} className="h-full">
                <TiltedCard maxTilt={6} scaleOnHover={1.02} className="h-full">
                  {featured ? (
                    <StarBorder className="h-full" innerClassName="bg-white dark:bg-[#150b29] h-full">
                      {cardInner}
                    </StarBorder>
                  ) : (
                    <SpotlightCard className="h-full">{cardInner}</SpotlightCard>
                  )}
                </TiltedCard>
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const posts = [
  {
    tag: 'Google Ads',
    title: '5 Ad Mistakes That Quietly Drain Your Budget',
    tone: 'from-[#f4846c] to-amber-400',
  },
  {
    tag: 'Software Development',
    title: 'Custom vs Off-the-Shelf: Choosing Your Stack',
    tone: 'from-violet-600 to-fuchsia-500',
  },
  {
    tag: 'POS & ERP',
    title: 'How SolvrPOS + ERP Cut Checkout Times by 40%',
    tone: 'from-sky-500 to-violet-500',
  },
];

export function Blog() {
  return (
    <section className="py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 text-center sm:px-8">
        <AnimatedContent distance={18}>
          <ShinyText
            text="INSIGHTS & GUIDES"
            speed={4}
            className="text-xs font-bold uppercase tracking-[0.25em]"
          />
        </AnimatedContent>
        <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl lg:text-[48px]">
          <BlurText text="Latest" as="span" />{' '}
          <GradientText>News &amp; Insights</GradientText>
        </h2>
        <AnimatedContent delay={0.18} distance={18}>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-600 dark:text-white/75">{LOREM}</p>
        </AnimatedContent>
      </div>

      <div className="mx-auto mt-14 grid max-w-[1320px] gap-8 px-5 sm:px-8 lg:grid-cols-3">
        {posts.map((p, i) => (
          <AnimatedContent
            key={p.title}
            delay={i * 0.12}
            distance={28}
            className={i === 1 ? 'lg:mt-8' : i === 2 ? 'lg:mt-3' : ''}
          >
            <SpotlightCard className="group h-full p-6">
              <article className="flex h-full flex-col">
                <div
                  className={`relative flex h-44 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${p.tone}`}
                >
                  <div className="transition-transform duration-500 group-hover:scale-110">
                    {p.tag === 'POS & ERP' ? (
                      <ShoppingCart className="h-12 w-12 text-white/85" />
                    ) : p.tag === 'Google Ads' ? (
                      <Target className="h-12 w-12 text-white/85" />
                    ) : (
                      <Code2 className="h-12 w-12 text-white/85" />
                    )}
                  </div>
                  <span className="absolute left-3 top-3 rounded-full bg-black/45 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    {p.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold leading-snug text-slate-900 dark:text-white">
                  {p.title}
                </h3>
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-white/65">
                  {LOREM}
                </p>
                <a
                  href="#contact"
                  className="text-signature mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold transition-transform group-hover:translate-x-1"
                >
                  Read Article
                  <ArrowRight className="h-4 w-4 text-[#f4846c]" />
                </a>
              </article>
            </SpotlightCard>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
}
