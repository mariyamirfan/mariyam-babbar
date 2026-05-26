import { useEffect, useRef, useState } from "react";
import type React from "react";

function useAnimatedCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) ** 4;
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [started, target, duration]);

  return { count, ref, started };
}

const SPARKLE_POSITIONS = [
  { top: "12%", left: "8%" },
  { top: "25%", left: "82%" },
  { top: "45%", left: "15%" },
  { top: "60%", left: "75%" },
  { top: "78%", left: "30%" },
  { top: "18%", left: "55%" },
  { top: "85%", left: "65%" },
  { top: "35%", left: "48%" },
];

function SparkleParticles() {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {SPARKLE_POSITIONS.map((pos) => (
        <div
          key={`${pos.top}-${pos.left}`}
          className="absolute w-1 h-1 rounded-full"
          style={{
            top: pos.top,
            left: pos.left,
            background: "oklch(0.72 0.22 52)",
            boxShadow: "0 0 6px 2px oklch(0.62 0.25 42 / 0.7)",
            animation: `sparkle-pulse ${1.8 + (pos.top.length % 3) * 0.5}s ease-in-out infinite`,
            animationDelay: `${SPARKLE_POSITIONS.indexOf(pos) * 0.25}s`,
          }}
        />
      ))}
    </div>
  );
}

// PulseRing removed — replaced by SparkleParticles inline glow
// CounterStat removed — logic merged into StatCard

// BadgeStat removed — logic merged into StatCard

// Old AchievementBlock type and AchievementCard removed — replaced by StatCard below

interface StatCardProps {
  label: string;
  target?: number | null;
  suffix?: string;
  prefix?: string;
  staticDisplay?: string;
  description?: string;
  delay?: number;
  wide?: boolean;
  index: number;
}

function StatCard({
  label,
  target,
  suffix = "",
  prefix = "",
  staticDisplay,
  description,
  delay = 0,
  index,
}: StatCardProps) {
  const { count, ref, started } = useAnimatedCounter(target ?? 0, 2000);
  const [visible, setVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const displayValue =
    staticDisplay != null
      ? staticDisplay
      : `${prefix}${started ? count : 0}${suffix}`;

  return (
    <div
      ref={cardRef}
      data-ocid={`achievements.item.${index}`}
      className="relative group overflow-hidden rounded-3xl p-7 flex flex-col gap-4 cursor-default floating-card"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0) scale(1)"
          : "translateY(32px) scale(0.96)",
        transition: `opacity 0.65s cubic-bezier(0.4,0,0.2,1) ${delay}ms, transform 0.65s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
      }}
    >
      <SparkleParticles />
      <div
        className="absolute top-0 left-8 right-8 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, transparent, oklch(0.62 0.25 42), transparent)",
        }}
      />
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, oklch(0.62 0.25 42 / 0.1) 0%, transparent 60%)",
        }}
      />
      <div
        ref={
          target != null ? (ref as React.RefObject<HTMLDivElement>) : undefined
        }
        className="relative z-10 font-display font-black tracking-tighter leading-none neon-text"
        style={{ fontSize: "clamp(2.8rem, 5vw, 4rem)" }}
      >
        {displayValue}
      </div>
      <div className="relative z-10 flex flex-col gap-1">
        <span
          className="font-mono uppercase text-sm tracking-widest font-semibold"
          style={{ color: "oklch(0.75 0.12 42)" }}
        >
          {label}
        </span>
        {description && (
          <span
            className="text-sm leading-relaxed"
            style={{ color: "oklch(0.60 0.03 40)" }}
          >
            {description}
          </span>
        )}
      </div>
    </div>
  );
}

function AiFeatureCard() {
  const [visible, setVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      data-ocid="achievements.ai_card"
      className="relative group col-span-2 overflow-hidden rounded-3xl p-8 md:p-10 floating-card"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition:
          "opacity 0.7s cubic-bezier(0.4,0,0.2,1) 600ms, transform 0.7s cubic-bezier(0.4,0,0.2,1) 600ms",
        border: "1px solid oklch(0.62 0.25 42 / 0.35)",
        boxShadow:
          "0 12px 60px rgba(0,0,0,0.45), 0 0 40px oklch(0.62 0.25 42 / 0.12), inset 0 1px 0 rgba(255,255,255,0.06)",
      }}
    >
      <SparkleParticles />
      <div
        className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.62 0.27 42 / 0.18) 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
      />
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10">
        <div className="flex-1 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h3 className="font-display font-bold text-2xl md:text-3xl neon-text leading-tight">
              AI & Automation Builder
            </h3>
            <p
              className="text-base leading-relaxed max-w-md"
              style={{ color: "oklch(0.65 0.03 40)" }}
            >
              Building smart systems with cutting-edge AI tools and modern web
              technologies
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {["WhatsApp AI", "Workflow Automation", "Digital Experiences"].map(
              (badge) => (
                <span
                  key={badge}
                  className="stat-badge-glass px-4 py-1.5 rounded-full text-sm font-mono font-semibold tracking-wide"
                >
                  {badge}
                </span>
              ),
            )}
          </div>
        </div>
        <div
          className="text-7xl md:text-8xl select-none flex-shrink-0"
          style={{
            filter: "drop-shadow(0 0 24px oklch(0.62 0.27 42 / 0.6))",
            animation: "pulse-glow-emoji 2.8s ease-in-out infinite",
          }}
          aria-label="AI Builder robot"
        >
          🤖
        </div>
      </div>
    </div>
  );
}

export default function AchievementsSection() {
  const [headerVisible, setHeaderVisible] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHeaderVisible(true);
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="achievements"
      data-ocid="achievements.section"
      className="cinematic-section relative overflow-hidden"
    >
      {/* Animated blur blobs */}
      <div
        className="absolute top-[-10%] left-[5%] w-[40vw] h-[40vw] rounded-full blur-3xl pointer-events-none"
        style={{
          background: "oklch(0.62 0.27 42 / 0.18)",
          animation: "float-slow 8s ease-in-out infinite",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[-10%] right-[5%] w-[35vw] h-[35vw] rounded-full blur-3xl pointer-events-none"
        style={{
          background: "oklch(0.55 0.25 38 / 0.15)",
          animation: "float-slow 10s ease-in-out infinite 2s",
        }}
        aria-hidden="true"
      />

      {/* Watermark */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 font-black pointer-events-none select-none leading-none whitespace-nowrap"
        style={{
          fontSize: "clamp(5rem, 14vw, 12rem)",
          opacity: 0.03,
          color: "oklch(0.62 0.27 42)",
          letterSpacing: "-0.05em",
        }}
        aria-hidden="true"
      >
        ACHIEVEMENTS
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div
          ref={headerRef}
          className="text-center mb-16 flex flex-col items-center gap-5"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? "translateY(0)" : "translateY(24px)",
            transition:
              "opacity 0.7s cubic-bezier(0.4,0,0.2,1), transform 0.7s cubic-bezier(0.4,0,0.2,1)",
          }}
        >
          <span className="futuristic-border px-5 py-1.5 rounded-full font-mono text-xs uppercase tracking-[0.2em] font-semibold">
            ACHIEVEMENTS
          </span>
          <h2
            className="font-display font-black neon-text leading-none tracking-tighter"
            style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
          >
            Numbers That Speak
          </h2>
          <p
            className="text-base md:text-lg max-w-xl leading-relaxed"
            style={{ color: "oklch(0.60 0.04 40)" }}
          >
            Milestones crafted through obsession, curiosity, and relentless
            building.
          </p>
        </div>

        {/* 4-col stat grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-5">
          <StatCard
            index={1}
            target={70}
            suffix="+"
            label="Websites Built"
            description="Real-world projects shipped"
            delay={0}
          />
          <StatCard
            index={2}
            target={14}
            label="Years Old"
            description="Youngest developer mindset"
            delay={150}
          />
          <StatCard
            index={3}
            staticDisplay="7th"
            label="Grade Student"
            description="School + code balance"
            delay={300}
          />
          <StatCard
            index={4}
            staticDisplay="∞"
            label="Ambition"
            description="Limitless drive to build"
            delay={450}
          />
        </div>

        {/* AI Feature Card full width */}
        <div className="grid grid-cols-2">
          <AiFeatureCard />
        </div>
      </div>

      <style>{`
        @keyframes sparkle-pulse {
          0%, 100% { opacity: 0; transform: scale(0.4); }
          50% { opacity: 1; transform: scale(1); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        @keyframes pulse-glow-emoji {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 24px oklch(0.62 0.27 42 / 0.6)); }
          50% { transform: scale(1.08); filter: drop-shadow(0 0 40px oklch(0.62 0.27 42 / 0.9)); }
        }
      `}</style>
    </section>
  );
}
