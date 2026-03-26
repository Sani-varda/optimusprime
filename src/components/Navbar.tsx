"use client";

import { useMotionValueEvent, useScroll, motion } from "framer-motion";
import { useState } from "react";
import { NAV_LINKS } from "@/data/transformerData";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 80);
  });

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 transition-all duration-700 ${
        scrolled ? "glass" : "bg-transparent"
      }`}
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Logo / Mark */}
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-[var(--color-accent-metal)] pulse-dot" />
        <span className="font-[family-name:var(--font-heading)] text-[11px] tracking-[0.35em] uppercase text-white">
          PRIME
        </span>
      </div>

      {/* Center Nav Links (Desktop) */}
      <div className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="font-[family-name:var(--font-heading)] text-[9px] tracking-[0.3em] text-[var(--color-white-alpha-40)] hover:text-white transition-colors duration-400 relative group"
          >
            {link.label}
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-[var(--color-accent-metal)] group-hover:w-full transition-all duration-400" />
          </a>
        ))}
      </div>

      {/* CTA */}
      <a
        href="#contact"
        className="font-[family-name:var(--font-heading)] text-[9px] tracking-[0.3em] uppercase text-[var(--color-white-alpha-50)] hover:text-white transition-all duration-400 border border-[var(--color-white-alpha-08)] px-5 py-2.5 hover:border-[var(--color-accent-metal)] hover:bg-[var(--color-accent-metal)]/10 hover:shadow-[0_0_20px_rgba(183,28,28,0.15)]"
      >
        INQUIRE
      </a>
    </motion.nav>
  );
}
