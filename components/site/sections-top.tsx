'use client';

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
    price: 'From $200/mo',
    spotlight: 'rgba(66, 133, 244, 0.22)',
    accent: 'from-[#1a73e8] to-[#4285F4]',
    text: 'Certified campaign management that puts you at the top of Google and turns searches into sales.',
  },
  {
    icon: Code2,
    title: 'Software Development',
    href: '#web-development',
    price: 'From $499',
    spotlight: 'rgba(52, 168, 83, 0.2)',
    accent: 'from-[#4285F4] to-[#34A853]',
    text: 'Custom websites, web apps, portals and integrations engineered around how your business works.',
  },
  {
    icon: MonitorSmartphone,
    title: 'POS Software',
    href: '#solutions',
    price: 'From $49/mo',
    spotlight: 'rgba(251, 188, 5, 0.2)',
    accent: 'from-[#4285F4] to-[#FBBC05]',
    text: 'Our own in-house point-of-sale platform — built, hosted and supported by our team.',
  },
  {
    icon: Boxes,
    title: 'ERP Solutions',
    href: '#pricing-erp',
    price: 'From $199/mo',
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
              className="flex items-center gap-2.5 text-xl font-semibold text-slate-500 transition-all duration-300 hover:scale-105 hover:text-violet-700 dark:text-white dark:hover:text-violet-300"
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
            <BlurText text="Four Pillars. One" as="span" className="justify-center" />
            <br />
            <GradientText>Growth Engine</GradientText>
          </h2>
          <AnimatedContent delay={0.18} distance={20}>
            <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-white">{LOREM}</p>
          </AnimatedContent>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, href, price, spotlight, accent, text }, i) => (
            <AnimatedContent key={title} delay={i * 0.09} distance={28}>
              <TiltedCard maxTilt={8} scaleOnHover={1.02} className="h-full">
                <a href={href} className="group block h-full cursor-pointer">
                  <SpotlightCard spotlightColor={spotlight} className="h-full p-7">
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
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-white">{text}</p>
                      <div className="mt-auto flex items-center justify-between pt-6">
                        <div className={`h-0.5 w-10 rounded-full bg-gradient-to-r ${accent} opacity-75 transition-all group-hover:w-14`} />
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4285F4] opacity-85 transition-transform group-hover:translate-x-1 group-hover:opacity-100">
                          Explore
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </a>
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
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 dark:text-white">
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
                  <span className="text-sm leading-snug text-slate-700 dark:text-white">{item}</span>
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
                  <Icon className="h-4 w-4 text-violet-600 dark:text-violet-300" />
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
                  POS Pricing ($49/mo)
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
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-white">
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
                    <span className="text-sm text-slate-700 dark:text-white">{line}</span>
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
