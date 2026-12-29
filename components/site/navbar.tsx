'use client';

import { useEffect, useState } from 'react';
import { Menu, X, ChevronDown, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { Magnet } from '@/components/reactbits';

const links = [
  { label: 'Home', href: '#home', active: true },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Solutions', href: '#solutions', dropdown: true },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

const solutionItems = [
  { label: 'Google Ads Management', desc: 'Certified search & shopping ROI', href: '#marketing' },
  { label: 'Custom Software', desc: 'Bespoke web apps & portals', href: '#services' },
  { label: 'SolvrPOS', desc: 'In-house retail point-of-sale', href: '#solutions' },
  { label: 'ERP Suite', desc: 'Inventory, HR, payroll & finance', href: '#solutions' },
];

function LogoMark() {
  return (
    <a href="#home" className="group flex items-center gap-2.5 select-none">
      <svg
        width="32"
        height="32"
        viewBox="0 0 34 34"
        fill="none"
        aria-hidden
        className="transition-transform duration-300 group-hover:scale-105"
      >
        <path d="M4 4h20l-5 8H4z" fill="#4C1D95" />
        <path d="M9 14h21l-5 8H9z" fill="#6D28D9" />
        <path d="M7 24h17l-5 8H7z" fill="#8B5CF6" />
      </svg>
      <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
        Tec<span className="text-signature">Solvr</span>
      </span>
    </a>
  );
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted ? resolvedTheme === 'dark' : true;

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-300/80 bg-white/80 text-slate-700 shadow-sm backdrop-blur-md transition-all hover:border-violet-500 hover:text-violet-700 dark:border-violet-700/60 dark:bg-violet-950/40 dark:text-violet-200 dark:hover:border-violet-400 dark:hover:text-white"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-violet-200/70 bg-white/85 shadow-lg shadow-violet-950/5 backdrop-blur-xl dark:border-violet-800/35 dark:bg-[#060212]/85 dark:shadow-xl dark:shadow-violet-950/30'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[78px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
        <LogoMark />

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li
              key={l.label}
              className="relative"
              onMouseEnter={() => l.dropdown && setDropdownOpen(true)}
              onMouseLeave={() => l.dropdown && setDropdownOpen(false)}
            >
              <a
                href={l.href}
                className={`group relative flex items-center gap-1 py-2 text-sm font-medium transition-colors ${
                  l.active
                    ? 'text-violet-700 dark:text-violet-300'
                    : 'text-slate-700 hover:text-violet-700 dark:text-white/85 dark:hover:text-white'
                }`}
              >
                {l.label}
                {l.dropdown && (
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      dropdownOpen ? 'rotate-180 text-violet-600 dark:text-violet-300' : ''
                    }`}
                  />
                )}
                <span className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-violet-500 to-[#f4846c] transition-transform duration-300 group-hover:scale-x-100" />
              </a>

              {l.dropdown && (
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-2"
                    >
                      <ul className="rounded-2xl border border-violet-200 bg-white/95 p-2 shadow-2xl shadow-violet-950/10 backdrop-blur-xl dark:border-violet-700/40 dark:bg-[#0b061a]/95 dark:shadow-violet-950/60">
                        {solutionItems.map((item) => (
                          <li key={item.label}>
                            <a
                              href={item.href}
                              onClick={() => setDropdownOpen(false)}
                              className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-violet-50 dark:hover:bg-violet-900/35"
                            >
                              <p className="text-[13px] font-semibold text-slate-900 dark:text-white">
                                {item.label}
                              </p>
                              <p className="text-[11px] text-slate-500 dark:text-white/55">
                                {item.desc}
                              </p>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Magnet strength={0.2}>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-signature px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-900/30 transition-all hover:scale-105 hover:shadow-lg hover:shadow-violet-700/40"
            >
              Get a Quote
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Magnet>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            className="rounded-lg border border-violet-300/70 bg-white/80 p-2 text-slate-900 dark:border-violet-800/40 dark:bg-violet-950/40 dark:text-white"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-violet-200/70 bg-white/95 backdrop-blur-xl dark:border-violet-900/40 dark:bg-[#060212]/95 lg:hidden"
          >
            <ul className="flex flex-col gap-3 px-6 py-6">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`block py-1 text-sm font-medium ${
                      l.active
                        ? 'text-violet-700 dark:text-violet-300'
                        : 'text-slate-700 dark:text-white/80'
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-signature px-6 py-2.5 text-[13px] font-semibold text-white"
                >
                  Get a Quote
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
