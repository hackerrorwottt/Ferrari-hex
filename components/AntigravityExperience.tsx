"use client";

import { motion, AnimatePresence, useMotionValueEvent, type MotionValue } from "framer-motion";
import { useState, useMemo } from "react";
import { PHASES, type Phase } from "@/data/antigravityData";

interface AntigravityExperienceProps {
  scrollYProgress: MotionValue<number>;
  className?: string;
}

// ── Animation variants ──────────────────────────────────
const fadeUp = {
  initial: { opacity: 0, y: 30, filter: "blur(10px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -20, filter: "blur(8px)" },
};

const fadeIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
};

const staggerContainer = {
  animate: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

// ── Sub-component: Hero Phase ───────────────────────────
function HeroPhase({ phase }: { phase: Phase }) {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col justify-center items-start px-8 md:px-16 lg:px-24"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Powered by badge */}
      {phase.poweredBy && (
        <motion.div variants={fadeUp} transition={{ duration: 0.6 }}>
          <div className="glass-panel rounded-full px-4 py-1.5 mb-6 inline-flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#00ffff] animate-pulse-glow" />
            <span className="font-[var(--font-body)] text-xs tracking-[0.25em] uppercase text-white/60">
              {phase.poweredBy}
            </span>
          </div>
        </motion.div>
      )}

      {/* Main title */}
      <motion.h1
        variants={fadeUp}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="font-[var(--font-heading)] text-5xl md:text-7xl lg:text-8xl font-bold tracking-[0.05em] uppercase leading-none mb-4 glow-cyan-strong"
        style={{ color: "#00ffff" }}
      >
        {phase.title}
      </motion.h1>

      {/* Subtitle */}
      {phase.subtitle && (
        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-[var(--font-body)] text-xl md:text-2xl lg:text-3xl tracking-[0.15em] uppercase text-white/70 mb-6 max-w-2xl"
        >
          {phase.subtitle}
        </motion.p>
      )}

      {/* Gradient divider */}
      <motion.div
        variants={fadeIn}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="gradient-line w-48 md:w-64 mb-6"
      />

      {/* Description */}
      <motion.p
        variants={fadeUp}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="font-[var(--font-body)] text-base md:text-lg text-white/50 max-w-xl leading-relaxed mb-8"
      >
        {phase.description}
      </motion.p>

      {/* CTA Button */}
      {phase.cta && (
        <motion.div variants={fadeUp} transition={{ duration: 0.6, delay: 0.4 }}>
          <a
            href={phase.cta.href}
            className="pointer-events-auto relative overflow-hidden inline-flex items-center gap-3 px-8 py-3.5 rounded-md font-[var(--font-heading)] text-sm tracking-[0.2em] uppercase font-semibold transition-all duration-500 group glow-border"
            style={{
              background: "linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(0, 255, 255, 0.1))",
              border: "1px solid rgba(0, 255, 255, 0.4)",
              color: "#00ffff",
            }}
          >
            <span className="relative z-10">{phase.cta.label}</span>
            <svg
              className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: "linear-gradient(135deg, rgba(0, 212, 255, 0.4), rgba(0, 255, 255, 0.25))",
              }}
            />
          </a>
        </motion.div>
      )}

      {/* Tag */}
      {phase.tag && (
        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="font-[var(--font-body)] text-xs tracking-[0.3em] uppercase text-white/30 mt-6"
        >
          {phase.tag}
        </motion.p>
      )}
    </motion.div>
  );
}

// ── Sub-component: Feature Phase (Editor / Mission Control) ─
function FeaturePhase({ phase }: { phase: Phase }) {
  return (
    <motion.div
      className="absolute inset-0 flex items-center"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="w-full flex flex-col lg:flex-row items-start lg:items-center justify-between px-8 md:px-16 lg:px-24 gap-12">
        {/* Left: Text content */}
        <div className="max-w-xl">
          {/* Phase indicator */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="w-8 h-px bg-[#00d4ff]" />
            <span className="font-[var(--font-body)] text-xs tracking-[0.3em] uppercase text-[#00d4ff]">
              {phase.id === "editor" ? "Phase 02" : "Phase 03"}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-[var(--font-heading)] text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.05em] uppercase leading-tight mb-2 glow-cyan"
            style={{ color: "#00d4ff" }}
          >
            {phase.title}
          </motion.h2>

          {/* Subtitle */}
          {phase.subtitle && (
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-[var(--font-heading)] text-lg md:text-xl tracking-[0.15em] uppercase text-[#00ffff]/60 mb-4"
            >
              {phase.subtitle}
            </motion.p>
          )}

          <motion.div
            variants={fadeIn}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="gradient-line w-32 mb-5"
          />

          {/* Description */}
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-[var(--font-body)] text-base md:text-lg text-white/50 leading-relaxed"
          >
            {phase.description}
          </motion.p>
        </div>

        {/* Right: Specs grid */}
        {phase.specs && (
          <motion.div
            variants={fadeIn}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-panel hud-corner rounded-lg p-6 md:p-8 min-w-[320px] glow-border"
          >
            <div className="space-y-5">
              {phase.specs.map((spec, idx) => (
                <motion.div
                  key={spec.label}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                  className="flex flex-col gap-1"
                >
                  <span className="font-[var(--font-heading)] text-[10px] tracking-[0.35em] uppercase text-[#00ffff]/50">
                    {spec.label}
                  </span>
                  <span className="font-[var(--font-body)] text-sm md:text-base text-white/80 tracking-wide">
                    {spec.value}
                  </span>
                  {idx < phase.specs!.length - 1 && (
                    <div className="mt-3 h-px bg-gradient-to-r from-[#00d4ff]/20 to-transparent" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

// ── Main component ──────────────────────────────────────
export default function AntigravityExperience({
  scrollYProgress,
  className = "",
}: AntigravityExperienceProps) {
  const [activePhaseId, setActivePhaseId] = useState<string>(PHASES[0].id);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const phase = PHASES.find(
      (p) => latest >= p.scrollStart && latest < p.scrollEnd
    );
    // Default to last phase at scroll end
    const newId = phase?.id ?? PHASES[PHASES.length - 1].id;
    if (newId !== activePhaseId) {
      setActivePhaseId(newId);
    }
  });

  const activePhase = useMemo(
    () => PHASES.find((p) => p.id === activePhaseId)!,
    [activePhaseId]
  );

  return (
    <div className={`${className} scanlines`}>
      <AnimatePresence mode="wait">
        {activePhase.id === "hero" ? (
          <HeroPhase key="hero" phase={activePhase} />
        ) : (
          <FeaturePhase key={activePhase.id} phase={activePhase} />
        )}
      </AnimatePresence>

      {/* Bottom HUD bar */}
      <div className="absolute bottom-8 left-8 md:left-16 lg:left-24 flex items-center gap-4">
        {PHASES.map((p, idx) => (
          <div key={p.id} className="flex items-center gap-3">
            <div
              className={`
                w-2 h-2 rounded-full transition-all duration-500
                ${p.id === activePhaseId ? "bg-[#00ffff] shadow-[0_0_10px_rgba(0,255,255,0.6)]" : "bg-white/20"}
              `}
            />
            <span
              className={`
                font-[var(--font-body)] text-[10px] tracking-[0.25em] uppercase transition-all duration-500
                ${p.id === activePhaseId ? "text-[#00ffff]" : "text-white/20"}
              `}
            >
              {p.id === "hero" ? "01" : p.id === "editor" ? "02" : "03"}
            </span>
            {idx < PHASES.length - 1 && (
              <div className="w-8 h-px bg-white/10 ml-1" />
            )}
          </div>
        ))}
      </div>

      {/* Scroll indicator (only on hero) */}
      <AnimatePresence>
        {activePhaseId === "hero" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute bottom-8 right-8 md:right-16 lg:right-24 flex flex-col items-center gap-2"
          >
            <span className="font-[var(--font-body)] text-[10px] tracking-[0.3em] uppercase text-white/30 [writing-mode:vertical-lr]">
              Scroll to explore
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-px h-8 bg-gradient-to-b from-[#00ffff]/50 to-transparent"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
