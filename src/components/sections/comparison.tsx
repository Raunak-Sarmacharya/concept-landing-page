"use client";

import { motion } from "motion/react";
import { X, Check } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";

const genericItems = [
  "No access to your client data",
  "Manual copy-paste from custodians, CRM, documents",
  "Generic responses, no advisor workflows",
  "No client intake or onboarding tools",
  "Not built for compliance",
];

const verloItems = [
  "Chat over all your client data instantly",
  "Connected to custodians, CRM, and documents",
  "Advisor skills: tax letters, year-end reports, RMDs",
  "Built-in meeting notetaker and client intake",
  "SOC 2 certified, enterprise-grade security",
];

export function Comparison() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <BlurFade delay={0.1} inView>
          <h2 className="text-4xl sm:text-5xl font-serif text-center mb-16">
            Why not just use ChatGPT?
          </h2>
        </BlurFade>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Generic AI */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="bg-card/50 rounded-2xl p-8 border border-ink/[0.06] relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-ink/10" />
            <p className="text-[0.7rem] tracking-[0.12em] uppercase font-semibold text-ink-soft/40 mb-2">
              Generic AI
            </p>
            <p className="text-lg font-semibold text-ink/40 mb-8">
              ChatGPT, Microsoft Copilot
            </p>
            <div className="space-y-4">
              {genericItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-ink/[0.04] flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3 h-3 text-ink/20" />
                  </div>
                  <span className="text-sm text-ink/35">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Verlo */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="bg-card rounded-2xl p-8 border border-burnt/20 relative overflow-hidden shadow-[0_4px_40px_rgba(225,69,12,0.06)]"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-burnt to-burnt-light" />
            <p className="text-[0.7rem] tracking-[0.12em] uppercase font-semibold text-burnt mb-2">
              Purpose-built for advisors
            </p>
            <div className="mb-8">
              <img
                src="https://verlo.finance/images/verlo-logo.png"
                alt="Verlo"
                className="h-5 w-auto object-contain"
              />
            </div>
            <div className="space-y-4">
              {verloItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-burnt/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-burnt" />
                  </div>
                  <span className="text-sm text-ink font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
