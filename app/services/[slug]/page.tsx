import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SERVICES_DATA, getServiceBySlug } from '@/lib/services-data';
import { Navbar } from '@/components/site/navbar';
import { Footer } from '@/components/site/sections-end';
import { QuoteForm } from '@/components/site/quote-form';
import { PortfolioGallery } from '@/components/site/portfolio-gallery';
import { ScrollProgressBar, ScrollTopButton } from '@/components/site/chrome';
import {
  AnimatedContent,
  BlurText,
  GradientText,
  Magnet,
  ShinyText,
  SpotlightCard,
  StarBorder,
  TiltedCard,
} from '@/components/reactbits';

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) return { title: 'Service Not Found — TecSolvr' };
  return {
    title: `${service.title} (${service.startingPrice}) — TecSolvr`,
    description: service.description,
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  return (
    <main className="relative min-h-screen overflow-x-clip">
      <ScrollProgressBar />
      <Navbar />

      {/* Service Hero & Deliverables */}
      <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div aria-hidden className="bg-tech-grid pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-card px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#4285F4] hover:text-[#4285F4] dark:border-white/10 dark:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Services
          </Link>

          <div className="mt-8 grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <ShinyText
                text={service.eyebrow}
                speed={3.5}
                className="text-xs font-bold uppercase tracking-[0.22em]"
              />
              <h1 className="mt-3 text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[54px]">
                <BlurText text={service.headline} as="span" />{' '}
                <GradientText>{service.highlight}</GradientText>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                {service.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Magnet strength={0.2}>
                  <a
                    href="#service-quote"
                    className="inline-flex items-center gap-2 rounded-full bg-signature px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#4285F4]/30 transition-transform hover:scale-[1.03]"
                  >
                    Get a Quote
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Magnet>
                <a
                  href="#service-pricing"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-card px-7 py-3.5 text-sm font-semibold text-slate-900 transition-colors hover:border-[#4285F4] hover:text-[#4285F4] dark:border-white/15 dark:text-white"
                >
                  View Pricing · {service.startingPrice}
                </a>
              </div>
            </div>

            <AnimatedContent delay={0.1} distance={20}>
              <SpotlightCard className="p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4285F4]">
                  What&apos;s Included
                </p>
                <ul className="mt-5 space-y-3">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#34A853]/15 text-[#34A853]">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* Service Pricing */}
      <section id="service-pricing" className="scroll-mt-24 py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <ShinyText
              text={`${service.title.toUpperCase()} PRICING`}
              speed={4}
              className="text-xs font-bold uppercase tracking-[0.25em]"
            />
            <h2 className="mt-2 text-3xl font-bold leading-[1.2] text-slate-900 dark:text-white sm:text-4xl">
              Transparent <GradientText>Plans &amp; Packages</GradientText>
            </h2>
          </div>

          <div
            className={`mt-10 grid grid-cols-1 gap-6 ${
              service.plans.length === 2 ? 'md:grid-cols-2' : 'lg:grid-cols-3'
            }`}
          >
            {service.plans.map((plan, i) => {
              const inner = (
                <div className="flex h-full flex-col p-7">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-lg font-bold text-slate-900 dark:text-white">
                      {plan.name}
                    </p>
                    {plan.featured && (
                      <span className="rounded-full bg-[#34A853]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#34A853]">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{plan.desc}</p>
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="text-4xl font-bold tabular-nums text-[#4285F4]">
                      {plan.price}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{plan.unit}</span>
                  </div>
                  <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#34A853]/15 text-[#34A853]">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    <a
                      href="#service-quote"
                      className={`block w-full rounded-full py-3 text-center text-sm font-semibold transition-all ${
                        plan.featured
                          ? 'bg-signature text-white shadow-md shadow-[#4285F4]/30 hover:scale-[1.02]'
                          : 'border border-slate-300 text-slate-900 hover:border-[#4285F4] hover:text-[#4285F4] dark:border-slate-700 dark:text-white dark:hover:border-[#4285F4]'
                      }`}
                    >
                      Choose {plan.name}
                    </a>
                  </div>
                </div>
              );

              return (
                <AnimatedContent key={plan.name} delay={i * 0.08} distance={22} className="h-full">
                  {plan.featured ? (
                    <StarBorder className="h-full" innerClassName="bg-card text-card-foreground h-full">
                      {inner}
                    </StarBorder>
                  ) : (
                    <SpotlightCard className="h-full">{inner}</SpotlightCard>
                  )}
                </AnimatedContent>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio & Case Studies */}
      {service.portfolio && service.portfolio.length > 0 && (
        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="max-w-2xl">
              <ShinyText
                text="PORTFOLIO & CASE STUDIES"
                speed={4}
                className="text-xs font-bold uppercase tracking-[0.25em]"
              />
              <h2 className="mt-2 text-3xl font-bold leading-[1.2] text-slate-900 dark:text-white sm:text-4xl">
                Proven <GradientText>{service.title}</GradientText> Results
              </h2>
            </div>

            <PortfolioGallery projects={service.portfolio} />
          </div>
        </section>
      )}

      {/* Specific Team Experts */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <ShinyText
              text="DEDICATED SPECIALISTS"
              speed={4}
              className="text-xs font-bold uppercase tracking-[0.25em]"
            />
            <h2 className="mt-2 text-3xl font-bold leading-[1.2] text-slate-900 dark:text-white sm:text-4xl">
              Your <GradientText>{service.title}</GradientText> Team
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {service.team.map((member, i) => (
              <AnimatedContent key={member.name} delay={i * 0.1} distance={22}>
                <TiltedCard maxTilt={4} scaleOnHover={1.01}>
                  <SpotlightCard className="overflow-hidden p-0">
                    <div className="grid items-center sm:grid-cols-[210px_1fr]">
                      <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100 dark:bg-[#0A0E27]">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="p-6">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${member.badgeColor}`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          {member.badge}
                        </span>
                        <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
                          {member.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold text-[#4285F4]">{member.role}</p>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {member.bio}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {member.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                            >
                              {skill}
                            </span>
                          ))}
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

      {/* Service Quote Form */}
      <section id="service-quote" className="scroll-mt-24 py-16 pb-24 lg:py-20 lg:pb-28">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <div className="mb-8 text-center">
            <ShinyText
              text="GET STARTED"
              speed={4}
              className="text-xs font-bold uppercase tracking-[0.25em]"
            />
            <h2 className="mt-2 text-3xl font-bold leading-[1.2] text-slate-900 dark:text-white sm:text-4xl">
              Request Your <GradientText>{service.title}</GradientText> Quote
            </h2>
          </div>
          <QuoteForm defaultService={service.quoteService} />
        </div>
      </section>

      <Footer />
      <ScrollTopButton />
    </main>
  );
}
