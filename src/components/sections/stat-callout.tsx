"use client";

import { NumberTicker } from "@/components/ui/number-ticker";
import { BlurFade } from "@/components/ui/blur-fade";

export function StatCallout() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-ink">
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(238,234,228,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(238,234,228,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-6 md:px-10 lg:px-16 text-center">
        <BlurFade delay={0.1} inView>
          <div className="inline-flex items-baseline gap-1 mb-5">
            <span className="text-[6rem] md:text-[8rem] lg:text-[10rem] font-serif text-cream leading-none tabular-nums">
              <NumberTicker
                value={20}
                className="text-cream font-serif"
              />
            </span>
            <span className="text-[3rem] md:text-[4rem] lg:text-[5rem] font-serif text-burnt">
              %
            </span>
          </div>
        </BlurFade>

        <BlurFade delay={0.25} inView>
          <p className="text-xl md:text-2xl text-cream/70 leading-relaxed max-w-2xl mx-auto">
            of advisor time is spent with clients.
            <br />
            <span className="text-cream/35">
              The other 80% disappears into admin, prep, and compliance.
            </span>
          </p>
        </BlurFade>

        <BlurFade delay={0.4} inView>
          <a
            href="https://www.kitces.com/blog/how-do-financial-advisors-spend-time-research-study-productivity-capacity-efficiency/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 text-sm text-cream/25 hover:text-cream/50 transition-colors"
          >
            <span>Kitces Research</span>
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </a>
        </BlurFade>
      </div>
    </section>
  );
}
