"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Link2, MessageSquare, Mic, UserPlus, Check } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";

function FeatureCard({
  step,
  icon: Icon,
  title,
  description,
  children,
  reverse = false,
}: {
  step: string;
  icon: React.ElementType;
  title: string;
  description: string;
  children: React.ReactNode;
  reverse?: boolean;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div
          className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
            reverse ? "direction-rtl" : ""
          }`}
          style={{ direction: reverse ? "rtl" : "ltr" }}
        >
          <div style={{ direction: "ltr" }}>
            <BlurFade delay={0.1} inView>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-burnt/[0.07] flex items-center justify-center">
                  <Icon className="w-5 h-5 text-burnt" />
                </div>
                <span className="text-[0.7rem] tracking-[0.12em] uppercase font-semibold text-ink-soft/40">
                  {step}
                </span>
              </div>
            </BlurFade>

            <BlurFade delay={0.2} inView>
              <h3 className="text-3xl sm:text-4xl font-serif mb-4">{title}</h3>
            </BlurFade>

            <BlurFade delay={0.3} inView>
              <p className="text-lg text-ink-soft/70 leading-relaxed">
                {description}
              </p>
            </BlurFade>
          </div>

          <motion.div
            style={{ direction: "ltr" }}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        </div>
      </div>

      {/* Section divider */}
      <div className="max-w-xs mx-auto mt-16 md:mt-24 h-px bg-gradient-to-r from-transparent via-ink/[0.07] to-transparent" />
    </div>
  );
}

function ConnectDataDemo() {
  const sources = [
    { name: "Custodian", icon: "🏦" },
    { name: "CRM", icon: "👥" },
    { name: "Documents", icon: "📄" },
  ];

  return (
    <div className="relative bg-card rounded-2xl p-6 md:p-8 shadow-[0_2px_40px_rgba(26,26,24,0.06)] border border-ink/[0.05]">
      <div className="flex items-center justify-between mb-6">
        <h4 className="text-sm font-semibold text-ink">Connected Sources</h4>
        <span className="text-xs text-green-600 font-medium bg-green-50 px-2.5 py-1 rounded-full">
          All synced
        </span>
      </div>
      <div className="space-y-3">
        {sources.map((source, i) => (
          <motion.div
            key={source.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
            className="flex items-center justify-between p-3.5 rounded-xl bg-cream/50 border border-ink/[0.04] hover:border-burnt/10 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-card flex items-center justify-center shadow-sm text-sm">
                {source.icon}
              </div>
              <span className="text-sm font-medium text-ink">{source.name}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-xs font-medium text-green-600">Connected</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function MeetingNotesDemo() {
  return (
    <div className="relative bg-card rounded-2xl p-6 md:p-8 shadow-[0_2px_40px_rgba(26,26,24,0.06)] border border-ink/[0.05]">
      <div className="flex items-center justify-between mb-5">
        <h4 className="text-sm font-semibold text-ink">Meeting Notes</h4>
        <span className="text-xs text-ink-soft/40">Auto-generated</span>
      </div>
      <div className="mb-5">
        <p className="text-base font-semibold text-ink mb-1">
          Johnson Family - Q1 Review
        </p>
        <p className="text-xs text-ink-soft/50">
          Jan 8, 2026 &middot; 45 min &middot; Zoom
        </p>
      </div>
      <div className="space-y-4">
        <div>
          <p className="text-[0.7rem] tracking-[0.12em] uppercase font-semibold text-ink-soft/40 mb-2">
            Key Points
          </p>
          <div className="space-y-2">
            {["Discussed retirement timeline", "Review 529 contributions"].map(
              (point, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-2"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-burnt mt-1.5 shrink-0" />
                  <span className="text-sm text-ink">{point}</span>
                </motion.div>
              )
            )}
          </div>
        </div>
        <div className="h-px bg-ink/[0.06]" />
        <div>
          <p className="text-[0.7rem] tracking-[0.12em] uppercase font-semibold text-ink-soft/40 mb-2">
            Action Items
          </p>
          <div className="space-y-2">
            {["Send updated projections", "Schedule follow-up call"].map(
              (item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-2.5"
                >
                  <div className="w-4 h-4 rounded border-2 border-burnt/30 shrink-0" />
                  <span className="text-sm text-ink">{item}</span>
                </motion.div>
              )
            )}
          </div>
        </div>
      </div>

      {/* Works with bar */}
      <div className="mt-6 pt-5 border-t border-ink/[0.06] flex flex-wrap items-center gap-3">
        <span className="text-xs text-ink-soft/40 font-medium">Works with</span>
        <div className="flex items-center gap-2">
          {[
            { src: "https://verlo.finance/images/Icon-Outlook-28x281.svg", alt: "Outlook" },
            { src: "https://verlo.finance/images/Google_Calendar_icon_(2020).svg", alt: "Google Calendar" },
            { src: "https://verlo.finance/images/zoom.png", alt: "Zoom" },
            { src: "https://verlo.finance/images/teams.webp", alt: "Teams" },
            { src: "https://verlo.finance/images/logo_meet_2020q4_color_2x_web_96dp%20(1).png", alt: "Meet" },
          ].map((tool) => (
            <img
              key={tool.alt}
              src={tool.src}
              alt={tool.alt}
              className="w-5 h-5 opacity-50 hover:opacity-100 transition-opacity"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function OnboardingDemo() {
  const steps = [
    { name: "Personal info", status: "complete" },
    { name: "Risk questionnaire", status: "complete" },
    { name: "Document upload", status: "progress" },
    { name: "Account agreements", status: "pending" },
  ];

  return (
    <div className="relative bg-card rounded-2xl p-6 md:p-8 shadow-[0_2px_40px_rgba(26,26,24,0.06)] border border-ink/[0.05]">
      <BorderBeam size={150} duration={10} className="from-burnt/20 via-burnt-light/30 to-burnt/20" />
      <div className="flex items-center justify-between mb-6">
        <h4 className="text-sm font-semibold text-ink">New Client Onboarding</h4>
        <span className="text-xs text-burnt font-medium bg-burnt/[0.06] px-2.5 py-1 rounded-full">
          In progress
        </span>
      </div>
      <div className="space-y-3">
        {steps.map((step, i) => (
          <motion.div
            key={step.name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.08 }}
            className={`flex items-center justify-between p-3.5 rounded-xl border ${
              step.status === "complete"
                ? "bg-green-50/50 border-green-100/50"
                : step.status === "progress"
                ? "bg-burnt/[0.03] border-burnt/[0.08]"
                : "bg-cream/40 border-ink/[0.04]"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  step.status === "complete"
                    ? "bg-green-100"
                    : step.status === "progress"
                    ? "bg-burnt/10"
                    : "bg-ink/[0.04]"
                }`}
              >
                {step.status === "complete" ? (
                  <Check className="w-3.5 h-3.5 text-green-600" />
                ) : step.status === "progress" ? (
                  <div className="w-2 h-2 rounded-full bg-burnt animate-pulse" />
                ) : (
                  <div className="w-2 h-2 rounded-full bg-ink/20" />
                )}
              </div>
              <span
                className={`text-sm font-medium ${
                  step.status === "pending" ? "text-ink/40" : "text-ink"
                }`}
              >
                {step.name}
              </span>
            </div>
            <span
              className={`text-xs font-medium ${
                step.status === "complete"
                  ? "text-green-600"
                  : step.status === "progress"
                  ? "text-burnt"
                  : "text-ink-soft/40"
              }`}
            >
              {step.status === "complete"
                ? "Complete"
                : step.status === "progress"
                ? "In progress"
                : "Pending"}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="mt-6 pt-5 border-t border-ink/[0.06]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-ink-soft/50 font-medium">Overall progress</span>
          <span className="text-xs text-burnt font-semibold">62%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-cream-dark overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "62%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="h-full bg-gradient-to-r from-burnt to-burnt-light rounded-full"
          />
        </div>
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section>
      {/* Section header */}
      <div className="pt-24 md:pt-32 pb-4">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
          <BlurFade delay={0.1} inView>
            <p className="text-[0.7rem] tracking-[0.12em] uppercase font-semibold text-burnt mb-4">
              Our Product
            </p>
          </BlurFade>
          <BlurFade delay={0.2} inView>
            <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-serif leading-[1.1] tracking-[-0.01em] max-w-3xl">
              Verlo removes your admin burden by combining{" "}
              <span className="italic text-burnt">AI</span> and industry
              expertise
            </h2>
          </BlurFade>
        </div>
      </div>

      {/* Feature 1: Connect Data */}
      <FeatureCard
        step="Step 01"
        icon={Link2}
        title="Connect your data"
        description="Link your custodian portals, CRM, and documents. Verlo indexes everything securely."
      >
        <ConnectDataDemo />
      </FeatureCard>

      {/* Feature 2: Ask Anything */}
      <FeatureCard
        step="Step 02"
        icon={MessageSquare}
        title="Ask anything, get answers"
        description="No queries, no exports, no digging. Ask in plain English and get instant answers from all your connected sources."
        reverse
      >
        <div className="bg-card rounded-2xl p-6 md:p-8 shadow-[0_2px_40px_rgba(26,26,24,0.06)] border border-ink/[0.05]">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-cream/60 border border-ink/[0.04] mb-5">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-burnt/20 to-burnt-light/20 flex items-center justify-center text-[10px] font-bold text-burnt">
              JF
            </div>
            <span className="text-sm text-ink font-medium">Johnson Family</span>
          </div>
          <div className="space-y-4">
            <div className="flex justify-end">
              <div className="max-w-[80%] px-4 py-3 rounded-2xl rounded-br-md bg-ink text-cream text-sm">
                What&apos;s the Johnson family&apos;s total AUM?
              </div>
            </div>
            <div className="flex justify-start">
              <div className="max-w-[90%] px-4 py-3 rounded-2xl rounded-bl-md bg-cream border border-ink/[0.04]">
                <p className="text-sm text-ink mb-3">
                  The Johnson family has{" "}
                  <strong className="text-burnt">$2,847,500</strong> across 3
                  accounts:
                </p>
                <div className="space-y-2">
                  {[
                    { name: "Brokerage", amount: "$1,245,000", pct: 44 },
                    { name: "IRA", amount: "$892,500", pct: 31 },
                    { name: "401(k)", amount: "$710,000", pct: 25 },
                  ].map((a) => (
                    <div key={a.name} className="flex items-center justify-between">
                      <span className="text-xs text-ink-soft/60">{a.name}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-cream-dark overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${a.pct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full bg-burnt rounded-full"
                          />
                        </div>
                        <span className="text-xs font-semibold text-ink w-[72px] text-right">
                          {a.amount}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </FeatureCard>

      {/* Feature 3: Meeting Notes */}
      <FeatureCard
        step="Step 03"
        icon={Mic}
        title="Never miss a detail"
        description="Verlo syncs with your calendar and automatically joins your meetings. Get notes, action items, and follow-up drafts without lifting a finger."
      >
        <MeetingNotesDemo />
      </FeatureCard>

      {/* Feature 4: Onboarding */}
      <FeatureCard
        step="Step 04"
        icon={UserPlus}
        title="Onboard clients in minutes"
        description="Ditch the paperwork. Smart intake forms collect client information, risk profiles, and documents—all in one place."
        reverse
      >
        <OnboardingDemo />
      </FeatureCard>
    </section>
  );
}
