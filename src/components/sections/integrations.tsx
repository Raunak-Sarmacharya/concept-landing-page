"use client";

import { Marquee } from "@/components/ui/marquee";
import { BlurFade } from "@/components/ui/blur-fade";

const logos = [
  { src: "https://verlo.finance/images/Fidelity-Logo.png", alt: "Fidelity", h: "h-8" },
  { src: "https://verlo.finance/images/Charles_Schwab_Corporation_logo.png", alt: "Schwab", h: "h-7" },
  { src: "https://verlo.finance/images/Salesforce.com_logo.svg.png", alt: "Salesforce", h: "h-8" },
  { src: "https://verlo.finance/images/redtail-logo-1.svg", alt: "Redtail", h: "h-6" },
  { src: "https://verlo.finance/images/wealthbox-logo-padded.webp", alt: "Wealthbox", h: "h-6" },
  { src: "https://verlo.finance/images/zoom.png", alt: "Zoom", h: "h-7" },
  { src: "https://verlo.finance/images/teams.webp", alt: "Teams", h: "h-7" },
  { src: "https://verlo.finance/images/logo_meet_2020q4_color_2x_web_96dp%20(1).png", alt: "Google Meet", h: "h-7" },
];

function LogoCard({ src, alt, h }: { src: string; alt: string; h: string }) {
  return (
    <div className="bg-card rounded-2xl px-10 py-6 flex items-center justify-center border border-ink/[0.04] min-w-[180px] h-[90px] hover:border-burnt/10 transition-all duration-300 group">
      <img
        src={src}
        alt={alt}
        className={`${h} w-auto object-contain grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300`}
      />
    </div>
  );
}

export function Integrations() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 mb-14">
        <BlurFade delay={0.1} inView>
          <h2 className="text-4xl sm:text-5xl font-serif text-center mb-4">
            Connects to your entire tech stack
          </h2>
        </BlurFade>
        <BlurFade delay={0.2} inView>
          <p className="text-lg text-ink-soft/60 max-w-xl mx-auto text-center">
            Integrations with custodians, CRMs, document storage, and meeting
            platforms.
          </p>
        </BlurFade>
      </div>

      <BlurFade delay={0.3} inView>
        <Marquee pauseOnHover className="[--duration:35s] [--gap:1.5rem]">
          {logos.map((logo) => (
            <LogoCard key={logo.alt} {...logo} />
          ))}
        </Marquee>
      </BlurFade>

      <p className="text-center text-ink-soft/25 text-sm mt-8">
        + 800 more custodians, SharePoint, Dropbox, and more
      </p>
    </section>
  );
}
