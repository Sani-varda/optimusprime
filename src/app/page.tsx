"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import TransformerScrollCanvas from "@/components/TransformerScrollCanvas";
import TransformerExperience from "@/components/TransformerExperience";
import {
  HERO_IMAGES,
  STATS,
  SPECS,
  FEATURES,
  ARSENAL,
  MISSION_LOGS,
} from "@/data/transformerData";

// ─── Animated Section Wrapper ───────────────────────────────────────
function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

// ─── Section Label ──────────────────────────────────────────────────
function SectionLabel({
  text,
  centered,
}: {
  text: string;
  centered?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 mb-10 ${
        centered ? "justify-center" : ""
      }`}
    >
      <div className="w-8 h-px bg-[var(--color-accent-metal)] glow-line" />
      <span className="font-[family-name:var(--font-heading)] text-[9px] tracking-[0.4em] uppercase text-[var(--color-accent-metal)]">
        {text}
      </span>
      {!centered && (
        <div className="flex-1 h-px bg-[var(--color-white-alpha-05)]" />
      )}
      {centered && (
        <div className="w-8 h-px bg-[var(--color-accent-metal)] glow-line" />
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// SCROLL-DRIVEN CANVAS HERO — Single scroll source
// ═══════════════════════════════════════════════════════════════════
function CanvasHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={containerRef} className="h-[500vh] relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <TransformerScrollCanvas scrollYProgress={scrollYProgress} />
        <TransformerExperience scrollYProgress={scrollYProgress} />
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// STATS BAR
// ═══════════════════════════════════════════════════════════════════
function StatsBar() {
  return (
    <section className="relative z-10 bg-[var(--color-neutral-steel)] border-y border-[var(--color-white-alpha-05)]">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat, i) => (
          <AnimatedSection
            key={stat.label}
            delay={i * 0.1}
            className={`px-6 md:px-10 py-8 md:py-10 ${
              i < STATS.length - 1
                ? "md:border-r border-[var(--color-white-alpha-05)]"
                : ""
            }`}
          >
            <div className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl font-bold text-white mb-1">
              {stat.value}
              {stat.suffix && (
                <span className="text-xs text-[var(--color-accent-metal)] ml-1">
                  {stat.suffix}
                </span>
              )}
            </div>
            <div className="font-[family-name:var(--font-heading)] text-[8px] tracking-[0.35em] text-[var(--color-white-alpha-40)]">
              {stat.label}
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// ABOUT SECTION
// ═══════════════════════════════════════════════════════════════════
function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 overflow-hidden flex flex-col items-center w-full"
    >
      <div className="absolute inset-0 grid-bg" />
      <div className="relative z-10 w-full px-6 md:px-12 flex flex-col items-center">
        <AnimatedSection className="text-center mb-4 flex flex-col items-center w-full">
          <SectionLabel text="THE LEGEND" centered />
          <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-6xl font-bold tracking-tight uppercase">
            COMMANDER{" "}
            <span className="text-[var(--color-accent-metal)] glow-red">
              OPTIMUS PRIME
            </span>
          </h2>
        </AnimatedSection>

        <div className="flex flex-col items-center text-center gap-4 md:gap-6 w-full max-w-[1440px] mx-auto">
          {/* Image */}
          <AnimatedSection delay={0.2} className="w-full">
            <div className="relative aspect-video w-full mx-auto">
              <div className="absolute -inset-4 bg-[var(--color-accent-metal)]/5 blur-3xl rounded-full" />
              <div className="relative h-full w-full overflow-hidden border border-[var(--color-white-alpha-05)]">
                <Image
                  src={HERO_IMAGES.about_hero}
                  alt="Optimus Prime Knight Head"
                  fill
                  className="object-contain object-center"
                  quality={95}
                />
              </div>
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t border-l border-[var(--color-accent-metal)]" />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b border-r border-[var(--color-accent-metal)]" />
            </div>
          </AnimatedSection>

          {/* Text */}
          <div className="space-y-8 flex flex-col items-center">
            <AnimatedSection delay={0.3}>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight uppercase leading-tight">
                FORGED IN THE
                <br />
                <span className="text-[var(--color-accent-metal)] glow-red">
                  FIRES OF CYBERTRON
                </span>
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <p className="font-[family-name:var(--font-body)] text-sm md:text-base leading-relaxed text-[var(--color-white-alpha-50)] max-w-lg mx-auto">
                The last of the Knight Primes. Carrying the Matrix of Leadership
                and the Knight&apos;s Temenos Sword, Optimus Prime stands as the
                ultimate guardian — a 28-foot Cybertronian warrior whose
                transformation defies the laws of physics.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.5}>
              <p className="font-[family-name:var(--font-body)] text-sm md:text-base leading-relaxed text-[var(--color-white-alpha-40)] max-w-lg mx-auto">
                Every plate of armor tells a story. Every scar is a battle won.
                This is not a machine — this is a civilization&apos;s last hope,
                rendered in living metal and powered by a spark that refuses to
                die.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.6} className="w-full">
              <div className="flex items-center justify-center gap-6 pt-4 max-w-md mx-auto">
                <div className="h-px flex-1 bg-[var(--color-white-alpha-05)]" />
                <span className="font-[family-name:var(--font-heading)] text-[9px] tracking-[0.3em] text-[var(--color-white-alpha-40)]">
                  TILL ALL ARE ONE
                </span>
                <div className="h-px flex-1 bg-[var(--color-white-alpha-05)]" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// SPECS GRID
// ═══════════════════════════════════════════════════════════════════
function SpecsSection() {
  return (
    <section
      id="specs"
      className="relative pt-24 md:pt-32 pb-16 bg-[var(--color-neutral-steel)] flex flex-col items-center w-full"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-center">
        <AnimatedSection className="text-center mb-16 flex flex-col items-center w-full">
          <SectionLabel text="TECHNICAL SPECIFICATIONS" centered />
          <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-5xl font-bold tracking-tight uppercase">
            CHASSIS &{" "}
            <span className="text-[var(--color-accent-metal)] glow-red">
              SYSTEMS
            </span>
          </h2>
        </AnimatedSection>

        {/* The Requested Blank Space Image */}
        <AnimatedSection delay={0.2} className="w-full mb-24 md:mb-32">
          <div className="relative aspect-video md:aspect-[21/9] w-full overflow-hidden border border-[var(--color-white-alpha-05)] bg-[var(--color-base-dark)]">
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-neutral-steel)] via-transparent to-transparent z-10 opacity-80" />
            <Image
              src="/images/optimus-specs-v2.jpg"
              alt="Optimus Prime Specs Overview"
              fill
              className="object-cover object-top opacity-60 hover:opacity-100 transition-opacity duration-700"
              quality={95}
            />
            <div className="absolute -top-3 -left-3 w-6 h-6 border-t border-l border-[var(--color-accent-metal)] z-20" />
            <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b border-r border-[var(--color-accent-metal)] z-20" />
          </div>
        </AnimatedSection>

        {/* Sub Topics Organized in Columns */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {Object.entries(SPECS).map(([category, items], catIdx) => (
            <div key={category} className="space-y-10">
              <AnimatedSection
                delay={catIdx * 0.1 + 0.3}
                className="text-center flex flex-col items-center"
              >
                <h3 className="text-[12px] tracking-[0.3em] font-bold text-[var(--color-accent-metal)] uppercase mb-6">
                  {category}
                </h3>
                <div className="w-12 h-[2px] bg-[var(--color-accent-metal)] mx-auto mb-8" />
              </AnimatedSection>
              <div className="flex flex-col gap-2 w-full">
                {items.map((spec, i) => (
                  <AnimatedSection
                    key={spec.label}
                    delay={catIdx * 0.1 + i * 0.05 + 0.3}
                    className="bg-[var(--color-base-dark)] p-6 md:p-8 group hover:bg-[var(--color-neutral-carbon)] transition-all duration-500 relative overflow-hidden flex flex-col items-start border border-transparent hover:border-[var(--color-white-alpha-05)]"
                  >
                    <div className="absolute top-0 left-0 w-0 h-[2px] bg-[var(--color-accent-metal)] group-hover:w-full transition-all duration-700" />
                    <span className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.3em] text-[var(--color-white-alpha-40)] block mb-2 uppercase">
                      {spec.label}
                    </span>
                    <span className="font-[family-name:var(--font-body)] text-base md:text-lg text-white font-medium tracking-wide">
                      {spec.value}
                    </span>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// FEATURES / CAPABILITIES
// ═══════════════════════════════════════════════════════════════════
function FeaturesSection() {
  return (
    <section
      id="gallery"
      className="relative py-48 md:py-64 overflow-hidden flex flex-col items-center w-full"
    >
      <div className="absolute inset-0 grid-bg" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-center">
        <AnimatedSection className="text-center mb-24 flex flex-col items-center w-full">
          <SectionLabel text="CORE FEATURES" centered />
          <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-6xl font-bold tracking-tight uppercase">
            TACTICAL{" "}
            <span className="text-[var(--color-accent-metal)] glow-red">
              CAPABILITIES
            </span>
          </h2>
        </AnimatedSection>

        <div className="flex flex-col gap-10 max-w-2xl mx-auto w-full">
          {FEATURES.map((feature, i) => (
            <AnimatedSection
              key={feature.title}
              delay={i * 0.12}
              className="w-full"
            >
              <div className="feature-card p-8 md:p-10 h-full relative overflow-hidden group flex flex-col items-center text-center">
                <div className="flex items-center justify-center gap-2 mb-6 w-full">
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-metal)]" />
                  <span className="font-[family-name:var(--font-heading)] text-[8px] tracking-[0.35em] text-[var(--color-accent-metal)]">
                    {feature.tag}
                  </span>
                </div>

                <span className="absolute top-8 right-8 font-[family-name:var(--font-heading)] text-6xl md:text-7xl font-bold text-[var(--color-white-alpha-03)] select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h3 className="font-[family-name:var(--font-heading)] text-sm md:text-base tracking-[0.08em] uppercase text-white mb-4 relative z-10 w-full">
                  {feature.title}
                </h3>

                <p className="font-[family-name:var(--font-body)] text-sm leading-relaxed text-[var(--color-white-alpha-40)] relative z-10 max-w-sm mx-auto">
                  {feature.description}
                </p>

                <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-[var(--color-accent-metal)] group-hover:w-full transition-all duration-700 glow-line" />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// CINEMATIC FULL-WIDTH IMAGE BREAK
// ═══════════════════════════════════════════════════════════════════
function CinematicBreak() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section
      ref={ref}
      className="relative h-[60vh] md:h-[80vh] overflow-hidden bg-black"
    >
      <motion.div className="absolute inset-0 opacity-60" style={{ y }}>
        <Image
          src={HERO_IMAGES.knight_head}
          alt="Optimus Head"
          fill
          className="object-cover"
          quality={90}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      <div className="absolute inset-0 flex items-center justify-center">
        <AnimatedSection className="text-center">
          <p className="font-[family-name:var(--font-heading)] text-2xl md:text-4xl lg:text-6xl tracking-[0.2em] uppercase text-white glow-red font-bold">
            FREEDOM IS THE RIGHT
          </p>
          <p className="font-[family-name:var(--font-heading)] text-sm md:text-md tracking-[0.4em] text-[var(--color-white-alpha-40)] mt-6">
            OF ALL SENTIENT BEINGS
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── ARSENAL SECTION ────────────────────────────────────────────────
function ArsenalSection() {
  return (
    <section
      id="arsenal"
      className="relative py-24 md:py-32 bg-black overflow-hidden flex flex-col items-center w-full"
    >
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="max-w-[100rem] mx-auto px-6 md:px-16 relative z-10 w-full flex flex-col items-center">
        <AnimatedSection className="text-center mb-32 flex flex-col items-center w-full">
          <SectionLabel text="TACTICAL ARSENAL" centered />
          <h2 className="font-[family-name:var(--font-heading)] text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight uppercase">
            PRIME{" "}
            <span className="text-[var(--color-accent-metal)] glow-red">
              WEAPONRY
            </span>
          </h2>
          <div className="w-16 h-px bg-[var(--color-accent-metal)] mx-auto mt-10 glow-line" />
        </AnimatedSection>

        <div className="flex flex-col gap-12 max-w-3xl mx-auto w-full">
          {ARSENAL.map((item, i) => (
            <AnimatedSection
              key={item.name}
              delay={i * 0.2}
              className="flex"
            >
              <div className="feature-card p-12 md:p-16 group flex flex-col h-full w-full items-center text-center">
                <div className="flex flex-col items-center justify-center mb-8 w-full">
                  <div className="flex flex-col items-center mb-4">
                    <span className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.3em] text-[var(--color-accent-metal)] uppercase block mb-2">
                      {item.type}
                    </span>
                    <h3 className="font-[family-name:var(--font-heading)] text-xl md:text-2xl font-bold text-white tracking-wider">
                      {item.name}
                    </h3>
                  </div>
                  <div className="w-12 h-12 border border-[var(--color-white-alpha-10)] flex items-center justify-center group-hover:border-[var(--color-accent-metal)] transition-colors rounded-full">
                    <span className="text-[10px] text-[var(--color-white-alpha-40)]">
                      0{i + 1}
                    </span>
                  </div>
                </div>

                <p className="font-[family-name:var(--font-body)] text-sm text-[var(--color-white-alpha-50)] leading-relaxed mb-10 max-w-md mx-auto">
                  {item.description}
                </p>

                <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[var(--color-white-alpha-05)] w-full">
                  {item.stats.map((s) => (
                    <div key={s.label}>
                      <span className="block text-[8px] tracking-[0.2em] text-[var(--color-white-alpha-30)] uppercase mb-1">
                        {s.label}
                      </span>
                      <span className="text-xs text-white font-medium">
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TIMELINE SECTION ───────────────────────────────────────────────
function TimelineSection() {
  return (
    <section className="relative py-48 md:py-64 overflow-hidden bg-[var(--color-base-dark)] flex flex-col items-center w-full">
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full flex flex-col items-center">
        <AnimatedSection className="text-center mb-32 flex flex-col items-center w-full">
          <SectionLabel text="ENGAGEMENT LOGS" centered />
          <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-6xl font-bold uppercase tracking-tight">
            MISSION{" "}
            <span className="text-[var(--color-accent-metal)] glow-red">
              STATUS LOG
            </span>
          </h2>
        </AnimatedSection>

        <div className="relative max-w-2xl mx-auto w-full">
          <div className="absolute left-1/2 -ml-px top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[var(--color-white-alpha-10)] to-transparent" />

          <div className="space-y-16">
            {MISSION_LOGS.map((log, i) => (
              <AnimatedSection
                key={log.year}
                delay={i * 0.1}
                className="w-full flex justify-center"
              >
                <div className="relative flex flex-col items-center w-full">
                  <div className="w-full px-4 relative z-10">
                    <div className="p-8 md:p-12 bg-[var(--color-neutral-steel)]/90 backdrop-blur-sm border border-[var(--color-white-alpha-05)] hover:border-[var(--color-accent-metal)] transition-colors duration-500 flex flex-col items-center text-center">
                      <span className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.4em] text-[var(--color-accent-metal)] mb-2 block font-bold">
                        {log.year}
                      </span>
                      <h4 className="font-[family-name:var(--font-heading)] text-sm md:text-base font-bold text-white mb-3 uppercase tracking-wider">
                        {log.title}
                      </h4>
                      <p className="font-[family-name:var(--font-body)] text-xs text-[var(--color-white-alpha-40)] leading-relaxed max-w-md mx-auto">
                        {log.details}
                      </p>
                      <div className="mt-6 pt-6 border-t border-[var(--color-white-alpha-05)] flex items-center justify-center gap-2 w-full">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                        <span className="text-[8px] tracking-[0.2em] text-[var(--color-white-alpha-30)] uppercase">
                          STATUS: {log.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// FOOTER / CONTACT
// ═══════════════════════════════════════════════════════════════════

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/moonlitarc_ai/",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/moonlitarc",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-3 7h-1.924c-.615 0-1.076.252-1.076.889v1.111h3l-.238 3h-2.762v8h-3v-8h-2v-3h2v-1.923c0-2.022 1.064-3.077 3.461-3.077h2.539v3z"/>
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com/moonlitarc09",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/moonlitarc",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003zM7.12 20.452H3.558V9h3.562v11.452zM5.34 7.433a2.062 2.062 0 110-4.125 2.063 2.063 0 010 4.125zm15.112 13.019h-3.558v-5.569c0-1.328-.024-3.037-1.852-3.037-1.851 0-2.133 1.449-2.133 2.943v5.663H9.356V9h3.414v1.566h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.281z"/>
      </svg>
    ),
  },
];

function Footer() {
  return (
    <footer
      id="contact"
      className="relative py-32 md:py-48 bg-[var(--color-neutral-steel)] border-t border-[var(--color-white-alpha-05)]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-end">
          <AnimatedSection>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-[var(--color-accent-metal)] pulse-dot" />
              <span className="font-[family-name:var(--font-heading)] text-[9px] tracking-[0.4em] text-[var(--color-accent-metal)]">
                TRANSMISSION OPEN
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight uppercase leading-[0.9] mb-8">
              READY TO
              <br />
              <span className="text-[var(--color-accent-metal)] glow-red">
                DEPLOY?
              </span>
            </h2>
            <p className="font-[family-name:var(--font-body)] text-sm md:text-base text-[var(--color-white-alpha-40)] max-w-md leading-relaxed">
              The Matrix is waiting. Whether you need a cinematic showcase or a
              tactical digital presence, the Prime is standing by for your next
              deployment.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="flex md:justify-end">
            <a
              href="mailto:prime@autobots.hq"
              className="group font-[family-name:var(--font-heading)] tracking-extreme uppercase text-white border-2 border-[var(--color-accent-metal)] px-12 py-6 hover:bg-[var(--color-accent-metal)] transition-all duration-500 hover:shadow-[0_0_50px_rgba(183,28,28,0.4)] inline-flex items-center gap-4"
            >
              INITIATE CONTACT
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </AnimatedSection>
        </div>

        {/* Bottom bar */}
        {/* Bottom bar */}
        <div className="mt-32 pt-8 border-t border-[var(--color-white-alpha-05)] flex flex-col lg:flex-row items-center justify-between gap-8 h-auto lg:h-16">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
            <div className="flex items-center gap-4">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-metal)]" />
              <span className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.3em] text-[var(--color-white-alpha-30)] uppercase">
                AUTOBOT COMMAND // 2026
              </span>
            </div>
            <div className="hidden md:block w-px h-4 bg-[var(--color-white-alpha-20)]" />
            <div className="flex gap-6">
              <span className="font-[family-name:var(--font-body)] text-[10px] tracking-[0.1em] text-[var(--color-white-alpha-20)] uppercase">
                Encrypted Transmission
              </span>
              <span className="font-[family-name:var(--font-body)] text-[10px] tracking-[0.1em] text-[var(--color-white-alpha-20)] uppercase">
                Till All Are One
              </span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8 opacity-80 mt-8 lg:mt-0">
             
             {/* Social Clusters */}
             <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit MoonLIT Arc on ${social.name}`}
                    className="w-10 h-10 rounded-full border border-[var(--color-white-alpha-20)] flex items-center justify-center text-[var(--color-white-alpha-40)] hover:text-white hover:border-[var(--color-accent-metal)] hover:bg-[var(--color-accent-metal)]/10 transition-all duration-300 transform hover:scale-110"
                  >
                    {social.icon}
                  </a>
                ))}
             </div>

             <div className="hidden lg:block w-px h-6 bg-[var(--color-white-alpha-20)]" />

             {/* Vercel Website Hyperlink Wrapper */}
             <a
               href="https://moonlitarc.vercel.app/"
               target="_blank"
               rel="noopener noreferrer"
               className="flex flex-row items-center gap-4 group hover:opacity-100 transition-opacity duration-500"
             >
               <span className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.3em] text-[var(--color-white-alpha-50)] uppercase whitespace-nowrap group-hover:text-white transition-colors duration-300">
                 Developed by <span className="text-white font-bold ml-1 tracking-widest text-[var(--color-accent-metal)] group-hover:glow-red">MoonLIT Arc</span>
               </span>
               <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[var(--color-white-alpha-20)] grayscale group-hover:grayscale-0 group-hover:border-[var(--color-accent-metal)] transition-all duration-500">
                 <Image src="/images/moonlit-stamp.jpg" alt="MoonLIT Arc Stamp" fill className="object-cover" />
               </div>
             </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ═══════════════════════════════════════════════════════════════════
// PAGE ORCHESTRATOR — Canvas Hero + Traditional Sections
// ═══════════════════════════════════════════════════════════════════
export default function Page() {
  return (
    <main className="bg-[var(--color-base-dark)] selection:bg-[var(--color-accent-metal)] selection:text-white pb-32 flex flex-col items-center w-full">
      <Navbar />
      <div className="w-full">
        <CanvasHero />
      </div>
      <div className="w-full flex justify-center border-y border-[var(--color-white-alpha-05)] bg-[var(--color-neutral-steel)]">
        <StatsBar />
      </div>

      {/* ─── Traditional sections below ──────────────────────────── */}
      <div className="relative z-20 shadow-[0_-100px_100px_rgba(0,0,0,0.9)] w-full flex flex-col items-center">
        <AboutSection />
        <SpecsSection />
        <ArsenalSection />
        <FeaturesSection />
        <TimelineSection />
        <Footer />
      </div>
    </main>
  );
}
