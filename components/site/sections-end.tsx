'use client';

import { useState } from 'react';
import {
  Plus,
  Minus,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  CheckCircle2,
  User,
  Clock,
  ShieldCheck,
  Sparkles,
  Globe,
  Store,
  Layers,
  TrendingUp,
  Code2,
  Lock,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FinteezyLogo } from './visuals';
import {
  AnimatedContent,
  Aurora,
  BlurText,
  GradientText,
  Magnet,
  ShinyText,
  StarBorder,
} from '@/components/reactbits';

const LOREM =
  'Have a project in mind, or want to see SolvrPOS live in your store? Send us a message and we will get back within one business day.';

export function Faq() {
  const [open, setOpen] = useState(0);
  const items = [
    {
      q: 'What does your Google Ads service include?',
      a: 'Full campaign management: keyword research, ad copy, landing pages, conversion tracking and monthly optimisation. You get a live dashboard showing exactly what every dollar returned.',
    },
    {
      q: 'Do you build custom software, or only POS?',
      a: 'Both. SolvrPOS and the ERP suite are our own products, and our engineering team also builds bespoke web apps, portals and integrations when an off-the-shelf tool will not cut it.',
    },
    {
      q: 'Is SolvrPOS really your own software?',
      a: 'Yes. We design, develop and support SolvrPOS in-house. Feature requests go straight to the team that builds it, and support never gets outsourced.',
    },
    {
      q: 'What does the ERP add on top of POS?',
      a: 'Accounting and invoicing, HR and payroll, purchasing and supply chain, plus company-wide reporting — sharing one live database with your tills.',
    },
  ];

  return (
    <section className="relative overflow-hidden py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <AnimatedContent distance={18}>
            <ShinyText
              text="QUESTIONS & ANSWERS"
              speed={4}
              className="text-xs font-bold uppercase tracking-[0.25em]"
            />
          </AnimatedContent>
          <h2 className="mt-3 text-3xl font-bold leading-[1.2] text-slate-900 dark:text-white sm:text-4xl lg:text-[46px]">
            <BlurText text="Frequently Asked" as="span" />
            <br />
            <GradientText>Questions</GradientText>
          </h2>
          <AnimatedContent delay={0.18} distance={18}>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300">{LOREM}</p>
          </AnimatedContent>

          <div className="mt-8 space-y-3.5">
            {items.map((item, i) => {
              const isOpen = open === i;
              return (
                <AnimatedContent key={item.q} delay={i * 0.06} distance={16}>
                  <div className="overflow-hidden rounded-xl border border-slate-200/90 bg-card text-card-foreground shadow-sm dark:border-white/10">
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors ${
                        isOpen
                          ? 'bg-signature text-white'
                          : 'text-slate-900 hover:bg-violet-50 dark:text-white dark:hover:bg-violet-900/25'
                      }`}
                    >
                      <span className="text-[15px] font-semibold">{item.q}</span>
                      {isOpen ? (
                        <Minus className="h-4 w-4 shrink-0 text-white" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 text-[#4285F4]" />
                      )}
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-violet-200/70 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-violet-800/40 dark:text-white">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </AnimatedContent>
              );
            })}
          </div>
        </div>

        <AnimatedContent delay={0.18} distance={26} scale={0.97}>
          <StarBorder innerClassName="bg-gradient-to-b from-[#F8FAFC] via-white to-blue-50/40 dark:from-[#0f1636] dark:via-[#0A0E27] dark:to-[#0A0E27] p-9">
            <div className="relative">
              <ShinyText
                text="FREE CONSULTATION"
                speed={4}
                className="text-xs font-bold uppercase tracking-[0.25em]"
              />
              <h3 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                See SolvrPOS running on your own products.
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Book a 30-minute demo and we will show checkout, inventory and reporting using a
                sample catalogue that matches your business.
              </p>
              <div className="mt-6 space-y-3.5">
                {[
                  'Live terminal hands-on',
                  'Pricing matched to your store count',
                  'Migration plan from your current system',
                ].map((line) => (
                  <div key={line} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-signature">
                      <Plus className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                    </span>
                    <span className="text-sm text-slate-700 dark:text-slate-200">{line}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Magnet strength={0.2}>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full bg-signature px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-violet-900/40 transition-transform hover:scale-105"
                  >
                    Book My Demo
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Magnet>
              </div>
            </div>
          </StarBorder>
        </AnimatedContent>
      </div>
    </section>
  );
}

const QUOTE_SERVICES = [
  { label: 'Web Development', icon: Globe },
  { label: 'SolvrPOS Software', icon: Store },
  { label: 'ERP Suite', icon: Layers },
  { label: 'Google Ads & Marketing', icon: TrendingUp },
  { label: 'Custom Software', icon: Code2 },
] as const;

const QUOTE_BUDGETS = [
  '$100 – $300',
  '$300 – $500',
  '$500 – $1,500',
  '$3,000+',
  'Not sure yet',
] as const;

export function Newsletter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<string>(QUOTE_SERVICES[0].label);
  const [budget, setBudget] = useState<string>(QUOTE_BUDGETS[1]);
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const inputBase =
    'w-full rounded-xl border border-slate-200/90 bg-background py-3 pr-4 text-sm text-foreground placeholder:text-slate-400 shadow-sm transition-all focus:border-[#4285F4] focus:outline-none focus:ring-4 focus:ring-[#4285F4]/15 dark:border-slate-700/70 dark:placeholder:text-slate-500 dark:focus:border-[#4285F4]';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && details.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 lg:py-28">
      <Aurora className="opacity-60" />
      <div className="relative z-10 mx-auto grid max-w-[1180px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-14">
        <div className="text-left">
          <AnimatedContent distance={18}>
            <ShinyText
              text="START A CONVERSATION"
              speed={4}
              className="text-xs font-bold uppercase tracking-[0.25em]"
            />
          </AnimatedContent>
          <h2 className="mt-3 text-3xl font-bold leading-[1.2] text-slate-900 dark:text-white sm:text-4xl lg:text-[46px]">
            <BlurText text="Let's Build Your" as="span" />{' '}
            <GradientText>Next Big Thing</GradientText>
          </h2>
          <AnimatedContent delay={0.14} distance={18}>
            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {LOREM}
            </p>
            <div className="mt-8 space-y-4">
              {[
                {
                  icon: Clock,
                  title: 'Fast Turnaround',
                  desc: 'Detailed scope & estimate delivered within 1 business day.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Transparent Pricing',
                  desc: 'Clear milestones, zero hidden fees, no obligation.',
                },
                {
                  icon: Sparkles,
                  title: 'Direct Senior Team',
                  desc: 'Talk directly with the engineers & strategists building your product.',
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-signature text-white shadow-md shadow-violet-900/25">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{title}</p>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedContent>
        </div>

        <AnimatedContent delay={0.18} distance={22} scale={0.98}>
          <StarBorder
            className="rounded-3xl shadow-2xl shadow-violet-950/10 dark:shadow-violet-950/60"
            innerClassName="rounded-3xl bg-gradient-to-b from-white via-[#F8FAFC] to-white p-6 text-left dark:from-[#0f1636] dark:via-[#0A0E27] dark:to-[#0A0E27] sm:p-8"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500 ring-1 ring-emerald-500/30">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-slate-900 dark:text-white">
                    Quote Request Received!
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Thanks, <span className="font-semibold text-slate-900 dark:text-white">{name}</span>!
                    We&apos;ve received your inquiry and will send a tailored proposal to{' '}
                    <span className="font-medium text-[#4285F4] dark:text-[#60a5fa]">{email}</span>{' '}
                    within one business day.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    <span className="rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1 text-xs font-medium text-[#4285F4] dark:border-violet-700/60 dark:bg-violet-950/60 dark:text-[#60a5fa]">
                      {service}
                    </span>
                    <span className="rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1 text-xs font-medium text-[#4285F4] dark:border-violet-700/60 dark:bg-violet-950/60 dark:text-[#60a5fa]">
                      Budget: {budget}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setDetails('');
                    }}
                    className="mt-7 rounded-full border border-violet-300 px-6 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-violet-50 dark:border-violet-700 dark:text-white dark:hover:bg-violet-900/40"
                  >
                    Submit Another Request
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-violet-200/70 pb-4 dark:border-violet-800/40">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        Request a Free Quote
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Tell us what you need and we&apos;ll craft a custom plan.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Replies in &lt;24h
                    </span>
                  </div>

                  <div>
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      What are you looking for? *
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {QUOTE_SERVICES.map(({ label, icon: Icon }) => {
                        const active = service === label;
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => setService(label)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
                              active
                                ? 'bg-signature text-white shadow-md shadow-violet-900/30'
                                : 'border border-slate-200/90 bg-card text-card-foreground hover:border-[#4285F4]/60 dark:border-slate-700/70 dark:hover:border-[#4285F4]/60'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                      >
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4285F4]/80 dark:text-[#60a5fa]" />
                        <input
                          id="quote-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="John Doe"
                          className={`${inputBase} pl-10`}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                      >
                        Work Email *
                      </label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4285F4]/80 dark:text-[#60a5fa]" />
                        <input
                          id="quote-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className={`${inputBase} pl-10`}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                      >
                        Phone / WhatsApp
                      </label>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4285F4]/80 dark:text-[#60a5fa]" />
                        <input
                          id="quote-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+880 1XXX-XXXXXX"
                          className={`${inputBase} pl-10`}
                        />
                      </div>
                    </div>

                    <div>
                      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                        Estimated Budget
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {QUOTE_BUDGETS.map((item) => {
                          const active = budget === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setBudget(item)}
                              className={`rounded-lg px-2.5 py-2 text-[11px] font-semibold transition-all ${
                                active
                                  ? 'bg-[#4285F4] text-white shadow-sm shadow-[#4285F4]/30'
                                  : 'border border-slate-200/90 bg-card text-slate-600 hover:border-[#4285F4]/60 dark:border-slate-700/70 dark:text-white dark:hover:border-[#4285F4]/60'
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-details"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="quote-details"
                      rows={3}
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Share your goals, timeline, store count, or key features you need..."
                      className={`${inputBase} resize-none px-4`}
                    />
                  </div>

                  <div className="flex flex-col items-center justify-between gap-3 pt-1 sm:flex-row">
                    <p className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <Lock className="h-3.5 w-3.5 text-[#4285F4]" />
                      100% confidential · Free custom estimate
                    </p>
                    <Magnet strength={0.2}>
                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-signature px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/35 transition-transform hover:scale-[1.03] sm:w-auto"
                      >
                        Get a Quote
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </Magnet>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </StarBorder>
        </AnimatedContent>
      </div>
    </section>
  );
}

const socials = [
  { icon: Facebook, label: 'Facebook' },
  { icon: Twitter, label: 'Twitter' },
  { icon: Instagram, label: 'Instagram' },
  { icon: Linkedin, label: 'LinkedIn' },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200/90 bg-[#F8FAFC] pt-16 dark:border-white/10 dark:bg-[#070a1c]">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 pb-14 sm:px-8 lg:grid-cols-3">
        <div>
          <FinteezyLogo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Web development, digital marketing and our own SolvrPOS software — one team, one
            invoice, one goal: your growth.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map(({ icon: Icon, label }) => (
              <Magnet key={label} strength={0.25}>
                <a
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-signature text-white shadow-md shadow-violet-950/20 dark:shadow-violet-950/50 transition-transform hover:scale-110"
                >
                  <Icon className="h-4 w-4" />
                </a>
              </Magnet>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Contact Us</h4>
          <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4285F4] dark:text-[#60a5fa]" />
              Dhaka, Bangladesh
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#4285F4] dark:text-[#60a5fa]" />
              Need help? Call us
            </p>
            <a
              href="tel:+8801785778309"
              className="text-signature block pl-6 text-lg font-bold transition-opacity hover:opacity-85"
            >
              +8801785778309
            </a>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-[#4285F4] dark:text-[#60a5fa]" />
              hello@tecsolvr.com
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Services</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
            {[
              'Google Ads Management',
              'Custom Software Development',
              'SolvrPOS Software',
              'ERP Suite',
              'SEO & Analytics',
            ].map((s) => (
              <li key={s}>
                <a href="#services" className="transition-colors hover:text-[#4285F4] dark:hover:text-[#60a5fa]">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-violet-200/80 py-6 text-center dark:border-violet-900/50">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Copyright © 2026 TecSolvr. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
