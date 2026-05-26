import { MBLogo } from "@/components/MBLogo";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      "#hero",
      "#about",
      "#skills",
      "#projects",
      "#achievements",
      "#contact",
    ];
    const observers: IntersectionObserver[] = [];
    for (const id of sectionIds) {
      const el = document.querySelector(id);
      if (!el) continue;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.35 },
      );
      obs.observe(el);
      observers.push(obs);
    }
    return () => {
      for (const o of observers) o.disconnect();
    };
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      data-ocid="navbar"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    >
      {/* Top-border orange glow line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, oklch(0.62 0.25 42 / 0.9) 50%, transparent 100%)",
          boxShadow:
            "0 0 12px oklch(0.62 0.25 42 / 0.6), 0 0 24px oklch(0.62 0.25 42 / 0.3)",
          opacity: scrolled ? 1 : 0,
        }}
      />

      {/* Glass panel */}
      <div
        className="transition-all duration-500"
        style={{
          background: scrolled ? "oklch(1.0 0 0 / 0.90)" : "transparent",
          backdropFilter: scrolled ? "blur(32px) saturate(220%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(32px) saturate(220%)" : "none",
          borderBottom: scrolled
            ? "1px solid oklch(0.90 0.01 0 / 0.5)"
            : "1px solid transparent",
          boxShadow: scrolled
            ? "0 4px 32px oklch(0 0 0 / 0.08), inset 0 -1px 0 oklch(0.62 0.25 42 / 0.04)"
            : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 lg:h-[72px] gap-0">
            {/* Logo: Name + MARIYAM.DEV subtitle */}
            <button
              type="button"
              data-ocid="navbar.logo_button"
              onClick={() => handleNav("#hero")}
              className="flex items-center gap-2.5 group cursor-pointer"
              aria-label="Scroll to top"
            >
              <div
                className="transition-all duration-300 group-hover:scale-110"
                style={{
                  filter: "drop-shadow(0 0 8px oklch(0.62 0.25 42 / 0.6))",
                  animation: "pulse-glow 3s ease-in-out infinite",
                }}
              >
                <MBLogo size={36} />
              </div>
              <div className="flex flex-col items-start leading-none gap-0.5">
                <span
                  className="font-bold text-sm tracking-tight transition-colors duration-500"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    color: scrolled
                      ? "oklch(0.62 0.25 42)"
                      : "oklch(0.99 0.01 42)",
                    textShadow: scrolled
                      ? "0 0 12px oklch(0.62 0.25 42 / 0.3)"
                      : "0 0 16px oklch(0.62 0.25 42 / 0.5)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Mariyam Babbar
                </span>
                <span
                  className="font-mono text-[9px] font-semibold tracking-widest uppercase"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    color: "oklch(0.55 0.01 0)",
                    letterSpacing: "0.1em",
                  }}
                >
                  MARIYAM.DEV
                </span>
              </div>
            </button>

            {/* Desktop nav */}
            <nav
              className="hidden md:flex items-center gap-8 ml-16 mr-auto"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <button
                    key={link.href}
                    type="button"
                    data-ocid={`navbar.${link.label.toLowerCase()}_link`}
                    onClick={() => handleNav(link.href)}
                    className="relative py-2 text-xs font-mono font-semibold uppercase tracking-widest transition-all duration-300 group"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      color: isActive ? "oklch(0.62 0.25 42)" : undefined,
                      textShadow: isActive
                        ? "0 0 16px oklch(0.62 0.25 42 / 0.6)"
                        : "none",
                    }}
                  >
                    <span
                      className={`transition-colors duration-300 ${
                        isActive
                          ? ""
                          : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      {link.label}
                    </span>
                    {isActive && (
                      <span
                        className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
                        style={{
                          background: "oklch(0.62 0.25 42)",
                          boxShadow:
                            "0 0 8px oklch(0.62 0.25 42), 0 0 16px oklch(0.62 0.25 42 / 0.5)",
                        }}
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className="absolute bottom-1 left-0 right-0 h-px rounded-full transition-transform duration-350 origin-left"
                      style={{
                        background:
                          "linear-gradient(90deg, oklch(0.62 0.25 42), oklch(0.72 0.20 52))",
                        transform: isActive ? "scaleX(1)" : "scaleX(0)",
                        boxShadow: isActive
                          ? "0 0 8px oklch(0.62 0.25 42 / 0.6)"
                          : "none",
                        transitionTimingFunction:
                          "cubic-bezier(0.4, 0, 0.2, 1)",
                      }}
                    />
                    {!isActive && (
                      <span
                        className="absolute bottom-1 left-0 right-0 h-px rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                        style={{
                          background:
                            "linear-gradient(90deg, oklch(0.62 0.25 42 / 0.5), oklch(0.72 0.20 52 / 0.5))",
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right controls — resume is always visible and pinned far right */}
            <div className="flex items-center gap-3 flex-shrink-0 ml-auto">
              {/* Open to Work pill — desktop only */}
              <div
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{
                  background: "oklch(0.97 0.03 142 / 0.8)",
                  border: "1px solid oklch(0.50 0.15 142 / 0.35)",
                  backdropFilter: "blur(12px)",
                  color: "oklch(0.40 0.12 142)",
                }}
                aria-label="Available for work"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    background: "oklch(0.55 0.18 142)",
                    boxShadow: "0 0 6px oklch(0.55 0.18 142)",
                    animation: "dot-pulse 2s ease-in-out infinite",
                  }}
                />
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.65rem",
                    letterSpacing: "0.05em",
                  }}
                >
                  Open to Work
                </span>
              </div>

              {/* Resume button — always visible, pinned right */}
              <a
                href="/assets/mariyam-babbar-cv.pdf"
                download="Mariyam-Babbar-CV.pdf"
                data-ocid="navbar.resume_button"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-xs text-white transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  background:
                    "linear-gradient(135deg, oklch(0.62 0.25 42) 0%, oklch(0.68 0.22 50) 100%)",
                  boxShadow:
                    "0 0 20px oklch(0.58 0.24 40 / 0.35), 0 4px 14px oklch(0 0 0 / 0.12)",
                }}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 15V3m0 12-4-4m4 4 4-4M2 17l.621 2.485A2 2 0 0 0 4.561 21h14.878a2 2 0 0 0 1.94-1.515L22 17" />
                </svg>
                Resume
              </a>

              {/* Hamburger */}
              <button
                type="button"
                data-ocid="navbar.mobile_menu_toggle"
                onClick={() => setMenuOpen((o) => !o)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                className="md:hidden w-9 h-9 rounded-xl flex flex-col items-center justify-center gap-[5px] border border-border transition-all duration-300 hover:scale-105"
                style={{
                  background: "oklch(0.96 0.008 0 / 0.8)",
                }}
              >
                <span
                  className="block w-4.5 h-0.5 rounded-full bg-foreground"
                  style={{
                    transition: "transform 0.25s ease, opacity 0.25s ease",
                    transform: menuOpen
                      ? "translateY(6px) rotate(45deg)"
                      : "translateY(0) rotate(0deg)",
                  }}
                />
                <span
                  className="block w-4.5 h-0.5 rounded-full bg-foreground"
                  style={{
                    transition: "transform 0.25s ease, opacity 0.25s ease",
                    opacity: menuOpen ? 0 : 1,
                    transform: menuOpen ? "scaleX(0)" : "scaleX(1)",
                  }}
                />
                <span
                  className="block w-4.5 h-0.5 rounded-full bg-foreground"
                  style={{
                    transition: "transform 0.25s ease, opacity 0.25s ease",
                    transform: menuOpen
                      ? "translateY(-6px) rotate(-45deg)"
                      : "translateY(0) rotate(0deg)",
                  }}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile full-screen glass overlay */}
      <div
        className="md:hidden fixed inset-0 z-[-1] flex flex-col items-center justify-center"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          background: "oklch(0.99 0.005 0 / 0.97)",
          backdropFilter: "blur(40px) saturate(200%)",
          WebkitBackdropFilter: "blur(40px) saturate(200%)",
          transform: menuOpen ? "translateY(0)" : "translateY(-12px)",
          transition:
            "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease",
        }}
        aria-hidden={!menuOpen}
      >
        {/* Mobile menu ambient orb */}
        <div
          aria-hidden="true"
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, oklch(0.62 0.25 42 / 0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <nav
          className="flex flex-col items-center gap-2"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link, i) => (
            <button
              key={link.href}
              type="button"
              data-ocid={`navbar.mobile_${link.label.toLowerCase()}_link`}
              onClick={() => handleNav(link.href)}
              className="group relative px-8 py-4 text-2xl font-mono font-bold uppercase tracking-widest transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color:
                  activeSection === link.href
                    ? "oklch(0.62 0.25 42)"
                    : undefined,
                textShadow:
                  activeSection === link.href
                    ? "0 0 20px oklch(0.62 0.25 42 / 0.7)"
                    : "none",
                animation: `fade-in 0.4s ease-out ${i * 0.07}s both`,
              }}
            >
              <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-200 text-lg mr-2">
                0{i + 1}.
              </span>
              {link.label}
            </button>
          ))}
          {/* Resume button in mobile menu */}
          <a
            href="/assets/mariyam-babbar-cv.pdf"
            download="Mariyam-Babbar-CV.pdf"
            data-ocid="navbar.mobile_resume_button"
            onClick={() => setMenuOpen(false)}
            className="mt-4 inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full font-bold text-sm text-white transition-all duration-300 hover:scale-105"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              background:
                "linear-gradient(135deg, oklch(0.62 0.25 42) 0%, oklch(0.68 0.22 50) 100%)",
              boxShadow:
                "0 0 28px oklch(0.58 0.24 40 / 0.4), 0 8px 24px oklch(0 0 0 / 0.12)",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 15V3m0 12-4-4m4 4 4-4M2 17l.621 2.485A2 2 0 0 0 4.561 21h14.878a2 2 0 0 0 1.94-1.515L22 17" />
            </svg>
            Download Resume
          </a>
          {/* Available for work pill in mobile menu */}
          <div
            className="mt-4 flex items-center gap-2 px-4 py-2 rounded-full text-sm"
            style={{
              background: "oklch(0.97 0.03 142 / 0.6)",
              border: "1px solid oklch(0.50 0.15 142 / 0.4)",
              color: "oklch(0.40 0.12 142)",
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{
                background: "oklch(0.55 0.18 142)",
                boxShadow: "0 0 8px oklch(0.55 0.18 142)",
                animation: "dot-pulse 2s ease-in-out infinite",
              }}
            />
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.05em",
              }}
            >
              Open to Work
            </span>
          </div>
        </nav>
      </div>

      <style>{`
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 16px oklch(0.55 0.22 40 / 0.4); }
          50% { box-shadow: 0 0 28px oklch(0.55 0.22 40 / 0.7), 0 0 48px oklch(0.55 0.22 40 / 0.3); }
        }
        @keyframes terminal-blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        @keyframes dot-pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.7; }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </header>
  );
}
