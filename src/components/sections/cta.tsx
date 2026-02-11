"use client";

import { ArrowRight } from "lucide-react";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { Particles } from "@/components/ui/particles";

export function CTA() {
  return (
    <section className="flex-1 flex flex-col relative overflow-hidden">
      {/* Trees background image with dark overlay — brand identity from verlo.finance */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `
            linear-gradient(to bottom, #1A1A18 0%, rgba(26,26,24,0.7) 40%, rgba(26,26,24,0.5) 70%, #1A1A18 100%),
            url('https://verlo.finance/images/trees.png')
          `,
        }}
      />

      {/* Subtle particle effect — cream colored for dark bg */}
      <Particles
        className="absolute inset-0"
        quantity={30}
        color="#EEEAE4"
        ease={80}
        size={0.3}
        staticity={60}
      />

      {/* CTA content — centered vertically */}
      <div className="relative flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto px-6 md:px-10 lg:px-16 text-center">
        <div className="w-12 h-[2px] bg-burnt mx-auto mb-8" />

        <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-serif leading-[1.05] tracking-[-0.02em] mb-8 text-cream">
          Stop digging.
          <br />
          <span className="italic text-burnt">Start answering.</span>
        </h2>

        <p className="text-xl text-cream/60 mb-12 max-w-lg mx-auto leading-relaxed">
          Join wealth management firms who answer client questions in seconds,
          not hours.
        </p>

        <a href="/early-access">
          <ShimmerButton
            className="shadow-xl mx-auto"
            shimmerColor="rgba(238, 234, 228, 0.3)"
            shimmerSize="0.1em"
            background="var(--burnt)"
          >
            <span className="flex items-center gap-2.5 text-cream text-base font-semibold px-3 py-1">
              Get Early Access
              <ArrowRight className="w-4 h-4" />
            </span>
          </ShimmerButton>
        </a>
      </div>
    </section>
  );
}
