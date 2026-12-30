'use client';

import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Images, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ServicePortfolioItem } from '@/lib/services-data';
import { AnimatedContent, SpotlightCard } from '@/components/reactbits';

export function PortfolioGallery({
  projects,
}: {
  projects: readonly ServicePortfolioItem[];
}) {
  const [activeProject, setActiveProject] = useState<ServicePortfolioItem | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const openProject = (project: ServicePortfolioItem) => {
    setActiveProject(project);
    setSlideIdx(0);
  };

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
      if (e.key === 'ArrowRight') {
        setSlideIdx((i) => (i + 1) % activeProject.images.length);
      }
      if (e.key === 'ArrowLeft') {
        setSlideIdx((i) => (i - 1 + activeProject.images.length) % activeProject.images.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject]);

  return (
    <>
      <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
        {projects.map((project, i) => (
          <AnimatedContent key={project.title} delay={i * 0.08} distance={22} className="h-full">
            <div
              role="button"
              tabIndex={0}
              onClick={() => openProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openProject(project);
                }
              }}
              className="h-full cursor-pointer text-left"
            >
              <SpotlightCard className="group flex h-full flex-col overflow-hidden p-0">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200/80 bg-slate-100 p-2 dark:border-white/10 dark:bg-[#070a1c]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full rounded-lg object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-900/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    <Images className="h-3.5 w-3.5 text-[#60a5fa]" />
                    {project.images.length} Screenshots
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <span className="inline-flex w-fit rounded-full border border-[#4285F4]/25 bg-[#4285F4]/10 px-3 py-0.5 text-[11px] font-semibold text-[#4285F4] dark:text-[#60a5fa]">
                    {project.category}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-slate-900 transition-colors group-hover:text-[#4285F4] dark:text-white dark:group-hover:text-[#60a5fa]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>
                  {project.metrics && project.metrics.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="rounded-full border border-[#34A853]/30 bg-[#34A853]/10 px-3 py-1 text-xs font-semibold text-[#15803d] dark:text-[#34A853]"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-auto flex items-center justify-end pt-5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4285F4] dark:text-[#60a5fa]">
                      View Case Study &amp; Screenshots
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </AnimatedContent>
        ))}
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-200/20 bg-card text-card-foreground shadow-2xl"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200/80 bg-card/95 px-6 py-4 backdrop-blur-md dark:border-white/10">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#4285F4]">
                    {activeProject.category}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close gallery"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-background text-slate-700 transition-colors hover:border-[#4285F4] hover:text-[#4285F4] dark:border-white/15 dark:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6">
                <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 p-2 dark:border-white/10 dark:bg-[#070a1c]">
                  <img
                    src={activeProject.images[slideIdx]}
                    alt={`${activeProject.title} screenshot ${slideIdx + 1}`}
                    className="h-full w-full rounded-lg object-contain"
                  />

                  {activeProject.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx(
                            (i) => (i - 1 + activeProject.images.length) % activeProject.images.length
                          )
                        }
                        aria-label="Previous screenshot"
                        className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900/75 text-white backdrop-blur-md transition-transform hover:scale-105"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx((i) => (i + 1) % activeProject.images.length)
                        }
                        aria-label="Next screenshot"
                        className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900/75 text-white backdrop-blur-md transition-transform hover:scale-105"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                      <span className="absolute bottom-3 right-3 rounded-full bg-slate-900/75 px-3 py-1 text-xs font-semibold text-white">
                        {slideIdx + 1} / {activeProject.images.length}
                      </span>
                    </>
                  )}
                </div>

                {activeProject.images.length > 1 && (
                  <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                    {activeProject.images.map((img, idx) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 bg-slate-100 transition-all dark:bg-[#070a1c] ${
                          idx === slideIdx
                            ? 'border-[#4285F4] ring-2 ring-[#4285F4]/30'
                            : 'border-transparent opacity-65 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-6">
                  <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {activeProject.fullDescription}
                  </p>
                  {activeProject.metrics && activeProject.metrics.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {activeProject.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="rounded-full border border-[#34A853]/30 bg-[#34A853]/10 px-3 py-1 text-xs font-semibold text-[#15803d] dark:text-[#34A853]"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-6 flex justify-end border-t border-slate-200/80 pt-5 dark:border-white/10">
                    <a
                      href="#service-quote"
                      onClick={() => setActiveProject(null)}
                      className="inline-flex items-center gap-2 rounded-full bg-signature px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#4285F4]/30 transition-transform hover:scale-105"
                    >
                      Request Similar Results
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
