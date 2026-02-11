"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { Menu, X, ArrowRight } from "lucide-react";
import { useAnimationGate } from "@/context/animation-gate";

export function Navbar() {
  const { shouldAnimate } = useAnimationGate();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > lastY && y > 300) setHidden(true);
      else if (y < lastY) setHidden(false);
      setLastY(y);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastY]);

  return (
    <motion.nav
      initial={shouldAnimate ? { y: -80 } : false}
      animate={{ y: hidden ? -80 : 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-[var(--cream)]/90 backdrop-blur-xl border-b border-ink/[0.06]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex items-center justify-between h-16 md:h-[72px]">
          <a href="https://verlo.finance/" className="relative z-10">
            <Image
              src="https://verlo.finance/images/verlo-logo.png"
              alt="Verlo"
              width={80}
              height={24}
              className="h-5 md:h-6 w-auto"
              unoptimized
            />
          </a>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center gap-5">
            <a
              href="/early-access"
              className="text-sm font-medium text-ink-soft/70 hover:text-ink transition-colors duration-200"
            >
              Login
            </a>
            <a
              href="/early-access"
              className="group relative inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-burnt text-cream text-sm font-semibold transition-all duration-200 hover:bg-burnt/90 hover:shadow-[0_0_20px_rgba(225,69,12,0.2)]"
            >
              Get Early Access
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="sm:hidden relative z-10 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="sm:hidden bg-[var(--cream)] border-t border-ink/[0.06] overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              <a
                href="/early-access"
                className="text-sm font-medium text-ink-soft/70"
              >
                Login
              </a>
              <a
                href="/early-access"
                className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-burnt text-cream text-sm font-semibold w-full hover:bg-burnt/90 transition-colors"
              >
                Get Early Access
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
