'use client';

import {
  ShoppingCart,
  ScanLine,
  Receipt,
  Check,
  Cloud,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { TiltedCard } from '@/components/reactbits';

export function FinteezyLogo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-1.5 select-none">
      <svg width="20" height="20" viewBox="0 0 34 34" fill="none" aria-hidden>
        <path d="M4 4h20l-5 8H4z" fill="#4C1D95" />
        <path d="M9 14h21l-5 8H9z" fill="#6D28D9" />
        <path d="M7 24h17l-5 8H7z" fill="#8B5CF6" />
      </svg>
      <span
        className={`text-sm font-bold ${
          light ? 'text-white' : 'text-slate-900 dark:text-white'
        }`}
      >
        TecSolvr
      </span>
    </span>
  );
}

/** In-house POS terminal + live sales dashboard with React Bits 3D TiltedCard & motion telemetry. */
export function PosVisual() {
  return (
    <TiltedCard maxTilt={7} scaleOnHover={1.015}>
      <div className="relative h-[380px] w-full sm:h-[470px]">

        {/* POS terminal */}
        <div
          className="absolute left-0 top-8 w-[195px] sm:left-4 sm:top-10 sm:w-[255px]"
          style={{ transform: 'rotate(-4deg)' }}
        >
          <div className="animate-float" style={{ animationDelay: '0.8s' }}>
            <div className="overflow-hidden rounded-2xl border border-[#4285F4]/40 bg-gradient-to-br from-[#0f1636] via-[#0A0E27] to-[#070a1c] p-4 shadow-2xl shadow-slate-950/60 ring-1 ring-inset ring-white/10">
              <div className="flex items-center justify-between">
                <FinteezyLogo light />
                <span className="flex items-center gap-1.5 rounded-full bg-[#34A853]/15 px-2.5 py-0.5 text-[9px] font-semibold text-[#34A853]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34A853]" />
                  Online
                </span>
              </div>
              <p className="mt-3 text-[10px] font-medium uppercase tracking-wider text-slate-400">
                Order #1042
              </p>
              <div className="mt-2 space-y-1.5">
                {[
                  ['Latte × 2', '$9.00'],
                  ['Croissant', '$4.50'],
                  ['Bagel', '$5.25'],
                ].map(([item, price]) => (
                  <div key={item} className="flex justify-between text-[11px]">
                    <span className="text-slate-300">{item}</span>
                    <span className="font-semibold text-white">{price}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex justify-between border-t border-white/10 pt-2.5 text-[12px] font-bold">
                <span className="text-white">Total</span>
                <span className="text-[#34A853]">$18.75</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { Icon: ShoppingCart, cls: 'border-[#4285F4]/35 bg-[#4285F4]/15 text-[#60a5fa]' },
                  { Icon: ScanLine, cls: 'border-[#FBBC05]/35 bg-[#FBBC05]/15 text-[#FBBC05]' },
                  { Icon: Receipt, cls: 'border-[#34A853]/35 bg-[#34A853]/15 text-[#34A853]' },
                ].map(({ Icon, cls }, i) => (
                  <span
                    key={i}
                    className={`flex h-9 items-center justify-center rounded-xl border ${cls}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                ))}
              </div>
              <div className="mt-3 rounded-xl bg-signature py-2.5 text-center text-[11px] font-semibold text-white shadow-md shadow-[#4285F4]/30">
                Charge Card
              </div>
            </div>
          </div>
        </div>

        {/* Sales dashboard */}
        <div
          className="absolute right-0 top-0 w-[215px] sm:right-2 sm:top-2 sm:w-[300px]"
          style={{ transform: 'rotate(3deg)' }}
        >
          <div className="animate-float">
            <div className="rounded-2xl border border-[#4285F4]/40 bg-gradient-to-br from-[#0f1636]/95 via-[#0A0E27]/95 to-[#070a1c]/95 p-5 shadow-2xl shadow-slate-950/60 ring-1 ring-inset ring-white/10 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold text-white">Today&apos;s Sales</p>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full bg-[#FBBC05]/15 px-2 py-0.5 text-[9px] font-semibold text-[#FBBC05]">
                    4.8x ROAS
                  </span>
                  <span className="flex items-center gap-1 rounded-full bg-[#4285F4]/15 px-2 py-0.5 text-[9px] font-semibold text-[#60a5fa]">
                    <Cloud className="h-3 w-3" />
                    Live
                  </span>
                </div>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight tabular-nums text-white">$4,238.90</p>
              <p className="mt-0.5 text-[10px] font-semibold text-[#34A853]">▲ 18.4% vs yesterday</p>
              <svg viewBox="0 0 220 72" className="mt-2 w-full overflow-visible" aria-hidden>
                <defs>
                  <linearGradient id="posGraph" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#4285F4" />
                    <stop offset="100%" stopColor="#34A853" />
                  </linearGradient>
                  <linearGradient id="posArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4285F4" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#4285F4" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,56 C25,52 45,42 70,46 C95,50 115,28 145,30 C175,32 195,14 220,10 L220,72 L0,72 Z"
                  fill="url(#posArea)"
                />
                <motion.path
                  d="M0,56 C25,52 45,42 70,46 C95,50 115,28 145,30 C175,32 195,14 220,10"
                  fill="none"
                  stroke="url(#posGraph)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                />
                <circle cx="220" cy="10" r="3.5" fill="#34A853" />
                <circle cx="220" cy="10" r="7" fill="#34A853" fillOpacity="0.25" />
              </svg>
              <div className="mt-3 space-y-2">
                {[
                  ['In-store POS', '68%', '68%', 'bg-[#4285F4]'],
                  ['Online & Ads', '32%', '32%', 'bg-[#34A853]'],
                ].map(([label, pct, width, barClass]) => (
                  <div key={label}>
                    <div className="flex justify-between text-[10px] text-slate-300">
                      <span>{label}</span>
                      <span className="font-semibold text-white">{pct}</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className={`h-1.5 rounded-full ${barClass}`}
                        initial={{ width: 0 }}
                        whileInView={{ width }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Floating payment notification */}
        <div
          className="animate-float absolute bottom-6 right-4 rounded-2xl border border-[#34A853]/35 bg-[#0A0E27]/95 px-4 py-3 shadow-xl shadow-slate-950/60 ring-1 ring-inset ring-white/10 backdrop-blur-xl sm:right-10"
          style={{ animationDelay: '1.6s' }}
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#34A853] shadow-sm shadow-[#34A853]/40">
              <Check className="h-4 w-4 text-white" strokeWidth={3} />
            </span>
            <div>
              <p className="text-[11px] font-semibold text-white">Payment received</p>
              <p className="text-[10px] tabular-nums text-slate-300">$18.75 · Visa ···· 4560</p>
            </div>
          </div>
        </div>

        {/* Floating sync badge */}
        <div
          className="animate-float absolute bottom-16 left-2 rounded-2xl border border-[#4285F4]/35 bg-[#0A0E27]/95 px-4 py-3 shadow-xl shadow-slate-950/60 ring-1 ring-inset ring-white/10 backdrop-blur-xl sm:left-12"
          style={{ animationDelay: '2.4s' }}
        >
          <p className="text-[10px] text-slate-400">Synced across</p>
          <p className="text-[12px] font-bold tabular-nums text-white">3 stores · 12 terminals</p>
        </div>
      </div>
    </TiltedCard>
  );
}
