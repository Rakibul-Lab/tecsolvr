'use client';

import Link from 'next/link';
import {
  Check,
  ArrowRight,
  Cloud,
  Printer,
  ShieldCheck,
  Target,
  Code2,
  MonitorSmartphone,
  Boxes,
  Megaphone,
} from 'lucide-react';
import { PosVisual } from './visuals';
import {
  AnimatedContent,
  BlurText,
  GradientText,
  Magnet,
  ReceiptPrinter,
  ShinyText,
  SpotlightCard,
  TiltedCard,
} from '@/components/reactbits';

const LOREM =
  'TecSolvr is a full-service digital studio. We build the product, launch the campaigns and back it all with software we own — so nothing gets lost between vendors.';

const services = [
  {
    icon: Target,
    title: 'Google Ads',
    href: '#google-ads-pricing',
    pageHref: '/services/google-ads',
    price: 'From $200/mo',
    spotlight: 'rgba(66, 133, 244, 0.22)',
    accent: 'from-[#1a73e8] to-[#4285F4]',
    text: 'Certified campaign management that puts you at the top of Google and turns searches into sales.',
  },
  {
    icon: Megaphone,
    title: 'Meta & TikTok Ads',
    href: '#social-ads-pricing',
    pageHref: '/services/meta-tiktok-ads',
    price: 'From $200/mo',
    spotlight: 'rgba(234, 67, 53, 0.2)',
    accent: 'from-[#EA4335] to-[#4285F4]',
    text: 'High-converting Facebook, Instagram & TikTok video ad funnels engineered to scale orders fast.',
  },
  {
    icon: Code2,
    title: 'Custom Website & SEO',
    href: '#web-pricing',
    pageHref: '/services/custom-website',
    price: 'From $250',
    spotlight: 'rgba(52, 168, 83, 0.2)',
    accent: 'from-[#4285F4] to-[#34A853]',
    text: 'Custom websites, web apps, technical SEO and integrations engineered to rank and convert.',
  },
  {
    icon: MonitorSmartphone,
    title: 'POS Software',
    href: '#pricing-pos',
    pageHref: '/services/pos-software',
    price: 'From $100/mo',
    spotlight: 'rgba(251, 188, 5, 0.2)',
    accent: 'from-[#4285F4] to-[#FBBC05]',
    text: 'Our own in-house point-of-sale platform — built, hosted and supported by our team.',
  },
  {
    icon: Boxes,
    title: 'ERP Solutions',
    href: '#pricing-erp',
    pageHref: '/services/erp-solutions',
    price: 'From $250/mo',
    spotlight: 'rgba(234, 67, 53, 0.2)',
    accent: 'from-[#EA4335] to-[#FBBC05]',
    text: 'Inventory, accounting, HR and supply chain unified in one system that runs your whole operation.',
  },
];

const partnerNames = [
  'Shoply',
  'CafeNova',
  'RetailHub',
  'FreshMart',
  'StyleCo',
  'BrewBar',
  'UrbanEats',
  'GlowStore',
];

export function Partners() {
  return (
    <section id="work" className="py-16">
      <AnimatedContent distance={20}>
        <div className="mx-auto flex max-w-[1320px] items-center gap-6 px-5 sm:px-8">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-violet-700/60" />
          <ShinyText
            text="TRUSTED BY GROWING BUSINESSES"
            speed={5}
            className="text-center text-xs font-semibold tracking-[0.22em]"
          />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-violet-700/60" />
        </div>
      </AnimatedContent>
      <div className="marquee-mask mt-10 overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-16 pr-16">
          {[...partnerNames, ...partnerNames].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="flex items-center gap-2.5 text-xl font-semibold text-slate-500 transition-all duration-300 hover:scale-105 hover:text-[#4285F4] dark:text-white dark:hover:text-[#60a5fa]"
            >
              <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-violet-500 to-[#f4846c]" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <AnimatedContent distance={18}>
            <ShinyText
              text="WHAT WE DO"
              speed={4}
              className="text-xs font-bold uppercase tracking-[0.25em]"
            />
          </AnimatedContent>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[48px]">
            <BlurText text="Five Pillars. One" as="span" className="justify-center" />
            <br />
            <GradientText>Growth Engine</GradientText>
          </h2>
          <AnimatedContent delay={0.18} distance={20}>
            <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">{LOREM}</p>
          </AnimatedContent>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {services.map(({ icon: Icon, title, href, pageHref, price, spotlight, accent, text }, i) => {
            const scrollToPricing = () => {
              document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
            };
            return (
              <AnimatedContent key={title} delay={i * 0.09} distance={28}>
                <TiltedCard maxTilt={8} scaleOnHover={1.02} className="h-full">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={scrollToPricing}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        scrollToPricing();
                      }
                    }}
                    className="group block h-full cursor-pointer text-left"
                  >
                    <SpotlightCard spotlightColor={spotlight} className="h-full p-6">
                      <div className="flex h-full flex-col">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${accent} shadow-lg shadow-slate-950/20`}
                          >
                            <Icon className="h-6 w-6 text-white" />
                          </span>
                          <span className="rounded-full border border-[#4285F4]/25 bg-[#4285F4]/10 px-2.5 py-1 text-[11px] font-semibold text-[#4285F4]">
                            {price}
                          </span>
                        </div>
                        <h3 className="mt-5 text-lg font-semibold text-[#0F172A] transition-colors group-hover:text-[#4285F4] dark:text-[#F8FAFC] dark:group-hover:text-[#4285F4]">
                          {title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {text}
                        </p>
                        <div className="mt-auto flex items-center justify-center pt-6">
                          <Link
                            href={pageHref}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-signature px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#4285F4]/25 ring-1 ring-inset ring-white/20 transition-all hover:scale-[1.03] hover:shadow-lg hover:shadow-[#4285F4]/35"
                          >
                            Project Portfolio
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </SpotlightCard>
                  </div>
                </TiltedCard>
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const teamExperts = [
  {
    name: 'Ahsanul Haque Hridoy',
    role: 'Google Ads Expert & Digital Marketing Specialist',
    image: '/team/ahsanul-haque-hridoy.jpg',
    badge: 'Google Ads & Growth',
    badgeColor: 'bg-[#4285F4]/15 text-[#4285F4] border-[#4285F4]/30',
    bio: 'Certified Google Ads strategist focused on high-ROAS search, shopping and performance campaigns that turn clicks into measurable revenue.',
    skills: ['Google Ads', 'Performance Marketing', 'Conversion Tracking', 'SEO & Funnel Strategy'],
    ctaHref: '#google-ads-pricing',
    ctaLabel: 'View Google Ads Plans',
  },
  {
    name: 'Rakib Hasan',
    role: 'Website Developer & Software Development',
    image: '/team/rakib-hasan.jpg',
    badge: 'Web & Software',
    badgeColor: 'bg-[#34A853]/15 text-[#34A853] border-[#34A853]/30',
    bio: 'Full-stack web and software engineer building fast custom websites, scalable SaaS portals, SolvrPOS integrations and modern cloud apps.',
    skills: ['Custom Websites', 'Next.js & React', 'Software Architecture', 'API & POS Systems'],
    ctaHref: '#web-pricing',
    ctaLabel: 'View Website Plans',
  },
  {
    name: 'Amir Wadud',
    role: 'Full Stack Website Developer',
    image: '/team/amir-wadud.jpg',
    badge: 'Full Stack Dev',
    badgeColor: 'bg-[#4285F4]/15 text-[#4285F4] border-[#4285F4]/30',
    bio: 'Full-stack website developer crafting responsive user interfaces, fast backend APIs, e-commerce storefronts and seamless database-driven web apps.',
    skills: ['Full Stack Web', 'Frontend & UI', 'Backend APIs', 'E-Commerce'],
    ctaHref: '#web-pricing',
    ctaLabel: 'View Website Plans',
  },
  {
    name: 'Nafiz Islam',
    role: 'Executive Report & Management Member',
    image: '/team/nafiz-islam.jpg',
    badge: 'Management & Reports',
    badgeColor: 'bg-[#FBBC05]/15 text-[#b45309] dark:text-[#FBBC05] border-[#FBBC05]/40',
    bio: 'Oversees executive reporting, project delivery, client operations and KPI tracking to keep every website, campaign and software rollout on schedule.',
    skills: ['Executive Reports', 'Project Management', 'Client Operations', 'KPI Analytics'],
    ctaHref: '#contact',
    ctaLabel: 'Schedule a Call',
  },
];

export function TeamExperts() {
  return (
    <section id="team" className="relative scroll-mt-24 overflow-hidden py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <AnimatedContent distance={18}>
            <ShinyText
              text="OUR TEAM EXPERTS"
              speed={4}
              className="text-xs font-bold uppercase tracking-[0.25em]"
            />
          </AnimatedContent>
          <h2 className="mt-3 text-3xl font-bold leading-[1.2] text-slate-900 dark:text-white sm:text-4xl lg:text-[46px]">
            <BlurText text="Meet The" as="span" className="justify-center" />{' '}
            <GradientText>Experts</GradientText>
          </h2>
          <AnimatedContent delay={0.16} distance={18}>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Work directly with the specialists behind your campaigns, custom websites and
              in-house software — zero middlemen, full accountability.
            </p>
          </AnimatedContent>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamExperts.map((member, i) => (
            <AnimatedContent key={member.name} delay={i * 0.08} distance={26} className="h-full">
              <TiltedCard maxTilt={4} scaleOnHover={1.015} className="h-full">
                <SpotlightCard className="group h-full overflow-hidden p-0">
                  <div className="flex h-full flex-col">
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100 dark:bg-[#0A0E27]">
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/25 via-black/5 to-transparent opacity-60 transition-opacity group-hover:opacity-80 dark:from-[#0f1636]/90 dark:via-[#0f1636]/20" />
                    </div>

                    <div className="flex flex-1 flex-col p-5 pt-4">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide ${member.badgeColor}`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          {member.badge}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 min-h-[2.25rem] text-xs font-semibold leading-snug text-[#4285F4]">
                        {member.role}
                      </p>
                      <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {member.bio}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {member.skills.slice(0, 3).map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-slate-200/80 bg-slate-50/90 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto flex items-center justify-between border-t border-slate-200/80 pt-4 mt-5 dark:border-white/10">
                        <a
                          href={member.ctaHref}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700 transition-colors hover:text-[#4285F4] dark:text-slate-200 dark:hover:text-[#4285F4]"
                        >
                          {member.ctaLabel}
                          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                        </a>
                        <a
                          href="#contact"
                          className="rounded-full bg-signature px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-sm shadow-[#4285F4]/25 transition-transform hover:scale-105"
                        >
                          Get Quote
                        </a>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </TiltedCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}

const posFeatures = [
  'Lightning-fast checkout & barcode scanning',
  'Real-time inventory across every store',
  'Offline mode — never lose a sale',
  'Integrated card, QR & mobile payments',
  'ERP: accounting & invoicing built in',
  'ERP: HR, payroll & supply chain modules',
  'Daily sales reports on any device',
  'Staff roles, shifts & permissions',
];

const posBadges = [
  { icon: Cloud, label: 'Cloud Sync' },
  { icon: Printer, label: 'Receipt Printers' },
  { icon: ShieldCheck, label: 'PCI-Secure' },
  { icon: Boxes, label: 'Full ERP Suite' },
];

export function PosSection() {
  return (
    <section id="solutions" className="relative scroll-mt-24 overflow-hidden py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <AnimatedContent distance={18}>
            <ShinyText
              text="OUR IN-HOUSE SOFTWARE"
              speed={4}
              className="text-xs font-bold uppercase tracking-[0.25em]"
            />
          </AnimatedContent>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[46px]">
            <BlurText text="Meet" as="span" />{' '}
            <GradientText>SolvrPOS + ERP</GradientText>{' '}
            <BlurText text="— Built By Us," as="span" delay={0.12} />
            <br />
            <BlurText text="Ready On Day One" as="span" delay={0.2} />
          </h2>
          <AnimatedContent delay={0.18} distance={20}>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300">
              One platform for the counter and the back office: SolvrPOS runs fast, reliable
              checkout in your stores, while the built-in ERP handles inventory, accounting,
              payroll and supply chain — all developed and supported by our own team.
            </p>
          </AnimatedContent>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {posFeatures.map((item, idx) => (
              <AnimatedContent key={item} delay={0.04 * idx} distance={14}>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-signature shadow-sm shadow-violet-900/30">
                    <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                  </span>
                  <span className="text-sm leading-snug text-slate-700 dark:text-slate-200">{item}</span>
                </div>
              </AnimatedContent>
            ))}
          </div>

          <AnimatedContent delay={0.25} distance={18}>
            <div className="mt-8 flex flex-wrap gap-3">
              {posBadges.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-violet-300/80 bg-violet-100/70 px-4 py-2 text-xs font-semibold text-slate-800 backdrop-blur-sm transition-colors hover:border-violet-500 dark:border-violet-700/50 dark:bg-violet-950/40 dark:text-white dark:hover:border-violet-400/60"
                >
                  <Icon className="h-4 w-4 text-[#4285F4] dark:text-[#60a5fa]" />
                  {label}
                </span>
              ))}
            </div>
          </AnimatedContent>

          <AnimatedContent delay={0.32} distance={18}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Magnet strength={0.2}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-signature px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-violet-900/30 transition-transform hover:scale-105"
                >
                  Book a POS Demo
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Magnet>
              <Magnet strength={0.15}>
                <a
                  href="#pricing-pos"
                  className="inline-block rounded-full border border-slate-300 bg-card px-8 py-3.5 text-sm font-semibold text-[#0F172A] transition-all hover:border-[#4285F4] dark:border-slate-700 dark:text-[#F8FAFC] dark:hover:border-[#4285F4]"
                >
                  POS Pricing ($100/mo)
                </a>
              </Magnet>
            </div>
          </AnimatedContent>
        </div>

        <AnimatedContent delay={0.18} distance={28} scale={0.96}>
          <PosVisual />
        </AnimatedContent>
      </div>

      {/* Interactive Receipt Printer Showcase */}
      <div className="mx-auto mt-20 max-w-[1320px] px-5 sm:px-8">
        <AnimatedContent delay={0.1} distance={28}>
          <div className="grid items-center gap-10 rounded-3xl border border-slate-200/90 bg-card/95 p-6 text-card-foreground shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-white/10 dark:shadow-none sm:p-10 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <ShinyText
                text="INTERACTIVE HARDWARE DEMO"
                speed={4}
                className="text-xs font-bold uppercase tracking-[0.25em]"
              />
              <h3 className="mt-3 text-2xl font-bold leading-tight text-slate-900 dark:text-white sm:text-3xl lg:text-4xl">
                Instant <GradientText>Thermal Receipt</GradientText> Printing
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                SolvrPOS connects natively to 80mm thermal printers with zero driver
                headaches. Switch between sample store orders, print a fresh receipt, and
                drag it downward to tear it off the cutter.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  'Sub-second thermal print & auto-cutter support',
                  'Custom store logo, tax breakdown & QR/barcode',
                  'Works offline and syncs receipts to cloud ERP',
                ].map((line) => (
                  <div key={line} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-signature">
                      <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                    </span>
                    <span className="text-sm text-slate-700 dark:text-slate-200">{line}</span>
                  </div>
                ))}
              </div>
            </div>

            <ReceiptPrinter />
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
