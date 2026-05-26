import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { Github, Sparkles } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

// Legacy array kept for type safety only (unused at runtime)
const PROJECTS_STUB = [
  {
    id: 1,
    num: "01",
    name: "AI WhatsApp Assistant",
    description:
      "An intelligent AI-powered WhatsApp chatbot that handles automated conversations, smart replies, and end-to-end workflow automation at scale. Built with Python and cutting-edge LLM integrations.",
    tags: ["Python", "AI/ML", "WhatsApp API", "Automation"],
    glowColor: "rgba(249,115,22,0.38)",
    accentFrom: "oklch(0.55 0.22 40)",
    accentTo: "oklch(0.65 0.28 45)",
    icon: "🤖",
  },
  {
    id: 2,
    num: "02",
    name: "Personal Portfolio",
    description:
      "A world-class futuristic portfolio with premium UI/UX, cinematic micro-interactions, and a luxury design system built from scratch.",
    tags: ["React", "TypeScript", "CSS", "Design"],
    glowColor: "rgba(251,191,36,0.32)",
    accentFrom: "oklch(0.65 0.28 45)",
    accentTo: "oklch(0.55 0.22 40)",
    icon: "✨",
  },
  {
    id: 3,
    num: "03",
    name: "AI Automation Systems",
    description:
      "End-to-end automation workflows powered by AI that eliminate repetitive tasks and dramatically boost team productivity.",
    tags: ["Python", "AI", "APIs", "n8n"],
    glowColor: "rgba(234,88,12,0.38)",
    accentFrom: "oklch(0.52 0.24 35)",
    accentTo: "oklch(0.62 0.28 45)",
    icon: "⚡",
  },
  {
    id: 4,
    num: "04",
    name: "Modern Web Apps",
    description:
      "A curated collection of full-stack web applications built with clean UI, real-world functionality, and scalable architecture — spanning SaaS dashboards, landing pages, and developer tools ready for production.",
    tags: ["React", "Next.js", "TypeScript", "Full Stack"],
    glowColor: "rgba(245,158,11,0.32)",
    accentFrom: "oklch(0.60 0.26 43)",
    accentTo: "oklch(0.55 0.22 40)",
    icon: "🌐",
  },
];
void PROJECTS_STUB;

interface TiltState {
  rotateX: number;
  rotateY: number;
  glowX: number;
  glowY: number;
  active: boolean;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const GITHUB_URL = "https://github.com/mariyamirfan";

const FEATURED_PROJECT = {
  num: "01",
  name: "AI WhatsApp Assistant",
  description:
    "An intelligent AI-powered WhatsApp chatbot that handles automated conversations, smart replies, and end-to-end workflow automation at scale. Built with Python and cutting-edge LLM integrations that process thousands of messages per day.",
  accentFrom: "oklch(0.55 0.22 40)",
  accentTo: "oklch(0.68 0.30 47)",
  glowColor: "rgba(249,115,22,0.40)",
  previewImage: "/assets/generated/project-whatsapp-ai.dim_800x500.jpg",
};

const SECONDARY_PROJECTS = [
  {
    num: "02",
    name: "Personal Portfolio",
    description:
      "A world-class futuristic portfolio with premium UI/UX, cinematic micro-interactions, and a luxury design system built from scratch.",
    accentFrom: "oklch(0.62 0.26 43)",
    accentTo: "oklch(0.72 0.28 50)",
    glowColor: "rgba(251,191,36,0.35)",
    icon: "✨",
    previewImage: "/assets/generated/project-portfolio.dim_800x500.jpg",
  },
  {
    num: "03",
    name: "AI Automation Systems",
    description:
      "End-to-end automation workflows powered by AI that eliminate repetitive tasks and dramatically boost team productivity.",
    accentFrom: "oklch(0.52 0.24 35)",
    accentTo: "oklch(0.62 0.28 45)",
    glowColor: "rgba(234,88,12,0.38)",
    icon: "⚡",
    previewImage: "/assets/generated/project-automation.dim_800x500.jpg",
  },
  {
    num: "04",
    name: "Modern Web Apps",
    description:
      "A curated collection of full-stack web applications — SaaS dashboards, landing pages, and developer tools ready for production.",
    accentFrom: "oklch(0.60 0.26 43)",
    accentTo: "oklch(0.55 0.22 40)",
    glowColor: "rgba(245,158,11,0.35)",
    icon: "🌐",
    previewImage: "/assets/generated/project-webapps.dim_800x500.jpg",
  },
];

type SecondaryProject = (typeof SECONDARY_PROJECTS)[0];

const GITHUB_LINK = GITHUB_URL;

// ─── Floating Particles ───────────────────────────────────────────────────────

function FloatingParticles() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    size: 2 + (i % 4),
    x: (i * 37 + 11) % 100,
    y: (i * 53 + 7) % 100,
    dur: 6 + (i % 5) * 1.5,
    delay: (i % 7) * 0.8,
    opacity: 0.15 + (i % 5) * 0.06,
  }));
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: `oklch(0.62 0.27 42 / ${p.opacity})`,
            animation: `float ${p.dur}s ease-in-out infinite ${p.delay}s`,
            boxShadow: `0 0 ${p.size * 3}px oklch(0.62 0.27 42 / 0.4)`,
          }}
        />
      ))}
    </div>
  );
}

function useTilt() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<TiltState>({
    rotateX: 0,
    rotateY: 0,
    glowX: 50,
    glowY: 50,
    active: false,
  });

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setTilt({
      rotateX: (y - 50) * -0.15,
      rotateY: (x - 50) * 0.15,
      glowX: x,
      glowY: y,
      active: true,
    });
  };

  const onMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, active: false });
  };

  return { cardRef, tilt, onMouseMove, onMouseLeave };
}

// ─── Featured Card ────────────────────────────────────────────────────────────

function FeaturedCard({ isVisible }: { isVisible: boolean }) {
  const { cardRef, tilt, onMouseMove, onMouseLeave } = useTilt();
  return (
    <article
      ref={cardRef as React.RefObject<HTMLElement>}
      data-ocid="projects.item.1"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="glass-shimmer relative flex flex-col lg:flex-row rounded-3xl overflow-hidden cursor-default select-none"
      style={{
        minHeight: "420px",
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateZ(0)`
          : "translateY(60px) scale(0.96)",
        transition: tilt.active
          ? "transform 0.12s ease, box-shadow 0.3s"
          : "opacity 0.9s ease 0.1s, transform 0.9s cubic-bezier(0.22,1,0.36,1) 0.1s, box-shadow 0.5s ease",
        background:
          "linear-gradient(140deg, rgba(255,255,255,0.92) 0%, rgba(255,248,238,0.84) 50%, rgba(255,237,213,0.75) 100%)",
        backdropFilter: "blur(32px) saturate(2)",
        WebkitBackdropFilter: "blur(32px) saturate(2)",
        border: "2px solid rgba(249,115,22,0.22)",
        boxShadow: tilt.active
          ? "0 40px 100px rgba(249,115,22,0.35), 0 16px 40px rgba(249,115,22,0.18), inset 0 1px 0 rgba(255,255,255,0.95)"
          : "0 16px 60px rgba(249,115,22,0.12), 0 4px 16px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.9)",
        willChange: "transform",
      }}
    >
      {/* Mouse glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 rounded-3xl"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(ellipse at ${tilt.glowX}% ${tilt.glowY}%, rgba(249,115,22,0.18) 0%, transparent 60%)`,
        }}
      />
      {/* Left: Content */}
      <div className="relative z-10 flex flex-col justify-between p-9 lg:w-[55%]">
        <div className="flex items-start justify-between mb-8">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full"
            style={{
              background:
                "linear-gradient(135deg, rgba(249,115,22,0.16), rgba(251,191,36,0.10))",
              border: "1.5px solid rgba(249,115,22,0.35)",
              boxShadow: "0 0 16px rgba(249,115,22,0.15)",
            }}
          >
            <Sparkles
              className="w-3 h-3"
              style={{ color: "oklch(0.62 0.27 42)" }}
            />
            <span
              style={{
                fontSize: "0.65rem",
                fontWeight: 800,
                letterSpacing: "0.16em",
                textTransform: "uppercase" as const,
                color: "oklch(0.52 0.22 40)",
                fontFamily: "var(--font-mono)",
              }}
            >
              Featured Project
            </span>
          </div>
          <span
            className="text-[4.5rem] font-black leading-none pointer-events-none"
            style={{
              color: "transparent",
              WebkitTextStroke: tilt.active
                ? "1.5px rgba(249,115,22,0.30)"
                : "1.5px rgba(249,115,22,0.14)",
              fontFamily: "var(--font-display)",
              letterSpacing: "-0.04em",
              transition: "all 0.3s",
            }}
          >
            {FEATURED_PROJECT.num}
          </span>
        </div>
        <div className="flex-1">
          <h3
            className="font-black leading-tight mb-4"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.9rem, 3vw, 2.5rem)",
              letterSpacing: "-0.03em",
              color: "oklch(0.12 0.012 0)",
            }}
          >
            {FEATURED_PROJECT.name}
          </h3>
          <p
            className="text-base leading-relaxed mb-8"
            style={{ color: "oklch(0.40 0.01 0)" }}
          >
            {FEATURED_PROJECT.description}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={GITHUB_LINK}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="projects.github_button.1"
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            style={{
              background: `linear-gradient(135deg, ${FEATURED_PROJECT.accentFrom}, ${FEATURED_PROJECT.accentTo})`,
              color: "white",
              boxShadow:
                "0 8px 28px rgba(249,115,22,0.38), 0 2px 8px rgba(249,115,22,0.22)",
            }}
          >
            <Github className="w-4 h-4" aria-hidden="true" /> GitHub
          </a>
        </div>
      </div>
      {/* Right: Preview Image */}
      <div className="relative z-10 flex items-stretch lg:w-[45%] p-4">
        <div className="w-full rounded-2xl overflow-hidden">
          <img
            src={FEATURED_PROJECT.previewImage}
            alt={`${FEATURED_PROJECT.name} preview`}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
            style={{ minHeight: 200 }}
          />
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 60% 50%, rgba(249,115,22,0.12) 0%, transparent 70%)",
            filter: "blur(30px)",
          }}
        />
      </div>
      {/* Bottom accent stripe */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[3px] rounded-b-3xl"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, oklch(0.55 0.22 40) 30%, oklch(0.68 0.30 47) 60%, transparent 100%)",
          opacity: tilt.active ? 1 : 0.5,
          transition: "opacity 0.3s",
          boxShadow: "0 0 18px rgba(249,115,22,0.5)",
        }}
      />
    </article>
  );
}

// ─── Abstract Art ─────────────────────────────────────────────────────────────

function ProjectPreviewImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      className="relative w-full rounded-xl overflow-hidden mb-5"
      style={{ height: "120px" }}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
      />
      <div
        className="absolute inset-0 rounded-xl"
        style={{
          background:
            "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.25) 100%)",
        }}
      />
    </div>
  );
}

// ─── Secondary Card ────────────────────────────────────────────────────────────

function SecondaryCard({
  project,
  globalIndex,
  cardIndex,
  isVisible,
}: {
  project: SecondaryProject;
  globalIndex: number;
  cardIndex: number;
  isVisible: boolean;
}) {
  const { cardRef, tilt, onMouseMove, onMouseLeave } = useTilt();
  return (
    <article
      ref={cardRef as React.RefObject<HTMLElement>}
      data-ocid={`projects.item.${globalIndex}`}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="glass-shimmer group relative flex flex-col rounded-2xl overflow-hidden cursor-default select-none"
      style={{
        minHeight: "340px",
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(${tilt.active ? -4 : 0}px)`
          : "translateY(56px) scale(0.97)",
        transition: tilt.active
          ? "transform 0.12s ease, box-shadow 0.3s"
          : `opacity 0.8s ease ${0.2 + cardIndex * 0.14}s, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${0.2 + cardIndex * 0.14}s, box-shadow 0.4s ease`,
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.88) 0%, rgba(255,248,240,0.74) 60%, rgba(255,237,213,0.60) 100%)",
        backdropFilter: "blur(24px) saturate(1.8)",
        WebkitBackdropFilter: "blur(24px) saturate(1.8)",
        border: "1.5px solid rgba(249,115,22,0.18)",
        boxShadow: tilt.active
          ? `0 28px 60px ${project.glowColor}, 0 8px 20px rgba(249,115,22,0.12), 0 0 0 1px oklch(0.62 0.27 42 / 0.3), 0 0 24px oklch(0.62 0.27 42 / 0.2), inset 0 1px 0 rgba(255,255,255,0.95)`
          : "0 8px 28px rgba(249,115,22,0.07), 0 2px 8px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.9)",
        willChange: "transform",
        padding: "24px",
      }}
    >
      <div
        className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl"
        style={{
          background: `linear-gradient(180deg, ${project.accentFrom}, ${project.accentTo}, transparent)`,
          opacity: tilt.active ? 1 : 0.55,
          transition: "opacity 0.3s",
          boxShadow: `3px 0 12px ${project.glowColor}`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none rounded-2xl"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(ellipse at ${tilt.glowX}% ${tilt.glowY}%, ${project.glowColor} 0%, transparent 55%)`,
          transition: "opacity 0.25s",
        }}
      />
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          border: "1.5px solid rgba(249,115,22,0.55)",
          opacity: tilt.active ? 1 : 0,
          transition: "opacity 0.3s",
        }}
      />
      <div className="relative z-10 flex flex-col flex-1">
        <ProjectPreviewImage
          src={project.previewImage}
          alt={`${project.name} preview`}
        />
        <div className="flex items-center justify-between mb-2">
          <span className="text-2xl" aria-hidden="true">
            {project.icon}
          </span>
          <span
            className="text-xs font-bold tracking-widest"
            style={{
              color: "rgba(249,115,22,0.40)",
              fontFamily: "var(--font-mono)",
            }}
          >
            {project.num}
          </span>
        </div>
        <h3
          className="font-black leading-tight mb-2"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.18rem",
            letterSpacing: "-0.02em",
            color: "oklch(0.12 0.012 0)",
          }}
        >
          {project.name}
        </h3>
        <p
          className="text-sm leading-relaxed mb-5 flex-1"
          style={{ color: "oklch(0.42 0.01 0)" }}
        >
          {project.description}
        </p>
        <div className="flex gap-2.5 mt-auto">
          <a
            href={GITHUB_LINK}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid={`projects.github_button.${globalIndex}`}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all duration-300 hover:scale-[1.03]"
            style={{
              background: tilt.active
                ? `linear-gradient(135deg, ${project.accentFrom}, ${project.accentTo})`
                : "transparent",
              border: `1.5px solid ${project.accentFrom}`,
              color: tilt.active ? "white" : "oklch(0.48 0.20 40)",
              boxShadow: tilt.active
                ? `0 4px 16px ${project.glowColor}`
                : "none",
              transition: "all 0.3s",
            }}
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" /> GitHub
          </a>
        </div>
      </div>
    </article>
  );
}

// ─── Animated Counter ─────────────────────────────────────────────────────────

function AnimatedCounter({
  end,
  suffix = "",
}: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const spanRef = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const steps = 40;
          let step = 0;
          const timer = setInterval(() => {
            step++;
            setCount(Math.round(end * (step / steps)));
            if (step >= steps) clearInterval(timer);
          }, 1600 / steps);
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [end]);
  return (
    <span ref={spanRef}>
      {count}
      {suffix}
    </span>
  );
}

// ─── Projects Section ─────────────────────────────────────────────────────────

export function ProjectsSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.05 });

  return (
    <section
      id="projects"
      ref={ref as React.RefObject<HTMLElement>}
      data-ocid="projects.section"
      className="relative py-32 overflow-hidden"
    >
      {/* Cinematic dark strip */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(20,10,4,0.88) 15%, rgba(15,7,2,0.92) 50%, rgba(20,10,4,0.88) 85%, transparent 100%)",
        }}
      />

      {/* Ambient glow orbs */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute"
          style={{
            top: "-10%",
            left: "-10%",
            width: "70vw",
            height: "70vw",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(249,115,22,0.14) 0%, transparent 65%)",
            filter: "blur(70px)",
            animation: "float 10s ease-in-out infinite",
          }}
        />
        <div
          className="absolute"
          style={{
            bottom: "-10%",
            right: "-10%",
            width: "60vw",
            height: "60vw",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(251,191,36,0.10) 0%, transparent 65%)",
            filter: "blur(80px)",
            animation: "float 12s ease-in-out infinite 3s",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2"
          style={{
            transform: "translate(-50%,-50%)",
            width: "80vw",
            height: "40vw",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(249,115,22,0.06) 0%, transparent 60%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      {/* Floating particles */}
      <FloatingParticles />

      {/* Giant faded BG word */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none"
        aria-hidden="true"
      >
        <span
          className="font-black"
          style={{
            fontSize: "clamp(10rem, 28vw, 22rem)",
            fontFamily: "var(--font-display)",
            letterSpacing: "-0.06em",
            lineHeight: 1,
            color: "transparent",
            WebkitTextStroke: "1px rgba(249,115,22,0.055)",
            whiteSpace: "nowrap",
          }}
        >
          PROJECTS
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div
          className="text-center mb-20"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(32px)",
            transition:
              "opacity 0.9s ease, transform 0.9s cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <div
            className="inline-flex items-center gap-2.5 mb-6 px-5 py-2 rounded-full"
            style={{
              background:
                "linear-gradient(135deg, rgba(249,115,22,0.15), rgba(251,191,36,0.08))",
              border: "1.5px solid rgba(249,115,22,0.30)",
              boxShadow: "0 0 20px rgba(249,115,22,0.12)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "oklch(0.72 0.28 47)" }}
            />
            <span
              style={{
                fontSize: "0.68rem",
                fontWeight: 800,
                letterSpacing: "0.22em",
                textTransform: "uppercase" as const,
                color: "rgba(249,180,80,0.95)",
                fontFamily: "var(--font-mono)",
              }}
            >
              Featured Work
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{
                background: "oklch(0.72 0.28 47)",
                animationDelay: "0.5s",
              }}
            />
          </div>
          <h2
            className="font-black leading-none mb-6"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              letterSpacing: "-0.04em",
              color: "rgba(255,255,255,0.96)",
            }}
          >
            Projects That{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.62 0.27 42) 0%, oklch(0.72 0.32 50) 40%, oklch(0.68 0.28 45) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Matter
            </span>
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div
              className="h-px rounded-full"
              style={{
                width: isVisible ? "80px" : "0px",
                background:
                  "linear-gradient(90deg, transparent, rgba(249,115,22,0.6))",
                transition: "width 1s cubic-bezier(0.22,1,0.36,1) 0.4s",
              }}
            />
            <div
              className="w-2 h-2 rounded-full"
              style={{
                background: "oklch(0.62 0.27 42)",
                boxShadow: "0 0 12px rgba(249,115,22,0.8)",
              }}
            />
            <div
              className="h-[3px] rounded-full"
              style={{
                width: isVisible ? "140px" : "0px",
                background:
                  "linear-gradient(90deg, rgba(249,115,22,0.5), oklch(0.68 0.30 47), rgba(249,115,22,0.5))",
                transition: "width 1.2s cubic-bezier(0.22,1,0.36,1) 0.3s",
                boxShadow: "0 0 12px rgba(249,115,22,0.5)",
              }}
            />
            <div
              className="w-2 h-2 rounded-full"
              style={{
                background: "oklch(0.62 0.27 42)",
                boxShadow: "0 0 12px rgba(249,115,22,0.8)",
              }}
            />
            <div
              className="h-px rounded-full"
              style={{
                width: isVisible ? "80px" : "0px",
                background:
                  "linear-gradient(90deg, rgba(249,115,22,0.6), transparent)",
                transition: "width 1s cubic-bezier(0.22,1,0.36,1) 0.4s",
              }}
            />
          </div>
          <p
            className="max-w-lg mx-auto text-base leading-relaxed"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            Real-world solutions built with cutting-edge technology
          </p>
        </div>

        {/* Featured card — full-width */}
        <div className="mb-6" data-ocid="projects.list">
          <FeaturedCard isVisible={isVisible} />
        </div>

        {/* Secondary 3-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {SECONDARY_PROJECTS.map((project, i) => (
            <SecondaryCard
              key={project.num}
              project={project}
              globalIndex={i + 2}
              cardIndex={i}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* CTA Section */}
        <div
          className="flex flex-col items-center gap-6"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: "opacity 1s ease 0.8s",
          }}
        >
          <div className="flex items-center gap-10 flex-wrap justify-center mb-4">
            {[
              { value: 70, suffix: "+", label: "Websites Built" },
              { value: 4, suffix: "", label: "AI Projects" },
              { value: 100, suffix: "%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-3xl font-black leading-none mb-1"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <span
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.62 0.27 42), oklch(0.72 0.30 50))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </span>
                </div>
                <p
                  className="text-xs font-semibold tracking-wider uppercase"
                  style={{ color: "rgba(255,255,255,0.40)" }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
          <p
            className="text-base font-medium"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            Want to see more?
          </p>
          <a
            href={GITHUB_LINK}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="projects.view_all_button"
            className="group flex items-center gap-3 px-10 py-4 rounded-2xl text-base font-bold text-white transition-all duration-300 hover:scale-[1.04] active:scale-[0.98]"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.55 0.22 40) 0%, oklch(0.68 0.30 47) 50%, oklch(0.55 0.22 40) 100%)",
              backgroundSize: "200% 100%",
              boxShadow:
                "0 12px 40px rgba(249,115,22,0.45), 0 4px 12px rgba(249,115,22,0.28), inset 0 1px 0 rgba(255,255,255,0.2)",
              animation: "gradient-shift 3s ease infinite",
            }}
          >
            <Sparkles
              className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300"
              aria-hidden="true"
            />
            View All Work
            <Github
              className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
