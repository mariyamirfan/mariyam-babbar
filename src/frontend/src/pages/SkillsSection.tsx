import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import {
  Bot,
  Code2,
  Layers,
  Palette,
  PenTool,
  RefreshCw,
  Shield,
  Terminal,
  Triangle,
  Zap,
} from "lucide-react";
import type React from "react";

interface Skill {
  icon: React.ElementType;
  name: string;
  description: string;
}

const skills: Skill[] = [
  { icon: Code2, name: "HTML", description: "Semantic markup & accessibility" },
  {
    icon: Palette,
    name: "CSS",
    description: "Animations, Flexbox, Grid, responsive",
  },
  {
    icon: Zap,
    name: "JavaScript",
    description: "Dynamic, async, modern ES2023+",
  },
  {
    icon: Shield,
    name: "TypeScript",
    description: "Type-safe scalable applications",
  },
  {
    icon: RefreshCw,
    name: "React.js",
    description: "Component-based UI with hooks & context",
  },
  {
    icon: Triangle,
    name: "Next.js",
    description: "Full-stack framework with SSR & App Router",
  },
  {
    icon: Terminal,
    name: "Python",
    description: "Scripting, automation, backend",
  },
  {
    icon: Layers,
    name: "Full Stack Dev",
    description: "End-to-end app development",
  },
  {
    icon: Bot,
    name: "AI & Automation",
    description: "AI systems & workflow automation",
  },
  {
    icon: PenTool,
    name: "UI/UX Design",
    description: "Pixel-perfect user experiences",
  },
];

function SkillCard({
  skill,
  index,
  sectionVisible,
}: {
  skill: Skill;
  index: number;
  sectionVisible: boolean;
}) {
  const Icon = skill.icon;
  const delay = `${index * 0.06}s`;

  return (
    <div
      data-ocid={`skills.item.${index + 1}`}
      className={`floating-card glass-shimmer group relative flex flex-col items-center gap-3 rounded-2xl p-5 text-center cursor-default select-none
        transition-all duration-500 ease-out hover:scale-[1.03] hover:-translate-y-1
        ${sectionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
      `}
      style={{
        transitionDelay: sectionVisible ? delay : "0s",
        minHeight: "176px",
      }}
    >
      {/* Top edge highlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-2xl"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.62 0.27 42 / 0.55) 40%, oklch(1.0 0 0 / 0.45) 60%, transparent)",
        }}
      />
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.62 0.27 42 / 0.12) 0%, transparent 70%)",
        }}
      />
      <div
        className="icon-glow-halo relative z-10 flex shrink-0 items-center justify-center rounded-xl
          bg-primary/10 border border-primary/20 group-hover:bg-primary/20 group-hover:border-primary/50
          transition-all duration-300 group-hover:scale-110"
        style={{ width: 52, height: 52 }}
      >
        <Icon className="h-[22px] w-[22px] text-primary" strokeWidth={1.75} />
      </div>
      <div className="relative z-10 flex flex-col items-center gap-1.5 w-full group-hover:-translate-y-0.5 transition-transform duration-300">
        <p className="font-display font-semibold text-foreground text-sm leading-tight">
          {skill.name}
        </p>
        <p className="text-muted-foreground text-xs leading-snug">
          {skill.description}
        </p>
      </div>
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-8 w-4/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, oklch(0.62 0.27 42 / 0.18) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}

export function SkillsSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.08 });

  return (
    <section
      id="skills"
      ref={ref as React.RefObject<HTMLElement>}
      className="cinematic-section relative overflow-hidden"
      style={{ background: "oklch(0.975 0.008 40)" }}
    >
      {/* Animated grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.62 0.27 42 / 0.04) 1px, transparent 1px), linear-gradient(90deg, oklch(0.62 0.27 42 / 0.04) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />
      {/* Floating glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 -left-48 w-[700px] h-[700px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.62 0.27 42 / 0.07) 0%, transparent 65%)",
          filter: "blur(70px)",
          animation: "float 9s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -right-48 w-[600px] h-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.62 0.27 42 / 0.06) 0%, transparent 65%)",
          filter: "blur(60px)",
          animation: "float 11s ease-in-out infinite reverse",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`mb-20 text-center transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="mb-6 flex justify-center">
            <span className="futuristic-border inline-flex items-center gap-2 rounded-full px-5 py-2">
              <span
                className="h-1.5 w-1.5 rounded-full animate-pulse"
                style={{ background: "oklch(0.62 0.27 42)" }}
              />
              <span
                className="font-display text-xs font-bold uppercase tracking-[0.25em]"
                style={{ color: "oklch(0.62 0.27 42)" }}
              >
                Skills &amp; Expertise
              </span>
            </span>
          </div>
          <h2 className="neon-text font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            My Tech Arsenal
          </h2>
          <p
            className={`mt-5 mx-auto max-w-lg text-muted-foreground text-base md:text-lg transition-all duration-700 delay-200 ease-out ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            Mastering the tools that build tomorrow's web
          </p>
          <div className="mt-6 flex justify-center">
            <div
              className={`h-px rounded-full transition-all duration-1000 delay-400 ${
                isVisible ? "w-32 opacity-100" : "w-0 opacity-0"
              }`}
              style={{
                background:
                  "linear-gradient(90deg, transparent, oklch(0.62 0.27 42), transparent)",
              }}
            />
          </div>
        </div>

        {/* Uniform skills grid */}
        <div
          className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
          data-ocid="skills.list"
        >
          {skills.map((skill, i) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              index={i}
              sectionVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
