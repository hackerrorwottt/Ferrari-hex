"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import AntigravityScrollCanvas from "@/components/AntigravityScrollCanvas";
import AntigravityExperience from "@/components/AntigravityExperience";
import { TOTAL_FRAMES, IMAGE_FOLDER_PATH } from "@/data/antigravityData";

export default function Home() {
  const scrollSectionRef = useRef<HTMLDivElement>(null);

  // Track scroll progress of the tall section relative to the viewport
  const { scrollYProgress } = useScroll({
    target: scrollSectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-transparent text-white font-[var(--font-body)]">
      <Navbar scrollYProgress={scrollYProgress} />

      {/* ── Fixed Background Viewport Layer ──────────────────── */}
      <div className="fixed top-0 left-0 w-full h-screen z-0 overflow-hidden bg-black pointer-events-none">
        <AntigravityScrollCanvas
          scrollYProgress={scrollYProgress}
          totalFrames={TOTAL_FRAMES}
          imageFolderPath={IMAGE_FOLDER_PATH}
          className="absolute inset-0 z-0"
        />
        <AntigravityExperience
          scrollYProgress={scrollYProgress}
          className="absolute inset-0 z-10 pointer-events-none"
        />
      </div>

      {/* ── Scroll-driven spacer ─────────────────────────── */}
      <div ref={scrollSectionRef} className="relative w-full" style={{ height: "500vh" }} />

      {/* ── Footer Section ──────────────────────────────── */}
      <footer className="relative z-20 bg-[#0a0a0a] border-t border-[#00d4ff]/10">
        {/* Specs banner */}
        <div className="py-16 px-8 md:px-16 lg:px-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-7xl mx-auto"
          >
            <h2 className="font-[var(--font-heading)] text-2xl md:text-3xl tracking-[0.15em] uppercase text-[#00d4ff] mb-12 glow-cyan">
              Platform Specifications
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "AI Engine",
                  value: "Gemini 3 Pro / Flash",
                  detail: "State-of-the-art multimodal model",
                },
                {
                  title: "Agent Architecture",
                  value: "Multi-Agent Parallel",
                  detail: "Autonomous plan → execute → verify",
                },
                {
                  title: "Surfaces",
                  value: "Editor • Terminal • Browser",
                  detail: "Full-stack development coverage",
                },
                {
                  title: "Artifacts",
                  value: "Plans • Diffs • Screenshots",
                  detail: "Verifiable, inspectable outputs",
                },
              ].map((spec, idx) => (
                <motion.div
                  key={spec.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-panel hud-corner rounded-lg p-6 glow-border group hover:glow-border-strong transition-all duration-500"
                >
                  <span className="font-[var(--font-heading)] text-[10px] tracking-[0.35em] uppercase text-[#00ffff]/50 block mb-3">
                    {spec.title}
                  </span>
                  <span className="font-[var(--font-heading)] text-lg tracking-wider text-white block mb-2 group-hover:text-[#00ffff] transition-colors duration-300">
                    {spec.value}
                  </span>
                  <span className="font-[var(--font-body)] text-sm text-white/40">
                    {spec.detail}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Use cases */}
        <div id="use-cases" className="py-16 px-8 md:px-16 lg:px-24 border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-7xl mx-auto"
          >
            <h2 className="font-[var(--font-heading)] text-2xl md:text-3xl tracking-[0.15em] uppercase text-[#00d4ff] mb-12 glow-cyan">
              Use Cases
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: "⚡",
                  title: "Rapid Prototyping",
                  desc: "From idea to functional prototype in minutes. Agents scaffold entire projects, wire up APIs, and build polished UIs autonomously.",
                },
                {
                  icon: "🔍",
                  title: "Codebase Exploration",
                  desc: "Point Antigravity at any repo. Agents analyze architecture, document patterns, and surface knowledge instantly.",
                },
                {
                  icon: "🛡️",
                  title: "Bug Hunting & Debugging",
                  desc: "Agents trace issues across stack boundaries, verify fixes with browser testing, and produce verifiable diffs.",
                },
              ].map((useCase, idx) => (
                <motion.div
                  key={useCase.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="glass-panel rounded-lg p-8 group hover:glow-border transition-all duration-500"
                >
                  <span className="text-3xl block mb-4">{useCase.icon}</span>
                  <h3 className="font-[var(--font-heading)] text-base tracking-[0.15em] uppercase text-white mb-3 group-hover:text-[#00ffff] transition-colors duration-300">
                    {useCase.title}
                  </h3>
                  <p className="font-[var(--font-body)] text-sm text-white/40 leading-relaxed">
                    {useCase.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Footer bar */}
        <div className="border-t border-[#00d4ff]/10 py-8 px-8 md:px-16 lg:px-24">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className="w-6 h-6 rounded-md flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #00d4ff, #00ffff)",
                }}
              >
                <span className="font-[var(--font-heading)] text-black font-bold text-[8px]">
                  AG
                </span>
              </div>
              <span className="font-[var(--font-heading)] text-xs tracking-[0.2em] uppercase text-white/40">
                Google Antigravity
              </span>
            </div>

            <div className="flex items-center gap-6">
              <a
                href="https://antigravity.google/docs"
                className="font-[var(--font-body)] text-xs tracking-wider uppercase text-white/30 hover:text-[#00ffff] transition-colors"
              >
                Documentation
              </a>
              <a
                href="https://antigravity.google/download"
                className="font-[var(--font-body)] text-xs tracking-wider uppercase text-white/30 hover:text-[#00ffff] transition-colors"
              >
                Download
              </a>
              <span className="font-[var(--font-body)] text-xs text-white/20">
                © 2026 Google
              </span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
