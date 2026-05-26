import { useCallback, useEffect, useRef, useState } from "react";

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/mariyam-babbar-35078231b",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-label="LinkedIn"
        role="img"
      >
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/mariyamirfan",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-label="GitHub"
        role="img"
      >
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
      </svg>
    ),
  },
  {
    name: "X / Twitter",
    href: "https://x.com/mariyam_babbar",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-label="X / Twitter"
        role="img"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

const ROLE_WORDS = ["Developer", "AI Builder", "Designer"];
const ROLE_COLORS = [
  { color: "#FF8C00", glow: "rgba(255,140,0,0.8)" }, // Developer: warm orange
  { color: "#FFB000", glow: "rgba(255,176,0,0.8)" }, // AI Builder: gold
  { color: "#FF6B00", glow: "rgba(255,107,0,0.8)" }, // Designer: amber
];

// 12 ambient floating particles for the right panel typing area
const TYPING_PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${10 + ((i * 14.3) % 80)}%`,
  top: `${10 + ((i * 18.7) % 80)}%`,
  size: 2 + (i % 3),
  opacity: 0.3 + (i % 4) * 0.1,
  delay: (i * 0.4) % 6,
  duration: 3 + (i % 4),
  driftClass: `particle-drift-${(i % 12) + 1}`,
}));

// Glow orbs for the right animated text panel
const GLOW_ORBS = [
  {
    id: "orb-1",
    size: 320,
    top: "20%",
    left: "50%",
    delay: 0,
    duration: 7,
    opacity: 0.25,
    color: "oklch(0.62 0.27 42",
  },
  {
    id: "orb-2",
    size: 220,
    top: "65%",
    left: "65%",
    delay: 1.5,
    duration: 9,
    opacity: 0.2,
    color: "oklch(0.72 0.22 52",
  },
  {
    id: "orb-3",
    size: 180,
    top: "75%",
    left: "25%",
    delay: 3,
    duration: 11,
    opacity: 0.18,
    color: "oklch(0.62 0.27 42",
  },
  {
    id: "orb-4",
    size: 140,
    top: "15%",
    left: "75%",
    delay: 0.8,
    duration: 8,
    opacity: 0.2,
    color: "oklch(0.68 0.24 48",
  },
];

// Small floating particles for the right panel
const _RIGHT_PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${6 + ((i * 13.7) % 88)}%`,
  top: `${6 + ((i * 17.3) % 88)}%`,
  size: 1.5 + (i % 3),
  delay: (i * 0.3) % 5,
  duration: 4 + (i % 5),
}));

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 7.3) % 84)}%`,
  top: `${8 + ((i * 11.7) % 84)}%`,
  size: 2 + (i % 4),
  delay: (i * 0.45) % 4.5,
  duration: 3 + (i % 4),
}));

export function HeroSection() {
  const [ready, setReady] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [isGlowing, setIsGlowing] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<{
    bg: { x: number; y: number };
    photo: { x: number; y: number };
    text: { x: number; y: number };
    target: {
      bgX: number;
      bgY: number;
      photoX: number;
      photoY: number;
      textX: number;
      textY: number;
    };
    rafId: number | null;
  }>({
    bg: { x: 0, y: 0 },
    photo: { x: 0, y: 0 },
    text: { x: 0, y: 0 },
    target: { bgX: 0, bgY: 0, photoX: 0, photoY: 0, textX: 0, textY: 0 },
    rafId: null,
  });
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);
  const textPanelRef = useRef<HTMLDivElement>(null);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setReady(true), 200);
    return () => clearTimeout(t1);
  }, []);

  // Premium typing animation effect
  useEffect(() => {
    const word = ROLE_WORDS[roleIndex];
    if (isTyping) {
      if (typedText.length < word.length) {
        typingTimerRef.current = setTimeout(() => {
          setTypedText(word.slice(0, typedText.length + 1));
        }, 60);
      } else {
        // Pause fully typed, then start glow pulse before delete
        typingTimerRef.current = setTimeout(() => {
          setIsGlowing(true);
          setTimeout(() => {
            setIsGlowing(false);
            setIsTyping(false);
          }, 500);
        }, 1800);
      }
    } else {
      if (typedText.length > 0) {
        typingTimerRef.current = setTimeout(() => {
          setTypedText(typedText.slice(0, -1));
        }, 35);
      } else {
        setRoleIndex((prev) => (prev + 1) % ROLE_WORDS.length);
        setIsTyping(true);
      }
    }
    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, [typedText, isTyping, roleIndex]);

  // 3D Parallax effect on mouse move
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const p = parallaxRef.current;
    p.target.bgX = dx * 0.005;
    p.target.bgY = dy * 0.005;
    p.target.photoX = dx * 0.012;
    p.target.photoY = dy * 0.012;
    p.target.textX = -(dx * 0.008);
    p.target.textY = -(dy * 0.008);
    if (!p.rafId) {
      const animate = () => {
        const lerp = (a: number, b: number) => a + (b - a) * 0.08;
        p.bg.x = lerp(p.bg.x, p.target.bgX);
        p.bg.y = lerp(p.bg.y, p.target.bgY);
        p.photo.x = lerp(p.photo.x, p.target.photoX);
        p.photo.y = lerp(p.photo.y, p.target.photoY);
        p.text.x = lerp(p.text.x, p.target.textX);
        p.text.y = lerp(p.text.y, p.target.textY);
        if (bgLayerRef.current)
          bgLayerRef.current.style.transform = `translate(${p.bg.x}px, ${p.bg.y}px) scale(1.02)`;
        if (photoWrapRef.current)
          photoWrapRef.current.style.transform = `translateY(0px) translate(${p.photo.x}px, ${p.photo.y}px)`;
        if (textPanelRef.current)
          textPanelRef.current.style.transform = `translate(${p.text.x}px, ${p.text.y}px)`;
        const diff =
          Math.abs(p.bg.x - p.target.bgX) + Math.abs(p.bg.y - p.target.bgY);
        if (diff > 0.01) p.rafId = requestAnimationFrame(animate);
        else p.rafId = null;
      };
      p.rafId = requestAnimationFrame(animate);
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    const p = parallaxRef.current;
    p.target.bgX = 0;
    p.target.bgY = 0;
    p.target.photoX = 0;
    p.target.photoY = 0;
    p.target.textX = 0;
    p.target.textY = 0;
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const fadeInUp = (delay: number) => ({
    opacity: ready ? 1 : 0,
    transform: ready ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
  });

  const fadeInLeft = (delay: number) => ({
    opacity: ready ? 1 : 0,
    transform: ready ? "translateX(0)" : "translateX(-32px)",
    transition: `opacity 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
  });

  const scaleIn = (delay: number) => ({
    opacity: ready ? 1 : 0,
    transform: ready ? "scale(1)" : "scale(0.92)",
    transition: `opacity 1s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 1s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
  });

  const fadeInRight = (delay: number) => ({
    opacity: ready ? 1 : 0,
    transform: ready ? "translateX(0)" : "translateX(32px)",
    transition: `opacity 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
  });

  return (
    <>
      <style>{`
        @keyframes heroGlowPulse {
          0%, 100% { opacity: 0.35; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.55; transform: translate(-50%, -50%) scale(1.08); }
        }
        @keyframes heroPhotoFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes heroParticle {
          0% { transform: translateY(0px) scale(1); opacity: 0; }
          15% { opacity: 0.8; }
          85% { opacity: 0.6; }
          100% { transform: translateY(-60px) scale(0.3); opacity: 0; }
        }
        @keyframes heroScrollBounce {
          0%, 100% { transform: translateX(-50%) translateY(0); opacity: 0.6; }
          50% { transform: translateX(-50%) translateY(8px); opacity: 1; }
        }
        @keyframes heroBadgePulse {
          0%, 100% { box-shadow: 0 0 0 0 oklch(0.4 0.2 145 / 0.4); }
          50% { box-shadow: 0 0 0 6px oklch(0.4 0.2 145 / 0); }
        }
        @keyframes heroVignettePulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 0.8; }
        }
        @keyframes roleTextIn {
          0% { opacity: 0; transform: translateY(20px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes roleTextOut {
          0% { opacity: 1; transform: translateY(0) scale(1); }
          100% { opacity: 0; transform: translateY(-16px) scale(0.96); }
        }
        @keyframes orbFloat1 {
          0%, 100% { transform: translate(-50%,-50%) scale(1); }
          33% { transform: translate(calc(-50% + 12px), calc(-50% - 18px)) scale(1.05); }
          66% { transform: translate(calc(-50% - 8px), calc(-50% + 8px)) scale(0.97); }
        }
        @keyframes orbFloat2 {
          0%, 100% { transform: translate(-50%,-50%) scale(1); }
          40% { transform: translate(calc(-50% - 14px), calc(-50% + 12px)) scale(1.04); }
          70% { transform: translate(calc(-50% + 8px), calc(-50% - 8px)) scale(0.98); }
        }
        @keyframes orbFloat3 {
          0%, 100% { transform: translate(-50%,-50%); }
          50% { transform: translate(calc(-50% + 10px), calc(-50% - 14px)); }
        }
        @keyframes orbFloat4 {
          0%, 100% { transform: translate(-50%,-50%); }
          50% { transform: translate(calc(-50% - 12px), calc(-50% + 10px)); }
        }
        @keyframes rightParticleFloat {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          20% { opacity: 0.7; }
          80% { opacity: 0.4; }
          100% { transform: translateY(-50px) scale(0.4); opacity: 0; }
        }
        @keyframes typing-cursor-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes ring-rotate-cw {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes ring-rotate-ccw {
          from { transform: translate(-50%, -50%) rotate(360deg); }
          to { transform: translate(-50%, -50%) rotate(0deg); }
        }
        @keyframes particle-drift-1 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(8px,-12px)} }
        @keyframes particle-drift-2 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-10px,8px)} }
        @keyframes particle-drift-3 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(6px,14px)} }
        @keyframes particle-drift-4 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-7px,-9px)} }
        @keyframes particle-drift-5 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(12px,5px)} }
        @keyframes particle-drift-6 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-5px,11px)} }
        @keyframes particle-drift-7 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(9px,-7px)} }
        @keyframes particle-drift-8 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-11px,6px)} }
        @keyframes particle-drift-9 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(4px,13px)} }
        @keyframes particle-drift-10 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-8px,-10px)} }
        @keyframes particle-drift-11 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(11px,7px)} }
        @keyframes particle-drift-12 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-6px,-13px)} }
        .hero-social-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: oklch(0.14 0.01 270 / 0.6);
          backdrop-filter: blur(12px);
          border: 1px solid oklch(0.62 0.27 42 / 0.25);
          color: oklch(0.7 0.01 270);
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .hero-social-btn:hover {
          background: oklch(0.62 0.27 42 / 0.15);
          border-color: oklch(0.62 0.27 42 / 0.65);
          box-shadow: 0 0 20px oklch(0.62 0.27 42 / 0.35);
          transform: translateY(-2px) scale(1.08);
          color: oklch(0.92 0.01 270);
        }
        .hero-resume-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.6rem 1.25rem;
          border-radius: 9999px;
          background: oklch(0.14 0.01 270 / 0.6);
          backdrop-filter: blur(14px);
          border: 1.5px solid oklch(0.62 0.27 42 / 0.4);
          color: oklch(0.88 0.01 270);
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          text-decoration: none;
        }
        .hero-resume-btn:hover {
          background: oklch(0.62 0.27 42 / 0.18);
          border-color: oklch(0.62 0.27 42 / 0.75);
          box-shadow: 0 0 28px oklch(0.62 0.27 42 / 0.3);
          transform: translateY(-2px);
          color: white;
        }
      `}</style>

      <section
        id="hero"
        ref={sectionRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        data-ocid="hero.section"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* ── Hero background image ── */}
        <div
          ref={bgLayerRef}
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/assets/hero-bg.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            zIndex: 0,
            willChange: "transform",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.04 0.01 280 / 0.83) 0%, oklch(0.06 0.015 270 / 0.75) 40%, oklch(0.05 0.01 280 / 0.8) 100%)",
            zIndex: 1,
          }}
        />
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse at 60% 40%, oklch(0.62 0.27 42 / 0.18) 0%, oklch(0.58 0.24 40 / 0.07) 45%, transparent 70%)",
            zIndex: 2,
            mixBlendMode: "screen",
          }}
        />
        <div
          className="absolute pointer-events-none"
          aria-hidden="true"
          style={{
            width: "120%",
            height: "120%",
            top: "-10%",
            left: "-10%",
            background:
              "radial-gradient(ellipse at 30% 70%, oklch(0.22 0.08 280 / 0.12) 0%, transparent 55%), radial-gradient(ellipse at 70% 30%, oklch(0.18 0.06 300 / 0.08) 0%, transparent 50%)",
            zIndex: 3,
          }}
        />
        <div
          className="absolute pointer-events-none"
          aria-hidden="true"
          style={{
            width: 600,
            height: 600,
            bottom: "-15%",
            left: "-10%",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, oklch(0.62 0.27 42 / 0.12) 0%, oklch(0.62 0.27 42 / 0.04) 45%, transparent 70%)",
            filter: "blur(80px)",
            zIndex: 3,
          }}
        />
        <div
          className="absolute pointer-events-none"
          aria-hidden="true"
          style={{
            width: 500,
            height: 500,
            top: "-10%",
            right: "-8%",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, oklch(0.68 0.24 48 / 0.1) 0%, oklch(0.62 0.27 42 / 0.03) 45%, transparent 70%)",
            filter: "blur(70px)",
            zIndex: 3,
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 35%, oklch(0.03 0.01 280 / 0.8) 100%)",
            animation: "heroVignettePulse 8s ease-in-out infinite",
            zIndex: 4,
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          aria-hidden="true"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "128px 128px",
            zIndex: 5,
          }}
        />

        {/* ── Main three-column layout ── */}
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 flex flex-col lg:flex-row items-center justify-center min-h-screen py-24 lg:py-0">
          {/* LEFT COLUMN: Social icons */}
          <div
            className="hidden lg:flex flex-col items-center justify-center gap-5"
            style={{ width: 90, flexShrink: 0 }}
          >
            <div
              style={fadeInLeft(0.6)}
              className="flex flex-col items-center gap-4"
            >
              {SOCIAL_LINKS.map((social, idx) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-btn"
                  aria-label={social.name}
                  data-ocid={`hero.social_link.${idx + 1}`}
                  style={{ transitionDelay: `${0.7 + idx * 0.1}s` }}
                >
                  {social.icon}
                </a>
              ))}
              <div
                className="w-px h-16 mt-2"
                style={{
                  background:
                    "linear-gradient(to bottom, oklch(0.62 0.27 42 / 0.4), transparent)",
                }}
              />
            </div>
          </div>

          {/* CENTER COLUMN: Photo + text blocks */}
          <div className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10">
            {/* LEFT TEXT BLOCK */}
            <div
              className="hidden lg:flex flex-col items-end text-right"
              style={fadeInLeft(0.3)}
            >
              <span
                className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
                style={{ color: "oklch(0.55 0.008 270)" }}
              >
                Hello, I&apos;m
              </span>
              <h2
                className="font-display font-black leading-[0.95]"
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                  color: "oklch(0.94 0.008 270)",
                  letterSpacing: "-0.02em",
                }}
              >
                Mariyam
              </h2>
              <h2
                className="font-display font-black leading-[0.95]"
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                  color: "oklch(0.94 0.008 270)",
                  letterSpacing: "-0.02em",
                }}
              >
                Babbar
              </h2>
            </div>

            {/* CENTER: Profile photo with glow */}
            <div
              className="relative flex flex-col items-center"
              style={scaleIn(0.15)}
            >
              <div
                className="absolute pointer-events-none rounded-full"
                aria-hidden="true"
                style={{
                  width: 520,
                  height: 520,
                  top: "50%",
                  left: "50%",
                  background:
                    "radial-gradient(circle, oklch(0.62 0.27 42 / 0.42) 0%, oklch(0.72 0.22 52 / 0.15) 45%, transparent 65%)",
                  animation: "heroGlowPulse 5s ease-in-out infinite",
                  zIndex: 0,
                }}
              />
              <div
                className="absolute pointer-events-none rounded-full"
                aria-hidden="true"
                style={{
                  width: 380,
                  height: 380,
                  top: "55%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  background:
                    "radial-gradient(circle, oklch(0.68 0.24 48 / 0.25) 0%, transparent 60%)",
                  filter: "blur(30px)",
                  animation:
                    "heroGlowPulse 5s ease-in-out 1.5s infinite reverse",
                  zIndex: 0,
                }}
              />
              {PARTICLES.map((p) => (
                <div
                  key={p.id}
                  className="absolute pointer-events-none rounded-full"
                  aria-hidden="true"
                  style={{
                    left: p.left,
                    top: p.top,
                    width: p.size,
                    height: p.size,
                    background: "oklch(0.72 0.22 52 / 0.7)",
                    boxShadow: `0 0 ${p.size * 2}px oklch(0.72 0.22 52 / 0.5)`,
                    animation: `heroParticle ${p.duration}s ease-in-out ${p.delay}s infinite`,
                    zIndex: 1,
                  }}
                />
              ))}
              <div
                ref={photoWrapRef}
                className="relative z-10"
                style={{
                  animation: "heroPhotoFloat 5s ease-in-out infinite",
                  willChange: "transform",
                }}
              >
                <img
                  src="/assets/mariyam-profile.png"
                  alt="Mariyam Babbar - Full Stack Developer"
                  className="w-64 h-64 md:w-80 md:h-80 lg:w-[420px] lg:h-[420px] object-cover rounded-full"
                  style={{
                    boxShadow:
                      "0 0 60px oklch(0.62 0.27 42 / 0.25), 0 20px 60px oklch(0 0 0 / 0.3), inset 0 0 0 2px oklch(0.62 0.27 42 / 0.2)",
                  }}
                  data-ocid="hero.profile_photo"
                />
              </div>
              <div
                className="relative z-10 mt-5 flex items-center gap-2 px-4 py-2 rounded-full"
                style={{
                  background: "oklch(0.14 0.01 270 / 0.7)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid oklch(0.62 0.27 42 / 0.25)",
                  boxShadow: "0 4px 20px oklch(0 0 0 / 0.15)",
                }}
                data-ocid="hero.availability_badge"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{
                    background: "oklch(0.55 0.2 145)",
                    animation: "heroBadgePulse 2s ease-in-out infinite",
                  }}
                />
                <span
                  className="text-xs font-semibold tracking-wide"
                  style={{ color: "oklch(0.82 0.01 270)" }}
                >
                  Available for Projects
                </span>
              </div>

              {/* Mobile content */}
              <div className="lg:hidden mt-8 text-center" style={fadeInUp(0.5)}>
                <p
                  className="text-xs font-semibold tracking-[0.2em] uppercase mb-2"
                  style={{ color: "oklch(0.55 0.008 270)" }}
                >
                  Hello, I&apos;m
                </p>
                <h2
                  className="font-display font-black leading-[0.95] mb-1"
                  style={{
                    fontSize: "clamp(2rem, 8vw, 3.5rem)",
                    color: "oklch(0.94 0.008 270)",
                  }}
                >
                  Mariyam Babbar
                </h2>
                <p
                  className="text-sm font-semibold tracking-[0.15em] uppercase mt-3"
                  style={{ color: "oklch(0.55 0.008 270)" }}
                >
                  Full Stack Developer
                </p>
                <p
                  className="text-lg font-display font-black mt-1"
                  style={{ color: "oklch(0.94 0.008 270)" }}
                >
                  &amp; AI Builder
                </p>
              </div>
              <div
                className="lg:hidden mt-6 flex flex-wrap justify-center gap-3"
                style={fadeInUp(0.7)}
              >
                <button
                  type="button"
                  onClick={() => scrollToSection("projects")}
                  className="btn-primary-glow inline-flex items-center gap-2 px-6 py-3 rounded-full font-display text-sm font-bold"
                  data-ocid="hero.view_work_button"
                >
                  View My Work
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 18 18"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.5 9h11M10 4.5l4.5 4.5-4.5 4.5"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-display text-sm font-bold"
                  style={{
                    background: "oklch(1 0 0 / 0.06)",
                    backdropFilter: "blur(14px)",
                    border: "1.5px solid oklch(0.62 0.27 42 / 0.4)",
                    color: "oklch(0.50 0.24 40)",
                  }}
                  data-ocid="hero.connect_button"
                >
                  Let&apos;s Connect
                </button>
              </div>
              <div
                className="lg:hidden mt-6 flex items-center justify-center gap-4"
                style={fadeInUp(0.8)}
              >
                {SOCIAL_LINKS.map((social, idx) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-social-btn"
                    aria-label={social.name}
                    data-ocid={`hero.social_link.${idx + 1}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* ── RIGHT PANEL: Premium typing animation ── */}
            <div
              className="hidden lg:flex flex-col items-center justify-center relative"
              style={{ minWidth: 280, maxWidth: 340, minHeight: 320 }}
            >
              <div
                ref={textPanelRef}
                style={{ ...fadeInRight(0.3), willChange: "transform" }}
                className="relative flex flex-col items-center justify-center w-full h-full"
              >
                {/* Glow orbs */}
                {GLOW_ORBS.map((orb, i) => (
                  <div
                    key={orb.id}
                    aria-hidden="true"
                    className="absolute pointer-events-none rounded-full"
                    style={{
                      width: orb.size,
                      height: orb.size,
                      top: orb.top,
                      left: orb.left,
                      transform: "translate(-50%, -50%)",
                      background: `radial-gradient(circle, ${orb.color} / 0.35) 0%, transparent 70%)`,
                      filter: "blur(40px)",
                      animation: `orbFloat${(i % 4) + 1} ${orb.duration}s ease-in-out ${orb.delay}s infinite`,
                      opacity: orb.opacity,
                    }}
                  />
                ))}

                {/* Ambient floating particles around typing area */}
                {TYPING_PARTICLES.map((p) => (
                  <div
                    key={`tp-${p.id}`}
                    aria-hidden="true"
                    className="absolute pointer-events-none rounded-full"
                    style={{
                      left: p.left,
                      top: p.top,
                      width: p.size,
                      height: p.size,
                      background:
                        p.id % 3 === 0
                          ? "#FF8C00"
                          : p.id % 3 === 1
                            ? "#FFB000"
                            : "#FF6B00",
                      boxShadow: `0 0 ${p.size * 3}px ${p.id % 3 === 0 ? "rgba(255,140,0,0.6)" : p.id % 3 === 1 ? "rgba(255,176,0,0.6)" : "rgba(255,107,0,0.6)"}`,
                      opacity: p.opacity,
                      animation: `${p.driftClass} ${p.duration}s ease-in-out ${p.delay}s infinite`,
                    }}
                  />
                ))}

                {/* Rotating rings — behind the text */}
                <div
                  aria-hidden="true"
                  className="absolute pointer-events-none"
                  style={{
                    width: 160,
                    height: 160,
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    border: "1.5px dashed rgba(255,140,0,0.28)",
                    borderRadius: "50%",
                    animation: "ring-rotate-cw 8s linear infinite",
                    zIndex: 1,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute pointer-events-none"
                  style={{
                    width: 210,
                    height: 210,
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    border: "1px dashed rgba(255,176,0,0.20)",
                    borderRadius: "50%",
                    animation: "ring-rotate-ccw 12s linear infinite",
                    zIndex: 1,
                  }}
                />

                {/* I AM A label */}
                <div
                  className="relative z-10 mb-1"
                  style={{
                    fontSize: "0.65rem",
                    fontWeight: 800,
                    letterSpacing: "0.35em",
                    textTransform: "uppercase",
                    color: "oklch(0.55 0.008 270)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  I AM A
                </div>

                {/* Premium typing text with cursor */}
                <div
                  className="relative z-10 flex items-center justify-center"
                  style={{ minHeight: "3rem", padding: "0.25rem 0" }}
                  aria-live="polite"
                  aria-label={`Current role: ${ROLE_WORDS[roleIndex]}`}
                >
                  <span
                    className="font-display font-black text-center"
                    style={{
                      fontSize: "clamp(1.3rem, 2.4vw, 1.9rem)",
                      letterSpacing: "-0.02em",
                      lineHeight: 1.1,
                      color: ROLE_COLORS[roleIndex].color,
                      textShadow: isGlowing
                        ? `0 0 24px ${ROLE_COLORS[roleIndex].glow}, 0 0 48px ${ROLE_COLORS[roleIndex].glow}, 0 0 80px ${ROLE_COLORS[roleIndex].glow}`
                        : `0 0 16px ${ROLE_COLORS[roleIndex].glow}, 0 0 32px rgba(255,140,0,0.5), 0 0 60px rgba(255,140,0,0.3)`,
                      display: "inline-block",
                      transition: "text-shadow 0.4s ease, color 0.3s ease",
                    }}
                  >
                    {typedText}
                    <span
                      className="typing-cursor"
                      style={{
                        display: "inline-block",
                        width: "2px",
                        height: "0.8em",
                        background: ROLE_COLORS[roleIndex].color,
                        marginLeft: "2px",
                        verticalAlign: "middle",
                        borderRadius: "1px",
                        boxShadow: `0 0 8px ${ROLE_COLORS[roleIndex].glow}`,
                        animation: "typing-cursor-blink 0.6s step-end infinite",
                      }}
                    />
                  </span>
                </div>

                {/* Decorative underline bar */}
                <div
                  className="relative z-10 mt-2"
                  style={{
                    width: "55%",
                    height: "2px",
                    borderRadius: "9999px",
                    background:
                      "linear-gradient(90deg, transparent, oklch(0.62 0.27 42), oklch(0.72 0.28 50), transparent)",
                    boxShadow: "0 0 10px oklch(0.62 0.27 42 / 0.5)",
                  }}
                />

                {/* Role dots indicator */}
                <div className="relative z-10 mt-2.5 flex items-center gap-2">
                  {ROLE_WORDS.map((word, i) => (
                    <div
                      key={word}
                      style={{
                        width: i === roleIndex ? 18 : 5,
                        height: 5,
                        borderRadius: "9999px",
                        background:
                          i === roleIndex
                            ? "oklch(0.62 0.27 42)"
                            : "oklch(0.62 0.27 42 / 0.3)",
                        boxShadow:
                          i === roleIndex
                            ? "0 0 6px oklch(0.62 0.27 42 / 0.7)"
                            : "none",
                        transition: "all 0.4s cubic-bezier(0.22,1,0.36,1)",
                      }}
                    />
                  ))}
                </div>

                {/* Futuristic subline */}
                <div
                  className="relative z-10 mt-3 text-center"
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    color: "oklch(0.45 0.008 270)",
                    fontFamily: "var(--font-mono)",
                    lineHeight: 1.6,
                  }}
                >
                  <span>Age 14 · Grade 7</span>
                  <br />
                  <span style={{ color: "oklch(0.62 0.27 42 / 0.7)" }}>
                    70+ Websites Built
                  </span>
                </div>

                {/* CTA buttons */}
                <div className="relative z-10 mt-4 flex flex-col gap-2 w-full">
                  <button
                    type="button"
                    onClick={() => scrollToSection("projects")}
                    className="btn-primary-glow inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl font-display text-sm font-bold"
                    data-ocid="hero.view_work_button"
                  >
                    View My Work
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 18 18"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3.5 9h11M10 4.5l4.5 4.5-4.5 4.5"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("contact")}
                    className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl font-display text-sm font-bold"
                    style={{
                      background: "oklch(0.18 0.015 270 / 0.8)",
                      backdropFilter: "blur(14px)",
                      border: "1.5px solid oklch(0.62 0.27 42 / 0.35)",
                      color: "oklch(0.72 0.27 42)",
                    }}
                    data-ocid="hero.connect_button"
                  >
                    Let&apos;s Connect
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Vertical label */}
          <div
            className="hidden lg:flex items-center justify-center"
            style={{ width: 90, flexShrink: 0 }}
          >
            <div
              style={fadeInRight(0.7)}
              className="flex flex-col items-center gap-4"
            >
              <span
                className="text-[10px] font-bold tracking-[0.3em] uppercase"
                style={{
                  color: "oklch(0.45 0.008 270)",
                  writingMode: "vertical-rl",
                  textOrientation: "mixed",
                  transform: "rotate(180deg)",
                }}
              >
                Portfolio 2025
              </span>
              <div
                className="w-px h-12"
                style={{
                  background:
                    "linear-gradient(to bottom, oklch(0.62 0.27 42 / 0.4), transparent)",
                }}
              />
            </div>
          </div>
        </div>

        {/* ── SCROLL INDICATOR ── */}
        <div
          className="absolute bottom-8 left-1/2 z-20 flex flex-col items-center gap-2"
          style={{ animation: "heroScrollBounce 2.2s ease-in-out infinite" }}
          data-ocid="hero.scroll_indicator"
        >
          <span
            className="text-[10px] font-bold tracking-[0.25em] uppercase"
            style={{ color: "oklch(0.40 0.008 270)" }}
          >
            Scroll
          </span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10 4v12M5.5 11.5l4.5 4.5 4.5-4.5"
              stroke="oklch(0.62 0.27 42)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </section>
    </>
  );
}
