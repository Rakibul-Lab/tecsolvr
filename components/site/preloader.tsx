'use client';

import { usePreloader } from '@/lib/hooks';
import { ShinyText } from '@/components/reactbits';

export function Preloader() {
  const done = usePreloader();
  return (
    <div className={`preloader ${done ? 'preloader-done' : ''}`} aria-hidden>
      <div className="flex flex-col items-center gap-5">
        <div className="relative flex h-14 w-14 items-center justify-center">
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-violet-500/20 border-t-violet-400 border-r-[#f4846c]" />
          <svg width="26" height="26" viewBox="0 0 34 34" fill="none" aria-hidden>
            <path d="M4 4h20l-5 8H4z" fill="#6D28D9" />
            <path d="M9 14h21l-5 8H9z" fill="#8B5CF6" />
            <path d="M7 24h17l-5 8H7z" fill="#f4846c" />
          </svg>
        </div>
        <ShinyText
          text="TECSOLVR"
          speed={2.8}
          className="text-xs font-bold tracking-[0.4em]"
        />
      </div>
    </div>
  );
}
