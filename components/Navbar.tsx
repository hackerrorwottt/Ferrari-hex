"use client";

import { motion, useMotionValueEvent, type MotionValue } from "framer-motion";
import { useState, useEffect } from "react";
import { NAV_LINKS } from "@/data/antigravityData";

interface NavbarProps {
  scrollYProgress: MotionValue<number>;
}

export default function Navbar({ scrollYProgress }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrolled(latest > 0.02);
  });

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className={`
          mx-auto flex items-center justify-between px-6 py-4
          transition-all duration-500
          ${
            scrolled
              ? "glass-panel-strong glow-border-strong"
              : "bg-transparent"
          }
        `}
        style={{
          borderBottom: scrolled
            ? "1px solid rgba(0, 212, 255, 0.3)"
            : "1px solid rgba(0, 212, 255, 0.05)",
        }}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #00d4ff, #00ffff)",
                boxShadow: "0 0 20px rgba(0, 212, 255, 0.4)",
              }}
            >
              <span className="font-[var(--font-heading)] text-black font-bold text-sm">
                AG
              </span>
            </div>
          </div>
          <span
            className="font-[var(--font-heading)] text-lg tracking-[0.2em] uppercase glow-cyan group-hover:glow-cyan-strong transition-all duration-300"
            style={{ color: "#00d4ff" }}
          >
            Google Antigravity
          </span>
        </a>

        {/* Right section */}
        <div className="flex items-center gap-6">
          {/* Nav links */}
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hidden md:block font-[var(--font-body)] text-sm tracking-wider uppercase text-white/50 hover:text-[#00ffff] transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-[#00ffff] group-hover:w-full transition-all duration-300" />
            </a>
          ))}

          {/* CTA Button */}
          <a
            href="https://antigravity.google/download"
            className="relative overflow-hidden px-5 py-2 rounded-md font-[var(--font-body)] text-sm tracking-wider uppercase font-semibold transition-all duration-300 group"
            style={{
              background:
                "linear-gradient(135deg, rgba(0, 212, 255, 0.15), rgba(0, 255, 255, 0.1))",
              border: "1px solid rgba(0, 212, 255, 0.4)",
              color: "#00ffff",
            }}
          >
            <span className="relative z-10">Download Now</span>
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  "linear-gradient(135deg, rgba(0, 212, 255, 0.3), rgba(0, 255, 255, 0.2))",
              }}
            />
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
