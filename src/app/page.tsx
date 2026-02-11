import { SmoothScroll } from "@/components/smooth-scroll";
import { ScrollProgress } from "@/components/scroll-progress";
import { AnimationGate } from "@/context/animation-gate";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { StatCallout } from "@/components/sections/stat-callout";
import { Features } from "@/components/sections/features";
import { Comparison } from "@/components/sections/comparison";
import { Integrations } from "@/components/sections/integrations";
import { Security } from "@/components/sections/security";
import { CTA } from "@/components/sections/cta";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <AnimationGate>
    <SmoothScroll>
      <ScrollProgress />
      <Navbar />

      {/* Fixed CTA layer — always present, sits behind content */}
      <div className="fixed inset-0 z-0 flex flex-col">
        <CTA />
        <Footer />
      </div>

      {/* Content wrapper — solid bg, higher z-index, scrolls OVER the CTA */}
      <div
        className="relative z-10 bg-cream rounded-b-[2.5rem]"
        style={{
          boxShadow: "0 50px 100px -10px rgba(26, 26, 24, 0.12)",
        }}
      >
        <main>
          <Hero />
          <StatCallout />
          <Features />
          {/* Divider */}
          <div className="max-w-5xl mx-auto px-6 md:px-10 lg:px-16">
            <div className="h-px bg-ink/[0.06]" />
          </div>
          <Comparison />
          {/* Divider */}
          <div className="max-w-5xl mx-auto px-6 md:px-10 lg:px-16">
            <div className="h-px bg-ink/[0.06]" />
          </div>
          <Integrations />
          {/* Divider */}
          <div className="max-w-5xl mx-auto px-6 md:px-10 lg:px-16">
            <div className="h-px bg-ink/[0.06]" />
          </div>
          <Security />
          {/* Extra padding so rounded bottom edge is visible */}
          <div className="h-10" aria-hidden="true" />
        </main>
      </div>

      {/* Spacer — scroll room to reveal the fixed CTA behind */}
      <div className="relative z-0 h-[100lvh] pointer-events-none" aria-hidden="true" />
    </SmoothScroll>
    </AnimationGate>
  );
}
