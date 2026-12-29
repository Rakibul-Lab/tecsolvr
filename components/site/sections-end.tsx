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
      <div className="glow-purple absolute -right-40 bottom-0 h-[400px] w-[400px] opacity-30" />
      <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <AnimatedContent distance={18}>
            <ShinyText
              text="QUESTIONS & ANSWERS"
              speed={4}
              className="text-xs font-bold uppercase tracking-[0.25em]"
            />
          </AnimatedContent>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[46px]">
            <BlurText text="Frequently Asked" as="span" />
            <br />
            <GradientText>Questions</GradientText>
          </h2>
          <AnimatedContent delay={0.18} distance={18}>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 dark:text-white/75">{LOREM}</p>
          </AnimatedContent>

          <div className="mt-8 space-y-3.5">
            {items.map((item, i) => {
              const isOpen = open === i;
              return (
                <AnimatedContent key={item.q} delay={i * 0.06} distance={16}>
                  <div className="overflow-hidden rounded-xl border border-violet-200/80 bg-white/85 shadow-sm dark:border-violet-800/40 dark:bg-[#120a1e]/80">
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
                        <Plus className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-300" />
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
                          <p className="border-t border-violet-200/70 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-violet-800/40 dark:text-white/75">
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
          <StarBorder innerClassName="bg-gradient-to-b from-violet-50 via-white to-violet-50/80 dark:from-[#241537] dark:via-[#170e26] dark:to-[#0d0718] p-9">
            <div className="relative">
              <ShinyText
                text="FREE CONSULTATION"
                speed={4}
                className="text-xs font-bold uppercase tracking-[0.25em]"
              />
              <h3 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                See SolvrPOS running on your own products.
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-white/75">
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
                    <span className="text-sm text-slate-700 dark:text-white/85">{line}</span>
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

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <section id="contact" className="relative overflow-hidden py-24 lg:py-28">
      <Aurora className="opacity-60" />
      <div className="relative z-10 mx-auto max-w-[740px] px-5 text-center sm:px-8">
        <AnimatedContent distance={18}>
          <ShinyText
            text="START A CONVERSATION"
            speed={4}
            className="text-xs font-bold uppercase tracking-[0.25em]"
          />
        </AnimatedContent>
        <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl lg:text-[48px]">
          <BlurText text="Let's Build Your" as="span" />{' '}
          <GradientText>Next Big Thing</GradientText>
        </h2>
        <AnimatedContent delay={0.18} distance={18}>
          <p className="mx-auto mt-4 max-w-lg text-base text-slate-600 dark:text-white/75">{LOREM}</p>
          <form
            className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setSubscribed(true);
            }}
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Your Work Email"
              className="h-13 flex-1 rounded-full border border-violet-300 bg-white/90 px-6 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 backdrop-blur-md focus:border-violet-500 focus:outline-none dark:border-violet-700/70 dark:bg-[#120a1e]/90 dark:text-white dark:placeholder:text-white/40 dark:focus:border-violet-400"
            />
            <Magnet strength={0.2}>
              <button
                type="submit"
                className="h-13 w-full rounded-full bg-signature px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-violet-900/40 transition-transform hover:scale-105 sm:w-auto"
              >
                Get a Quote
              </button>
            </Magnet>
          </form>
        </AnimatedContent>
        <AnimatePresence>
          {subscribed && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-emerald-400"
            >
              <CheckCircle2 className="h-4 w-4" />
              Thanks! We&apos;ll reach out within one business day.
            </motion.p>
          )}
        </AnimatePresence>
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
    <footer className="border-t border-violet-200/80 bg-violet-50/70 pt-16 dark:border-violet-900/50 dark:bg-[#04010c]">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 pb-14 sm:px-8 lg:grid-cols-3">
        <div>
          <FinteezyLogo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-white/65">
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
          <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-white/75">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-300" />
              120 Genève NR21, West Lancashire, England
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-300" />
              Need help? Call us
            </p>
            <p className="text-signature pl-6 text-lg font-bold">(+122) 34 5678 9100</p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-300" />
              hello@tecsolvr.com
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Services</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-white/75">
            {[
              'Google Ads Management',
              'Custom Software Development',
              'SolvrPOS Software',
              'ERP Suite',
              'SEO & Analytics',
            ].map((s) => (
              <li key={s}>
                <a href="#services" className="transition-colors hover:text-violet-700 dark:hover:text-violet-300">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-violet-200/80 py-6 text-center dark:border-violet-900/50">
        <p className="text-xs text-slate-500 dark:text-white/50">
          Copyright © 2026 TecSolvr. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
