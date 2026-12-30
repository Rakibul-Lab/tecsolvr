import { Navbar } from '@/components/site/navbar';
import { Hero, StatsBar } from '@/components/site/hero';
import { Partners, Services, TeamExperts, PosSection } from '@/components/site/sections-top';
import { MarketingSection, SocialAdsSection, WebDevSection, ProcessBanner } from '@/components/site/sections-mid';
import { Testimonials, Pricing, Blog } from '@/components/site/sections-lower';
import { Faq, Newsletter, Footer } from '@/components/site/sections-end';
import { Preloader } from '@/components/site/preloader';
import {
  ScrollProgressBar,
  ScrollTopButton,
} from '@/components/site/chrome';
import { ClickSpark } from '@/components/reactbits';

function Divider() {
  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
      <div className="h-px bg-gradient-to-r from-transparent via-violet-300/60 to-transparent dark:via-violet-700/40" />
    </div>
  );
}

export default function Home() {
  return (
    <ClickSpark sparkColor="#a78bfa" sparkSize={9} sparkRadius={18} sparkCount={8}>
      <main className="relative min-h-screen overflow-x-clip">
        <Preloader />
        <ScrollProgressBar />
        <Navbar />
        <Hero />
        <StatsBar />
        <Partners />
        <Divider />
        <Services />
        <Divider />
        <TeamExperts />
        <Divider />
        <PosSection />
        <ProcessBanner />
        <MarketingSection />
        <Divider />
        <SocialAdsSection />
        <Divider />
        <WebDevSection />
        <Divider />
        <Testimonials />
        <Divider />
        <Pricing />
        <Blog />
        <Divider />
        <Faq />
        <Newsletter />
        <Footer />
        <ScrollTopButton />
      </main>
    </ClickSpark>
  );
}
