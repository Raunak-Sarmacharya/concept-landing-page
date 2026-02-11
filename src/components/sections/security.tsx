"use client";

import { motion } from "motion/react";
import { Shield, Lock, Server, ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";

const badges = [
  {
    icon: Shield,
    title: "SOC 2 Type 1",
    subtitle: "Certified",
    href: "https://trust.verlo.finance/",
  },
  {
    icon: Lock,
    title: "256-bit Encryption",
    subtitle: "Data at rest & in transit",
  },
  {
    icon: Server,
    title: "Secure Infrastructure",
    subtitle: "Enterprise cloud hosting",
  },
];

export function Security() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <BlurFade delay={0.1} inView>
          <h2 className="text-4xl sm:text-5xl font-serif text-center mb-4">
            Enterprise-grade security
          </h2>
        </BlurFade>
        <BlurFade delay={0.2} inView>
          <p className="text-lg text-ink-soft/60 max-w-xl mx-auto text-center mb-16">
            Your client data deserves the highest level of protection. Verlo is
            built with security and compliance at its core.
          </p>
        </BlurFade>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {badges.map((badge, i) => {
            const content = (
              <>
                <div className="w-16 h-16 rounded-2xl bg-cream border border-ink/[0.06] flex items-center justify-center mx-auto mb-5 group-hover:bg-burnt/[0.04] transition-colors duration-300">
                  <badge.icon className="w-8 h-8 text-ink group-hover:text-burnt transition-colors duration-300" />
                </div>
                <p className="text-base font-semibold text-ink mb-1">
                  {badge.title}
                </p>
                <p className="text-sm text-ink-soft/50">{badge.subtitle}</p>
              </>
            );

            const cls = "block bg-card rounded-2xl p-8 text-center border border-ink/[0.05] group hover:border-burnt/20 hover:shadow-[0_0_40px_rgba(225,69,12,0.06)] transition-all duration-300";

            return (
              <motion.div
                key={badge.title}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.1 + i * 0.1,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {badge.href ? (
                  <a href={badge.href} target="_blank" rel="noopener noreferrer" className={cls}>
                    {content}
                  </a>
                ) : (
                  <div className={cls}>
                    {content}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <BlurFade delay={0.5} inView>
          <div className="mt-10 text-center">
            <a
              href="https://trust.verlo.finance/"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft/50 hover:text-burnt transition-colors group"
            >
              View our Trust Center
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
