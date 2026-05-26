import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import type React from "react";
import { useEffect, useRef, useState } from "react";

const MILESTONES = [
  {
    year: "2023",
    label: "Started Coding Journey",
    icon: "🌱",
    desc: "Wrote my first line of code and fell in love with building things on the internet.",
    current: false,
  },
  {
    year: "2024",
    label: "Built First 10 Websites",
    icon: "🚀",
    desc: "Launched 10 real-world websites, each one cleaner and faster than the last.",
    current: false,
  },
  {
    year: "2025",
    label: "Entered Full Stack Dev",
    icon: "⚡",
    desc: "Mastered React, TypeScript, and backend development — building complete digital products.",
    current: false,
  },
  {
    year: "2026",
    label: "AI & Automation",
    icon: "🤖",
    desc: "Building AI assistants, workflow automations, and futuristic digital experiences.",
    current: true,
  },
];

const TECH_CHIPS = [
  { name: "HTML", emoji: "🌐" },
  { name: "CSS", emoji: "🎨" },
  { name: "JS", emoji: "⚡" },
  { name: "TypeScript", emoji: "🔷" },
  { name: "React", emoji: "⚛️" },
  { name: "Next.js", emoji: "▲" },
  { name: "Python", emoji: "🐍" },
  { name: "AI", emoji: "🤖" },
];

function AnimatedCounter({
  target,
  suffix = "",
}: { target: number | string; suffix?: string }) {
  const [val, setVal] = useState(0);
  const [started, setStarted] = useState(false);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = counterRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.5 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started || typeof target !== "number") return;
    let frame: number;
    const duration = 1600;
    const startTime = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setVal(Math.round(eased * (target as number)));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [started, target]);

  return (
    <span ref={counterRef}>
      {typeof target === "number" ? val : target}
      {suffix}
    </span>
  );
}

// data defined above

export function AboutSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.08 });

  return (
    <>
      <style>{`
        @keyframes timeline-grow {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }
        @keyframes pulse-ring {
          0% { box-shadow: 0 0 0 0 oklch(0.62 0.27 42 / 0.5); }
          70% { box-shadow: 0 0 0 10px oklch(0.62 0.27 42 / 0); }
          100% { box-shadow: 0 0 0 0 oklch(0.62 0.27 42 / 0); }
        }
        .about-glow-blob {
          position: absolute;
          border-radius: 9999px;
          filter: blur(80px);
          pointer-events: none;
          z-index: 0;
        }
        .bento-glass {
          background: rgba(255,255,255,0.72);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid oklch(0.62 0.27 42 / 0.14);
          border-radius: 20px;
          box-shadow: 0 4px 24px oklch(0.62 0.27 42 / 0.08), 0 1px 0 rgba(255,255,255,0.9) inset;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .bento-glass:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 40px oklch(0.62 0.27 42 / 0.15), 0 1px 0 rgba(255,255,255,0.9) inset;
        }
        .timeline-line-bar {
          transform-origin: top;
          animation: timeline-grow 1.2s cubic-bezier(0.4,0,0.2,1) 0.4s both;
        }
        .current-dot {
          animation: pulse-ring 2s infinite;
        }
        .chip-glass {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 600;
          background: oklch(0.62 0.27 42 / 0.08);
          border: 1px solid oklch(0.62 0.27 42 / 0.22);
          color: oklch(0.45 0.22 42);
          white-space: nowrap;
          transition: background 0.2s, transform 0.2s;
        }
        .chip-glass:hover {
          background: oklch(0.62 0.27 42 / 0.16);
          transform: translateY(-2px);
        }
        .stat-number {
          font-family: var(--font-display);
          font-size: 2.25rem;
          font-weight: 900;
          line-height: 1;
          background: linear-gradient(135deg, oklch(0.52 0.26 40), oklch(0.72 0.24 50));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>

      <section
        id="about"
        ref={ref as React.RefObject<HTMLElement>}
        className="relative overflow-hidden"
        style={{ padding: "100px 0 120px", background: "oklch(0.99 0.006 42)" }}
        data-ocid="about.section"
      >
        {/* Glow blobs */}
        <div
          className="about-glow-blob"
          style={{
            width: 520,
            height: 520,
            top: -80,
            right: -100,
            background: "oklch(0.62 0.27 42 / 0.09)",
          }}
          aria-hidden="true"
        />
        <div
          className="about-glow-blob"
          style={{
            width: 400,
            height: 400,
            bottom: -60,
            left: -80,
            background: "oklch(0.72 0.20 50 / 0.07)",
          }}
          aria-hidden="true"
        />
        <div
          className="about-glow-blob"
          style={{
            width: 200,
            height: 200,
            top: "50%",
            left: "50%",
            background: "oklch(0.62 0.27 42 / 0.05)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10">
          {/* ── Section Header ── */}
          <div
            className="text-center mb-20"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "none" : "translateY(24px)",
              transition: "opacity 0.7s ease, transform 0.7s ease",
            }}
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{
                border: "1px solid oklch(0.62 0.27 42 / 0.3)",
                background: "oklch(0.62 0.27 42 / 0.06)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "oklch(0.62 0.27 42)" }}
              />
              <span
                className="text-xs font-bold uppercase tracking-[0.22em] font-body"
                style={{ color: "oklch(0.52 0.24 42)" }}
              >
                About Me
              </span>
            </div>
            <h2
              className="font-display font-black tracking-tight"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                lineHeight: 1.08,
              }}
            >
              <span className="block text-foreground">The Developer</span>
              <span
                className="block"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.52 0.26 40) 0%, oklch(0.72 0.24 50) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Story
              </span>
            </h2>
            <p className="mt-4 text-lg font-body text-muted-foreground max-w-sm mx-auto">
              Coding the future, one project at a time
            </p>
          </div>

          {/* ── Two-column layout ── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* LEFT: Bento Grid */}
            <div
              className="grid grid-cols-2 gap-4 auto-rows-auto"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "none" : "translateX(-28px)",
                transition:
                  "opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s",
              }}
              data-ocid="about.bento_grid"
            >
              {/* Large bio card — col-span-2 */}
              <div
                className="bento-glass col-span-2 p-7 flex items-start gap-5"
                data-ocid="about.bio_card"
              >
                <div
                  className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-black font-display"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.62 0.27 42), oklch(0.75 0.22 52))",
                    color: "white",
                    boxShadow: "0 6px 20px oklch(0.62 0.27 42 / 0.35)",
                    letterSpacing: "-0.02em",
                  }}
                  aria-label="Mariyam Babbar initials"
                >
                  MB
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-base font-black font-display text-foreground">
                      Mariyam Babbar
                    </span>
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                      style={{
                        background: "oklch(0.62 0.27 42 / 0.1)",
                        color: "oklch(0.52 0.24 42)",
                      }}
                    >
                      Age 14
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed font-body text-muted-foreground">
                    I'm Mariyam, a 14-year-old Full Stack Developer who has
                    built 70+ websites. I combine creativity with technology to
                    build clean, functional, and futuristic digital experiences.
                  </p>
                </div>
              </div>

              {/* Stat: 70+ Websites */}
              <div
                className="bento-glass p-6 flex flex-col gap-2 relative overflow-hidden"
                data-ocid="about.stat_websites"
              >
                <div
                  className="absolute -top-4 -right-4 text-5xl opacity-10"
                  aria-hidden="true"
                >
                  ✨
                </div>
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-1"
                  style={{ background: "oklch(0.62 0.27 42 / 0.12)" }}
                >
                  <span className="text-lg">🚀</span>
                </div>
                <div className="stat-number">
                  <AnimatedCounter target={70} suffix="+" />
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider font-body text-muted-foreground">
                  Websites Built
                </div>
              </div>

              {/* Stat: 2+ Years */}
              <div
                className="bento-glass p-6 flex flex-col gap-2 relative overflow-hidden"
                data-ocid="about.stat_years"
              >
                <div
                  className="absolute -top-4 -right-4 text-5xl opacity-10"
                  aria-hidden="true"
                >
                  💻
                </div>
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-1"
                  style={{ background: "oklch(0.62 0.27 42 / 0.12)" }}
                >
                  <span className="text-lg">⏱️</span>
                </div>
                <div className="stat-number">
                  <AnimatedCounter target={3} suffix="+" />
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider font-body text-muted-foreground">
                  Yrs Experience
                </div>
              </div>

              {/* Tech stack chips — col-span-2 */}
              <div
                className="bento-glass col-span-2 p-5"
                data-ocid="about.tech_stack"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="text-xs font-bold uppercase tracking-[0.2em] font-body"
                    style={{ color: "oklch(0.52 0.24 42)" }}
                  >
                    Tech Stack
                  </span>
                  <div
                    className="flex-1 h-px"
                    style={{ background: "oklch(0.62 0.27 42 / 0.15)" }}
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {TECH_CHIPS.map((chip) => (
                    <span key={chip.name} className="chip-glass">
                      <span role="img" aria-label={chip.name}>
                        {chip.emoji}
                      </span>
                      {chip.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Age card */}
              <div
                className="bento-glass p-5 flex flex-col items-center justify-center text-center gap-1"
                data-ocid="about.stat_age"
              >
                <span
                  className="text-3xl mb-1"
                  role="img"
                  aria-label="birthday cake"
                >
                  🎂
                </span>
                <div className="stat-number">
                  <AnimatedCounter target={14} />
                </div>
                <div className="text-xs font-semibold font-body text-muted-foreground uppercase tracking-wider">
                  Years Old
                </div>
              </div>

              {/* Grade card */}
              <div
                className="bento-glass p-5 flex flex-col items-center justify-center text-center gap-1"
                data-ocid="about.stat_grade"
              >
                <span
                  className="text-3xl mb-1"
                  role="img"
                  aria-label="graduation cap"
                >
                  🎓
                </span>
                <div className="stat-number">7th</div>
                <div className="text-xs font-semibold font-body text-muted-foreground uppercase tracking-wider">
                  Grade
                </div>
              </div>
            </div>

            {/* RIGHT: Timeline + Mission */}
            <div
              className="flex flex-col gap-8"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "none" : "translateX(28px)",
                transition:
                  "opacity 0.7s ease 0.28s, transform 0.7s ease 0.28s",
              }}
              data-ocid="about.timeline_column"
            >
              <div
                className="rounded-3xl p-7 relative overflow-hidden"
                style={{
                  background: "rgba(255,255,255,0.65)",
                  backdropFilter: "blur(24px)",
                  WebkitBackdropFilter: "blur(24px)",
                  border: "1px solid oklch(0.62 0.27 42 / 0.15)",
                  boxShadow:
                    "0 8px 48px oklch(0.62 0.27 42 / 0.1), 0 1px 0 rgba(255,255,255,0.85) inset",
                }}
              >
                <div
                  className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle, oklch(0.62 0.27 42 / 0.12) 0%, transparent 70%)",
                  }}
                  aria-hidden="true"
                />
                <h3
                  className="text-sm font-bold uppercase tracking-[0.2em] font-body mb-7"
                  style={{ color: "oklch(0.52 0.24 42)" }}
                >
                  My Journey
                </h3>

                <div className="relative" data-ocid="about.timeline">
                  <div
                    className="absolute left-[18px] top-5 bottom-5 w-0.5 timeline-line-bar"
                    style={{
                      background:
                        "linear-gradient(to bottom, oklch(0.62 0.27 42 / 0.5), oklch(0.62 0.27 42 / 0.05))",
                    }}
                    aria-hidden="true"
                  />

                  {MILESTONES.map((m, i) => (
                    <div
                      key={m.year}
                      className="relative flex items-start gap-5 mb-7 last:mb-0"
                      style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? "none" : "translateX(16px)",
                        transition: `opacity 0.5s ease ${0.4 + i * 0.12}s, transform 0.5s ease ${0.4 + i * 0.12}s`,
                      }}
                      data-ocid={`about.milestone.${i + 1}`}
                    >
                      <div className="flex-shrink-0 relative z-10">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-base ${m.current ? "current-dot" : ""}`}
                          style={{
                            background: m.current
                              ? "linear-gradient(135deg, oklch(0.62 0.27 42), oklch(0.75 0.22 52))"
                              : "oklch(0.62 0.27 42 / 0.12)",
                            border: m.current
                              ? "none"
                              : "2px solid oklch(0.62 0.27 42 / 0.3)",
                            boxShadow: m.current
                              ? "0 0 14px oklch(0.62 0.27 42 / 0.45)"
                              : "none",
                          }}
                        >
                          {m.icon}
                        </div>
                      </div>
                      <div className="flex-1 pt-0.5">
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className="text-xs font-black font-mono tracking-wider"
                            style={{ color: "oklch(0.52 0.24 42)" }}
                          >
                            {m.year}
                          </span>
                          {m.current && (
                            <span
                              className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                              style={{
                                background: "oklch(0.62 0.27 42 / 0.15)",
                                color: "oklch(0.48 0.22 42)",
                              }}
                            >
                              Now
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-bold text-foreground font-display mb-1">
                          {m.label}
                        </p>
                        <p className="text-xs leading-relaxed font-body text-muted-foreground">
                          {m.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mission Statement */}
              <div
                className="relative rounded-2xl p-6 overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.62 0.27 42 / 0.06) 0%, oklch(0.75 0.20 52 / 0.08) 100%)",
                  border: "1px solid oklch(0.62 0.27 42 / 0.18)",
                  backdropFilter: "blur(16px)",
                }}
                data-ocid="about.mission_card"
              >
                <div
                  className="absolute -top-4 left-4 font-display font-black select-none"
                  style={{
                    fontSize: "7rem",
                    color: "oklch(0.62 0.27 42)",
                    opacity: 0.12,
                    lineHeight: 1,
                  }}
                  aria-hidden="true"
                >
                  &#8220;
                </div>
                <blockquote className="relative z-10 text-base md:text-lg italic font-display font-semibold leading-snug text-foreground">
                  My goal is to combine AI with modern web technology to build
                  experiences that feel like the future —{" "}
                  <span
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.52 0.26 40), oklch(0.72 0.24 50))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    today.
                  </span>
                </blockquote>
                <div className="mt-4 flex items-center gap-2.5">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.62 0.27 42), oklch(0.75 0.22 52))",
                      color: "white",
                    }}
                  >
                    M
                  </div>
                  <span
                    className="text-xs font-bold font-body"
                    style={{ color: "oklch(0.52 0.24 42)" }}
                  >
                    Mariyam Babbar, Age 14
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
