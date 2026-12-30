'use client';

import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  User,
  Mail,
  Phone,
  Lock,
  Globe,
  Store,
  Layers,
  TrendingUp,
  Code2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Magnet, StarBorder } from '@/components/reactbits';

export const QUOTE_SERVICES = [
  { label: 'Web Development', icon: Globe },
  { label: 'SolvrPOS Software', icon: Store },
  { label: 'ERP Suite', icon: Layers },
  { label: 'Google Ads & Marketing', icon: TrendingUp },
  { label: 'Custom Software', icon: Code2 },
] as const;

export const QUOTE_BUDGETS = [
  '$100 – $300',
  '$300 – $500',
  '$500 – $1,500',
  '$3,000+',
  'Not sure yet',
] as const;

interface QuoteFormProps {
  defaultService?: string;
}

export function QuoteForm({ defaultService = QUOTE_SERVICES[0].label }: QuoteFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<string>(defaultService);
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
    <StarBorder
      className="rounded-3xl shadow-2xl shadow-slate-900/5 dark:shadow-black/50"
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
              <span className="rounded-full border border-[#4285F4]/30 bg-[#4285F4]/10 px-3.5 py-1 text-xs font-medium text-[#4285F4] dark:text-[#60a5fa]">
                {service}
              </span>
              <span className="rounded-full border border-[#4285F4]/30 bg-[#4285F4]/10 px-3.5 py-1 text-xs font-medium text-[#4285F4] dark:text-[#60a5fa]">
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
              className="mt-7 rounded-full border border-slate-300 px-6 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-white/5"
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
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-4 dark:border-white/10">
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
                          ? 'bg-signature text-white shadow-md shadow-[#4285F4]/25'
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
                            : 'border border-slate-200/90 bg-card text-slate-600 hover:border-[#4285F4]/60 dark:border-slate-700/70 dark:text-slate-300 dark:hover:border-[#4285F4]/60'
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
                <Lock className="h-3.5 w-3.5 text-[#4285F4] dark:text-[#60a5fa]" />
                100% confidential · Free custom estimate
              </p>
              <Magnet strength={0.2}>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-signature px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#4285F4]/30 transition-transform hover:scale-[1.03] sm:w-auto"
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
  );
}
