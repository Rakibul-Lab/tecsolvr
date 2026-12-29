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
      <div className="relative h-[430px] w-full sm:h-[470px]">
        <div className="glow-purple animate-glow absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2" />

        {/* POS terminal */}
        <div
          className="absolute left-0 top-10 w-[235px] sm:left-6 sm:w-[250px]"
          style={{ transform: 'rotate(-8deg)' }}
        >
          <div className="animate-float" style={{ animationDelay: '0.8s' }}>
            <div className="overflow-hidden rounded-2xl border border-violet-700/50 bg-gradient-to-br from-[#221533] via-[#1a1028] to-[#120a1e] p-4 shadow-2xl shadow-violet-950/60">
              <div className="flex items-center justify-between">
                <FinteezyLogo light />
                <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-semibold text-emerald-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Online
                </span>
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-wide text-white/50">Order #1042</p>
              <div className="mt-2 space-y-1.5">
                {[
                  ['Latte × 2', '$9.00'],
                  ['Croissant', '$4.50'],
                  ['Bagel', '$5.25'],
                ].map(([item, price]) => (
                  <div key={item} className="flex justify-between text-[11px]">
                    <span className="text-white/75">{item}</span>
                    <span className="font-semibold text-white">{price}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex justify-between border-t border-white/10 pt-2 text-[12px] font-bold">
                <span className="text-white">Total</span>
                <span className="text-[#f4846c]">$18.75</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[ShoppingCart, ScanLine, Receipt].map((Icon, i) => (
                  <span
                    key={i}
                    className="flex h-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-violet-800 text-white shadow-inner shadow-white/10"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                ))}
              </div>
              <div className="mt-3 rounded-xl bg-signature py-2 text-center text-[11px] font-semibold text-white shadow-md shadow-violet-950/50">
                Charge Card
              </div>
            </div>
          </div>
        </div>

        {/* Sales dashboard */}
        <div
          className="absolute right-0 top-0 w-[270px] sm:right-2 sm:w-[295px]"
          style={{ transform: 'rotate(6deg)' }}
        >
          <div className="animate-float">
            <div className="rounded-2xl border border-violet-700/50 bg-[#150c24]/95 p-4 shadow-2xl shadow-violet-950/60 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold text-white">Today&apos;s Sales</p>
                <Cloud className="h-3.5 w-3.5 text-violet-300" />
              </div>
              <p className="mt-2 text-2xl font-bold text-white">$4,238.90</p>
              <p className="text-[10px] font-medium text-emerald-400">▲ 18% vs yesterday</p>
              <svg viewBox="0 0 220 70" className="mt-2 w-full" aria-hidden>
                <defs>
                  <linearGradient id="posGraph" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#8b5cf6" />
                    <stop offset="1" stopColor="#f4846c" />
                  </linearGradient>
                </defs>
                <motion.polyline
                  points="0,55 30,48 60,52 90,30 120,36 150,18 180,26 220,10"
                  fill="none"
                  stroke="url(#posGraph)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
              <div className="mt-3 space-y-2">
                {[
                  ['In-store', '68%', '68%'],
                  ['Online', '32%', '32%'],
                ].map(([label, pct, width]) => (
                  <div key={label}>
                    <div className="flex justify-between text-[10px] text-white/60">
                      <span>{label}</span>
                      <span>{pct}</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-1.5 rounded-full bg-signature"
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
          className="animate-float absolute bottom-6 right-4 rounded-2xl border border-violet-600/50 bg-[#1a1028]/95 px-4 py-3 shadow-xl shadow-violet-950/60 backdrop-blur-md sm:right-10"
          style={{ animationDelay: '1.6s' }}
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-[#f4846c]">
              <Check className="h-4 w-4 text-white" strokeWidth={3} />
            </span>
            <div>
              <p className="text-[11px] font-semibold text-white">Payment received</p>
              <p className="text-[10px] text-white/60">$18.75 · Visa ···· 4560</p>
            </div>
          </div>
        </div>

        {/* Floating sync badge */}
        <div
          className="animate-float absolute bottom-16 left-2 rounded-2xl border border-violet-600/50 bg-[#1a1028]/95 px-4 py-3 shadow-xl shadow-violet-950/60 backdrop-blur-md sm:left-12"
          style={{ animationDelay: '2.4s' }}
        >
          <p className="text-[10px] text-white/60">Synced across</p>
          <p className="text-[12px] font-bold text-white">3 stores · 12 terminals</p>
        </div>
      </div>
    </TiltedCard>
  );
}
