"use client";

import { useMemo, useState } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";
import { HUD_PHASES, SEQUENCE_CONFIG } from "@/data/transformerData";

interface TransformerExperienceProps {
  scrollYProgress: MotionValue<number>;
}

// ─── Helpers ────────────────────────────────────────────────────────
function clamp(v: number, min: number, max: number) {
  return Math.min(Math.max(v, min), max);
}

function phaseOpacity(progress: number, start: number, end: number): number {
  const fadeIn = 0.05;
  const fadeOut = 0.05;
  if (progress < start || progress > end) return 0;
  const inT = clamp((progress - start) / fadeIn, 0, 1);
  const outT = clamp((end - progress) / fadeOut, 0, 1);
  return Math.min(inT, outT);
}

// ═══════════════════════════════════════════════════════════════════
// TRANSFORMER EXPERIENCE — HUD Overlay driven by single scrollYProgress
// pointer-events: none so scroll is never intercepted
// ═══════════════════════════════════════════════════════════════════
export default function TransformerExperience({
  scrollYProgress,
}: TransformerExperienceProps) {
  const [currentProgress, setCurrentProgress] = useState(
    scrollYProgress.get()
  );

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setCurrentProgress(v);
  });

  const currentPhase = useMemo(() => {
    return HUD_PHASES.find(
      (p) => currentProgress >= p.range[0] && currentProgress <= p.range[1]
    );
  }, [currentProgress]);

  const frameIndex = Math.min(
    Math.floor(currentProgress * SEQUENCE_CONFIG.totalFrames),
    SEQUENCE_CONFIG.totalFrames - 1
  );

  return (
    <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden noise-overlay">
      {/* ─── Corner brackets ─────────────────────────────────────── */}
      <div className="absolute top-6 left-6 w-8 h-8 hud-corner hud-corner-tl" />
      <div className="absolute top-6 right-6 w-8 h-8 hud-corner hud-corner-tr" />
      <div className="absolute bottom-6 left-6 w-8 h-8 hud-corner hud-corner-bl" />
      <div className="absolute bottom-6 right-6 w-8 h-8 hud-corner hud-corner-br" />

      {/* ─── Top-right system tag ────────────────────────────────── */}
      {currentPhase && (
        <div
          className="absolute top-8 right-14 transition-opacity duration-500 flex items-center gap-3"
          style={{
            opacity: phaseOpacity(
              currentProgress,
              currentPhase.range[0],
              currentPhase.range[1]
            ),
          }}
        >
          <div className="w-1 h-1 bg-[var(--color-accent-metal)]" />
          <span className="font-[family-name:var(--font-heading)] text-[9px] tracking-[0.5em] uppercase text-[var(--color-accent-metal)]">
            {currentPhase.tag}
          </span>
        </div>
      )}

      {/* ─── Frame counter (top-left below corner) ───────────────── */}
      <div className="absolute top-16 left-14 flex items-center gap-3">
        <span className="font-[family-name:var(--font-heading)] text-[9px] tracking-[0.3em] text-[var(--color-white-alpha-40)]">
          FRAME{" "}
          <span className="text-white">
            {String(frameIndex + 1).padStart(3, "0")}
          </span>{" "}
          / {String(SEQUENCE_CONFIG.totalFrames).padStart(3, "0")}
        </span>
      </div>

      {/* ─── Scroll progress bar (left edge) ─────────────────────── */}
      <div className="absolute left-6 top-20 bottom-20 w-px bg-[var(--color-white-alpha-08)]">
        <div
          className="absolute top-0 left-0 w-full bg-[var(--color-accent-metal)] transition-all duration-75"
          style={{ height: `${currentProgress * 100}%` }}
        />
        <div
          className="absolute left-0 w-2 h-2 -translate-x-[3px] rounded-full bg-[var(--color-accent-metal)] glow-line transition-all duration-75"
          style={{ top: `${currentProgress * 100}%` }}
        />
      </div>

      {/* ─── Scroll % readout (left side) ────────────────────────── */}
      <div
        className="absolute left-10 transition-all duration-75"
        style={{
          top: `calc(${clamp(currentProgress * 100, 5, 95)}% - 6px)`,
        }}
      >
        <span className="font-[family-name:var(--font-heading)] text-[8px] tracking-[0.3em] text-[var(--color-white-alpha-40)]">
          {String(Math.round(currentProgress * 100)).padStart(3, "0")}%
        </span>
      </div>

      {/* ─── PHASE CONTENT ZONES ─────────────────────────────────── */}
      {HUD_PHASES.map((phase) => {
        const opacity = phaseOpacity(
          currentProgress,
          phase.range[0],
          phase.range[1]
        );
        if (opacity < 0.01) return null;

        return (
          <div
            key={phase.id}
            className="absolute inset-0 flex flex-col justify-end px-8 md:px-16 pb-20 md:pb-28 transition-opacity"
            style={{
              opacity,
              transform: `translateY(${(1 - opacity) * 15}px)`,
            }}
          >
            {phase.id === "presence" && <PresencePhase phase={phase} />}
            {phase.id === "transform" && <TransformPhase phase={phase} />}
            {phase.id === "peak" && <PeakPhase phase={phase} />}
            {phase.id === "arrival" && <ArrivalPhase phase={phase} />}
          </div>
        );
      })}

      {/* ─── Bottom status bar ───────────────────────────────────── */}
      {currentPhase && (
        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 transition-opacity duration-500"
          style={{
            opacity:
              phaseOpacity(
                currentProgress,
                currentPhase.range[0],
                currentPhase.range[1]
              ) * 0.6,
          }}
        >
          <span className="font-[family-name:var(--font-heading)] text-[8px] tracking-[0.35em] text-[var(--color-white-alpha-40)]">
            {currentPhase.statusText}
          </span>
        </div>
      )}

      {/* ─── Horizontal scan line (animated) ─────────────────────── */}
      <div className="absolute inset-0 hud-scanline" />

      {/* ─── Screen reader accessible summary ────────────────────── */}
      <div className="sr-only" role="img" aria-label="Cinematic transformation sequence: a mechanical truck transforms into a humanoid robot through 69 scroll-driven frames.">
        <p>Scroll to experience the transformation sequence frame by frame.</p>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// PHASE RENDERERS
// ═══════════════════════════════════════════════════════════════════

function PresencePhase({ phase }: { phase: (typeof HUD_PHASES)[0] }) {
  const lines = phase.title.split("\n");
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-full bg-[var(--color-accent-metal)] pulse-dot" />
        <span className="font-[family-name:var(--font-heading)] text-[9px] tracking-[0.4em] text-[var(--color-accent-metal)]">
          COMBAT DESIGNATION: ACTIVE
        </span>
      </div>
      <h1 className="font-[family-name:var(--font-heading)] text-6xl sm:text-7xl md:text-9xl lg:text-[10rem] font-bold tracking-[-0.05em] leading-[0.82] uppercase">
        <span className="block text-white mb-2">{lines[0]}</span>
        <span className="block text-[var(--color-accent-metal)] glow-red">
          {lines[1]}
        </span>
      </h1>
      {phase.subtitle && (
        <p className="font-[family-name:var(--font-body)] text-sm md:text-base tracking-[0.08em] text-[var(--color-white-alpha-50)] max-w-md mt-6">
          {phase.subtitle}
        </p>
      )}
    </div>
  );
}

function TransformPhase({ phase }: { phase: (typeof HUD_PHASES)[0] }) {
  const lines = phase.title.split("\n");
  return (
    <div>
      <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight leading-[0.92] uppercase mb-8">
        <span className="block text-white">{lines[0]}</span>
        <span className="block text-[var(--color-accent-metal)] glow-red">
          {lines[1]}
        </span>
      </h2>
      {phase.readouts && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl">
          {phase.readouts.map((r) => (
            <div
              key={r.label}
              className="border border-[var(--color-white-alpha-08)] p-3 bg-[rgba(11,11,11,0.4)] backdrop-blur-sm"
            >
              <span className="font-[family-name:var(--font-heading)] text-[7px] tracking-[0.3em] text-[var(--color-white-alpha-40)] block mb-1">
                {r.label}
              </span>
              <span className="font-[family-name:var(--font-body)] text-xs md:text-sm text-white tracking-wide">
                {r.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function PeakPhase({ phase }: { phase: (typeof HUD_PHASES)[0] }) {
  const lines = phase.title.split("\n");
  return (
    <div>
      <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight leading-[0.92] uppercase mb-8">
        <span className="block text-white">{lines[0]}</span>
        <span className="block text-[var(--color-accent-metal)] glow-red">
          {lines[1]}
        </span>
      </h2>
      {phase.readouts && (
        <div className="grid grid-cols-3 gap-px max-w-xl bg-[var(--color-white-alpha-05)] border border-[var(--color-white-alpha-08)]">
          {phase.readouts.map((r) => (
            <div
              key={r.label}
              className="bg-[rgba(11,11,11,0.6)] backdrop-blur-sm px-4 py-3"
            >
              <span className="font-[family-name:var(--font-heading)] text-[7px] tracking-[0.3em] text-[var(--color-accent-metal)] block mb-1">
                {r.label}
              </span>
              <span className="font-[family-name:var(--font-body)] text-xs md:text-sm text-white font-medium">
                {r.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ArrivalPhase({ phase }: { phase: (typeof HUD_PHASES)[0] }) {
  const lines = phase.title.split("\n");
  return (
    <div className="flex flex-col items-center text-center w-full">
      <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-[0.12em] leading-[0.92] uppercase glow-red">
        <span className="block">{lines[0]}</span>
        <span className="block">{lines[1]}</span>
      </h2>
      {phase.subtitle && (
        <p className="font-[family-name:var(--font-heading)] text-xs md:text-sm tracking-[0.3em] text-[var(--color-white-alpha-50)] mt-6">
          {phase.subtitle}
        </p>
      )}
      <div className="mt-10 pointer-events-auto">
        <a
          href="#about"
          className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.25em] uppercase text-white border border-[var(--color-accent-metal)] px-8 py-3.5 hover:bg-[var(--color-accent-metal)] transition-all duration-500 hover:shadow-[0_0_40px_rgba(183,28,28,0.3)] inline-flex items-center gap-3"
        >
          EXPLORE PRIME
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}
