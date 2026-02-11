"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ArrowLeft, Check, Sparkles } from "lucide-react";
import { TextEffect } from "@/components/ui/text-effect";
import { Particles } from "@/components/ui/particles";
import { BorderBeam } from "@/components/ui/border-beam";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import Link from "next/link";

const roles = [
  "Financial Advisor",
  "Wealth Manager",
  "RIA Principal",
  "Operations",
  "Compliance",
  "Technology",
  "Other",
];

const techStack = [
  { label: "Framework", value: "Next.js 16" },
  { label: "Styling", value: "Tailwind CSS v4" },
  { label: "Components", value: "shadcn/ui · Magic UI" },
  { label: "Animation", value: "Motion Primitives · Framer Motion" },
  { label: "Architecture", value: "App Router · SSG · Component-driven" },
];

type FormState = "idle" | "submitting" | "success";

export default function EarlyAccessPage() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");

    // Simulate network request
    await new Promise((resolve) => setTimeout(resolve, 1800));
    setFormState("success");
  };

  const isFormValid = name.trim() && email.trim() && company.trim();

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background: Trees + dark overlay (brand cohesion with CTA reveal) */}
      <div
        className="fixed inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to bottom, #1A1A18 0%, rgba(26,26,24,0.65) 35%, rgba(26,26,24,0.55) 65%, #1A1A18 100%),
            url('https://verlo.finance/images/trees.png')
          `,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Subtle grid pattern overlay */}
      <div
        className="fixed inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(238,234,228,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(238,234,228,0.04) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse 70% 50% at 50% 40%, black 20%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 50% at 50% 40%, black 20%, transparent 70%)",
        }}
      />

      {/* Particles */}
      <Particles
        className="fixed inset-0"
        quantity={25}
        color="#EEEAE4"
        ease={80}
        size={0.3}
        staticity={60}
      />

      {/* Top bar */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6"
      >
        <Link href="/" className="flex items-center gap-2 group">
          <img
            src="https://verlo.finance/images/verlo-logo.png"
            alt="Verlo"
            className="h-5 w-auto object-contain brightness-0 invert"
          />
        </Link>
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-cream/50 hover:text-cream transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back
        </Link>
      </motion.nav>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6 py-8">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            {formState !== "success" ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.97 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Heading */}
                <div className="text-center mb-10">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-burnt/30 bg-burnt/10 mb-6"
                  >
                    <Sparkles className="w-3 h-3 text-burnt" />
                    <span className="text-xs font-semibold tracking-wide uppercase text-burnt">
                      Limited Spots
                    </span>
                  </motion.div>

                  <TextEffect
                    per="word"
                    preset="fade-in-blur"
                    as="h1"
                    delay={0.3}
                    className="text-3xl sm:text-4xl font-serif leading-[1.1] tracking-[-0.02em] text-cream mb-4"
                  >
                    Get early access
                  </TextEffect>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="text-cream/50 text-sm leading-relaxed max-w-xs mx-auto"
                  >
                    Join the firms already transforming how they serve clients.
                  </motion.p>
                </div>

                {/* Form card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="relative"
                >
                  <div className="relative rounded-2xl border border-cream/[0.08] bg-cream/[0.04] backdrop-blur-xl p-8 overflow-hidden">
                    <BorderBeam
                      size={200}
                      duration={8}
                      colorFrom="rgba(225, 69, 12, 0.4)"
                      colorTo="rgba(238, 234, 228, 0.1)"
                    />

                    <form
                      ref={formRef}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      {/* Name */}
                      <div>
                        <label className="block text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-cream/40 mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Jane Smith"
                          className="w-full px-4 py-3 rounded-xl bg-cream/[0.06] border border-cream/[0.08] text-cream text-sm placeholder:text-cream/25 focus:outline-none focus:border-burnt/40 focus:ring-1 focus:ring-burnt/20 transition-all"
                          required
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-cream/40 mb-2">
                          Work Email
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="jane@wealthfirm.com"
                          className="w-full px-4 py-3 rounded-xl bg-cream/[0.06] border border-cream/[0.08] text-cream text-sm placeholder:text-cream/25 focus:outline-none focus:border-burnt/40 focus:ring-1 focus:ring-burnt/20 transition-all"
                          required
                        />
                      </div>

                      {/* Company */}
                      <div>
                        <label className="block text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-cream/40 mb-2">
                          Firm / Company
                        </label>
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Wealth Partners LLC"
                          className="w-full px-4 py-3 rounded-xl bg-cream/[0.06] border border-cream/[0.08] text-cream text-sm placeholder:text-cream/25 focus:outline-none focus:border-burnt/40 focus:ring-1 focus:ring-burnt/20 transition-all"
                          required
                        />
                      </div>

                      {/* Role */}
                      <div>
                        <label className="block text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-cream/40 mb-2">
                          Your Role
                        </label>
                        <select
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-cream/[0.06] border border-cream/[0.08] text-cream text-sm focus:outline-none focus:border-burnt/40 focus:ring-1 focus:ring-burnt/20 transition-all appearance-none cursor-pointer"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='rgba(238,234,228,0.4)' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "right 16px center",
                          }}
                        >
                          <option value="" className="bg-[#1A1A18] text-cream">
                            Select your role
                          </option>
                          {roles.map((r) => (
                            <option
                              key={r}
                              value={r}
                              className="bg-[#1A1A18] text-cream"
                            >
                              {r}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Submit */}
                      <div className="pt-2">
                        <ShimmerButton
                          className="w-full shadow-xl"
                          shimmerColor="rgba(238, 234, 228, 0.3)"
                          shimmerSize="0.1em"
                          background="var(--burnt)"
                          disabled={
                            !isFormValid || formState === "submitting"
                          }
                        >
                          <span className="flex items-center justify-center gap-2.5 text-cream text-sm font-semibold py-1 w-full">
                            {formState === "submitting" ? (
                              <>
                                <motion.span
                                  animate={{ rotate: 360 }}
                                  transition={{
                                    duration: 1,
                                    repeat: Infinity,
                                    ease: "linear",
                                  }}
                                  className="inline-block w-4 h-4 border-2 border-cream/30 border-t-cream rounded-full"
                                />
                                Processing...
                              </>
                            ) : (
                              <>
                                Request Access
                                <ArrowRight className="w-4 h-4" />
                              </>
                            )}
                          </span>
                        </ShimmerButton>
                      </div>
                    </form>
                  </div>

                  {/* Trust signals */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="flex items-center justify-center gap-6 mt-6 text-[0.65rem] text-cream/30 uppercase tracking-wider"
                  >
                    <span>SOC 2 Certified</span>
                    <span className="w-1 h-1 rounded-full bg-cream/20" />
                    <span>256-bit Encryption</span>
                    <span className="w-1 h-1 rounded-full bg-cream/20" />
                    <span>No CC Required</span>
                  </motion.div>
                </motion.div>
              </motion.div>
            ) : (
              /* ─── Success / Portfolio Reveal ─── */
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                {/* Checkmark */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                    delay: 0.2,
                  }}
                  className="w-16 h-16 rounded-full bg-burnt/20 border border-burnt/30 flex items-center justify-center mx-auto mb-8"
                >
                  <Check className="w-7 h-7 text-burnt" strokeWidth={2.5} />
                </motion.div>

                {/* Thank you heading */}
                <TextEffect
                  per="word"
                  preset="fade-in-blur"
                  as="h1"
                  delay={0.4}
                  className="text-3xl sm:text-4xl font-serif leading-[1.1] tracking-[-0.02em] text-cream mb-3"
                >
                  Thanks for exploring.
                </TextEffect>

                {/* The reveal */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                >
                  <p className="text-cream/50 text-sm leading-relaxed max-w-sm mx-auto mb-10">
                    This early access flow is part of a{" "}
                    <span className="text-cream/80 font-medium">
                      concept build
                    </span>{" "}
                    — a demonstration of what enterprise frontend engineering
                    looks like when every detail is intentional.
                  </p>
                </motion.div>

                {/* Build manifest card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6, duration: 0.7 }}
                  className="relative rounded-2xl border border-cream/[0.08] bg-cream/[0.03] backdrop-blur-xl p-6 overflow-hidden mb-8"
                >
                  <BorderBeam
                    size={150}
                    duration={10}
                    colorFrom="rgba(225, 69, 12, 0.3)"
                    colorTo="rgba(238, 234, 228, 0.05)"
                  />

                  <p className="text-[0.6rem] font-semibold tracking-[0.15em] uppercase text-cream/30 mb-4">
                    Build Manifest
                  </p>

                  <div className="space-y-3">
                    {techStack.map((item, i) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.8 + i * 0.1 }}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-cream/35 font-mono text-xs">
                          {item.label}
                        </span>
                        <span className="text-cream/70 font-medium text-xs">
                          {item.value}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Back to home */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.4 }}
                >
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm text-cream/40 hover:text-burnt transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back to Verlo
                  </Link>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 h-[2px] bg-gradient-to-r from-transparent via-burnt/40 to-transparent"
      />
    </div>
  );
}
