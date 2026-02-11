"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { BorderBeam } from "@/components/ui/border-beam";
import { WordRotate } from "@/components/ui/word-rotate";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextEffect } from "@/components/ui/text-effect";
import { useAnimationGate } from "@/context/animation-gate";

const USER_MESSAGE = "What's their total AUM and when did we last meet?";

const ACCOUNTS = [
  { name: "Brokerage", amount: "$1,245,000", pct: 44 },
  { name: "IRA", amount: "$892,500", pct: 31 },
  { name: "401(k)", amount: "$710,000", pct: 25 },
];

type Stage =
  | "idle"
  | "typing"
  | "sent"
  | "thinking"
  | "response-text"
  | "response-data"
  | "response-meeting"
  | "complete";

function VerloLoader() {
  return (
    <div className="flex items-start gap-2.5">
      <div className="w-7 h-7 rounded-lg bg-cream flex items-center justify-center overflow-hidden shrink-0">
        <motion.img
          src="https://verlo.finance/images/verlo-logo.png"
          alt="Verlo"
          className="w-5 h-auto object-contain"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <div className="px-4 py-3 rounded-2xl rounded-bl-md bg-cream border border-ink/[0.04]">
        <div className="flex items-center gap-1">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-burnt/60"
              animate={{ y: [0, -4, 0] }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                delay: i * 0.15,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ChatDemo() {
  const { shouldAnimate } = useAnimationGate();
  const [stage, setStage] = useState<Stage>(shouldAnimate ? "idle" : "complete");
  const [typedCount, setTypedCount] = useState(shouldAnimate ? 0 : USER_MESSAGE.length);
  const [showBars, setShowBars] = useState(!shouldAnimate);

  useEffect(() => {
    if (!shouldAnimate) return;

    const timers: ReturnType<typeof setTimeout>[] = [];

    // Stage sequence after card entrance (card animates in at 0.6s)
    timers.push(setTimeout(() => setStage("typing"), 1800));

    return () => timers.forEach(clearTimeout);
  }, [shouldAnimate]);

  // Typing effect — recursive setTimeout for variable speed per keystroke.
  // Side effects (setTimeout) are kept OUTSIDE state updaters to avoid
  // React Strict Mode double-invocation issues.
  useEffect(() => {
    if (stage !== "typing") return;
    let cancelled = false;
    let count = 0;

    function typeNext() {
      if (cancelled) return;
      if (count >= USER_MESSAGE.length) {
        setTimeout(() => { if (!cancelled) setStage("sent"); }, 400);
        return;
      }
      count++;
      setTypedCount(count);
      const delay = 35 + Math.random() * 45;
      setTimeout(typeNext, delay);
    }

    const initial = setTimeout(typeNext, 100);
    return () => { cancelled = true; clearTimeout(initial); };
  }, [stage]);

  // Post-send sequence
  useEffect(() => {
    if (stage !== "sent") return;
    const t = setTimeout(() => setStage("thinking"), 600);
    return () => clearTimeout(t);
  }, [stage]);

  useEffect(() => {
    if (stage !== "thinking") return;
    const t = setTimeout(() => setStage("response-text"), 1800);
    return () => clearTimeout(t);
  }, [stage]);

  useEffect(() => {
    if (stage !== "response-text") return;
    const t = setTimeout(() => {
      setStage("response-data");
      // Trigger bar animations slightly after data stage
      setTimeout(() => setShowBars(true), 200);
    }, 800);
    return () => clearTimeout(t);
  }, [stage]);

  useEffect(() => {
    if (stage !== "response-data") return;
    const t = setTimeout(() => setStage("response-meeting"), 1200);
    return () => clearTimeout(t);
  }, [stage]);

  useEffect(() => {
    if (stage !== "response-meeting") return;
    const t = setTimeout(() => setStage("complete"), 800);
    return () => clearTimeout(t);
  }, [stage]);

  const hasSent = stage !== "idle" && stage !== "typing";
  const isThinking = stage === "thinking";
  const hasResponse = ["response-text", "response-data", "response-meeting", "complete"].includes(stage);
  const hasData = ["response-data", "response-meeting", "complete"].includes(stage);
  const hasMeeting = ["response-meeting", "complete"].includes(stage);
  const isComplete = stage === "complete";

  return (
    <motion.div
      initial={shouldAnimate ? { opacity: 0, y: 40, scale: 0.96 } : false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={shouldAnimate ? { duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] } : { duration: 0 }}
      className="relative"
    >
      {/* Main chat card */}
      <div className="relative bg-card rounded-2xl shadow-[0_8px_60px_rgba(26,26,24,0.08)] border border-ink/[0.06] overflow-hidden">
        <BorderBeam
          size={200}
          duration={8}
          className="from-burnt/40 via-burnt-light/60 to-burnt/40"
        />

        {/* Chat header */}
        <div className="px-5 py-4 border-b border-ink/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cream flex items-center justify-center overflow-hidden">
              <img
                src="https://verlo.finance/images/verlo-logo.png"
                alt="Verlo"
                className="w-7 h-auto object-contain"
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">Verlo Assistant</p>
              <p className="text-xs text-ink-soft/50">3 sources connected</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
            </span>
            <span className="text-xs text-ink-soft/50 font-medium">Live</span>
          </div>
        </div>

        {/* Chat body */}
        <div className="p-5 space-y-4 min-h-[300px] md:min-h-[340px]">
          {/* Client context */}
          <motion.div
            initial={shouldAnimate ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={shouldAnimate ? { delay: 1.0, duration: 0.5 } : { duration: 0 }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-cream/60 border border-ink/[0.04]"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-burnt/20 to-burnt-light/20 flex items-center justify-center text-xs font-bold text-burnt">
              JF
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-ink">Johnson Family</p>
              <p className="text-xs text-ink-soft/50">
                3 accounts &middot; 12 meetings &middot; Last: Jan 8
              </p>
            </div>
          </motion.div>

          {/* User message — appears after typing completes */}
          <AnimatePresence>
            {hasSent && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex justify-end"
              >
                <div className="max-w-[80%] px-4 py-3 rounded-2xl rounded-br-md bg-ink text-cream text-sm leading-relaxed">
                  {USER_MESSAGE}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Thinking loader — Verlo logo + bouncing dots */}
          <AnimatePresence>
            {isThinking && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <VerloLoader />
              </motion.div>
            )}
          </AnimatePresence>

          {/* AI response — streams in progressively */}
          <AnimatePresence>
            {hasResponse && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex justify-start"
              >
                <div className="max-w-[88%] px-4 py-3 rounded-2xl rounded-bl-md bg-cream border border-ink/[0.04]">
                  <p className="text-sm leading-relaxed text-ink">
                    The Johnson family has{" "}
                    <strong className="text-burnt font-semibold">$2,847,500</strong>{" "}
                    across 3 accounts.
                  </p>

                  {/* Account breakdown */}
                  <AnimatePresence>
                    {hasData && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        transition={{ duration: 0.4 }}
                        className="mt-3 space-y-2"
                      >
                        {ACCOUNTS.map((account, i) => (
                          <motion.div
                            key={account.name}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.12, duration: 0.35 }}
                            className="flex items-center justify-between text-xs"
                          >
                            <span className="text-ink-soft/60">{account.name}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-1.5 rounded-full bg-cream-dark overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: showBars ? `${account.pct}%` : 0 }}
                                  transition={{
                                    delay: 0.15 + i * 0.12,
                                    duration: 0.8,
                                    ease: [0.16, 1, 0.3, 1],
                                  }}
                                  className="h-full bg-burnt rounded-full"
                                  style={{ opacity: 1 - i * 0.2 }}
                                />
                              </div>
                              <span className="font-semibold text-ink w-[72px] text-right">
                                {account.amount}
                              </span>
                            </div>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Meeting info */}
                  <AnimatePresence>
                    {hasMeeting && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4 }}
                        className="text-sm leading-relaxed text-ink mt-3"
                      >
                        Last meeting: <strong>Q1 Portfolio Review</strong> on Jan 8.
                        Key topics: retirement timeline, 529 contributions.
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {/* Source citations */}
                  <AnimatePresence>
                    {isComplete && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4 }}
                        className="mt-3 flex items-center gap-2 text-xs text-ink-soft/40"
                      >
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-4.122a4.5 4.5 0 00-1.242-7.244l4.5-4.5a4.5 4.5 0 016.364 6.364l-1.757 1.757" />
                        </svg>
                        Custodian &middot; CRM &middot; Meeting Notes
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Chat input — shows typing animation */}
        <div className="px-5 pb-5">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-cream/60 border border-ink/[0.06] transition-all">
            <span className="flex-1 text-sm min-w-0">
              {stage === "typing" ? (
                <span className="text-ink">
                  {USER_MESSAGE.slice(0, typedCount)}
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="inline-block w-[2px] h-[14px] bg-burnt ml-[1px] align-middle"
                  />
                </span>
              ) : stage === "idle" && shouldAnimate ? (
                <span className="text-ink-soft/30 flex items-center">
                  Ask anything about your clients...
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: 1.2 }}
                    className="inline-block w-[2px] h-[14px] bg-ink-soft/20 ml-[1px] align-middle"
                  />
                </span>
              ) : (
                <span className="text-ink-soft/30">
                  Ask anything about your clients...
                </span>
              )}
            </span>
            <motion.div
              animate={{
                backgroundColor: stage === "typing" && typedCount > 10 ? "var(--burnt)" : "rgba(225, 69, 12, 0.1)",
              }}
              transition={{ duration: 0.3 }}
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            >
              <svg
                className={`w-4 h-4 transition-colors duration-300 ${
                  stage === "typing" && typedCount > 10 ? "text-cream" : "text-burnt"
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <motion.div
        initial={shouldAnimate ? { opacity: 0, scale: 0.8 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={shouldAnimate ? { delay: 1.5, duration: 0.5, ease: "backOut" } : { duration: 0 }}
        className="absolute -top-3 -right-3 bg-card rounded-xl px-3.5 py-2 shadow-lg border border-ink/[0.06] hidden lg:flex items-center gap-2"
      >
        <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className="text-xs font-semibold text-ink">SOC 2 Certified</span>
      </motion.div>

      <motion.div
        initial={shouldAnimate ? { opacity: 0, scale: 0.8 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={shouldAnimate ? { delay: 1.8, duration: 0.5, ease: "backOut" } : { duration: 0 }}
        className="absolute -bottom-3 -left-3 bg-card rounded-xl px-3.5 py-2 shadow-lg border border-ink/[0.06] hidden lg:flex items-center gap-2"
      >
        <svg className="w-4 h-4 text-burnt" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
        <span className="text-xs font-semibold text-ink">Instant answers</span>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const { shouldAnimate } = useAnimationGate();
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Multi-layer hero background — matching original site's gradient treatment */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(225, 69, 12, 0.06) 0%, transparent 60%)",
            "radial-gradient(ellipse 60% 40% at 80% 20%, rgba(254, 94, 10, 0.04) 0%, transparent 50%)",
          ].join(", "),
        }}
      />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(26,26,24,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(26,26,24,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, black 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, black 30%, transparent 80%)",
        }}
      />

      {/* Decorative blurred orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-burnt/[0.03] rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-burnt-light/[0.03] rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 lg:px-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div>
            <BlurFade delay={0.1} inView={false}>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-burnt/15 bg-burnt/[0.05] mb-8 group cursor-default">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-burnt opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-burnt" />
                </span>
                <AnimatedShinyText className="text-xs font-semibold tracking-wide uppercase text-burnt">
                  Limited Early Access
                </AnimatedShinyText>
              </div>
            </BlurFade>

            <h1 className="text-[2.75rem] sm:text-[3.5rem] lg:text-[4rem] xl:text-[4.5rem] font-serif leading-[1.05] tracking-[-0.02em] mb-6">
              {shouldAnimate ? (
                <TextEffect
                  per="word"
                  preset="fade-in-blur"
                  as="span"
                  delay={0.2}
                  className="block"
                >
                  AI Admin Assistant
                </TextEffect>
              ) : (
                <span className="block">AI Admin Assistant</span>
              )}
              <span className="text-burnt italic">
                <BlurFade delay={0.4} inView={false}>
                  for{" "}
                  <WordRotate
                    words={["Wealth Management", "Financial Advisors", "RIA Firms"]}
                    className="inline text-burnt italic"
                  />
                </BlurFade>
              </span>
            </h1>

            <BlurFade delay={0.35} inView={false}>
              <p className="text-lg md:text-xl text-ink-soft/80 leading-relaxed max-w-lg mb-10">
                Instantly answer client questions, get meeting notes, and
                generate reports. Built specifically for financial advisors.
              </p>
            </BlurFade>

            <BlurFade delay={0.45} inView={false}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <a href="/early-access">
                  <ShimmerButton
                    className="shadow-lg"
                    shimmerColor="rgba(238, 234, 228, 0.3)"
                    shimmerSize="0.1em"
                    background="var(--burnt)"
                  >
                    <span className="flex items-center gap-2.5 text-cream text-sm font-semibold px-2 py-0.5">
                      Get Early Access
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </ShimmerButton>
                </a>
                <span className="text-sm text-ink-soft/40 font-medium">
                  No credit card required
                </span>
              </div>
            </BlurFade>
          </div>

          {/* Right: Chat Demo */}
          <ChatDemo />
        </div>
      </div>
    </section>
  );
}
