import { MBLogo } from "@/components/MBLogo";
import { Github, Linkedin, Mail } from "lucide-react";
import type React from "react";

function XIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const NAV_COLS = [
  {
    heading: "Explore",
    links: [
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
    ],
  },
  {
    heading: "Work",
    links: [
      { label: "Projects", href: "#projects" },
      { label: "Achievements", href: "#achievements" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Contact", href: "#contact" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/mariyam-babbar-35078231b",
      },
      { label: "GitHub", href: "https://github.com/mariyamirfan" },
    ],
  },
];

const SOCIAL_LINKS = [
  { icon: Github, label: "GitHub", href: "https://github.com/mariyamirfan" },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mariyam-babbar-35078231b",
  },
  { icon: "x", label: "X / Twitter", href: "https://x.com/mariyam_babbar" },
  { icon: Mail, label: "Email", href: "mailto:mariyamirfan110@gmail.com" },
];

const ORANGE = "oklch(0.62 0.27 42)";

function scrollTo(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith("#")) return;
  e.preventDefault();
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        backdropFilter: "blur(24px) saturate(180%)",
        WebkitBackdropFilter: "blur(24px) saturate(180%)",
        background: "oklch(0.97 0.006 40 / 0.85)",
        borderTop: "none",
      }}
      data-ocid="footer"
    >
      <style>{`
        @keyframes footer-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .footer-cursor {
          animation: footer-blink 1.2s step-end infinite;
          color: oklch(0.62 0.27 42);
        }
        .footer-social-pill {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.5rem 1.1rem; border-radius: 9999px;
          border: 1.5px solid oklch(0.62 0.27 42 / 0.2);
          background: oklch(0.62 0.27 42 / 0.06);
          backdrop-filter: blur(10px);
          font-size: 0.8rem; font-weight: 600;
          text-decoration: none; color: inherit;
          transition: all 0.25s cubic-bezier(0.34, 1.4, 0.64, 1);
        }
        .footer-social-pill:hover {
          transform: translateY(-3px);
          border-color: oklch(0.62 0.27 42 / 0.55);
          background: oklch(0.62 0.27 42 / 0.12);
          box-shadow: 0 8px 24px oklch(0.62 0.27 42 / 0.2);
          color: oklch(0.62 0.27 42);
        }
        .footer-nav-link {
          font-size: 0.875rem;
          opacity: 0.65;
          text-decoration: none;
          color: inherit;
          transition: all 0.2s ease;
          display: inline-block;
        }
        .footer-nav-link:hover {
          opacity: 1;
          color: oklch(0.62 0.27 42);
          transform: translateX(3px);
        }
      `}</style>

      {/* Top gradient divider */}
      <div
        aria-hidden="true"
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, transparent 0%, oklch(0.62 0.27 42 / 0.7) 50%, transparent 100%)",
          boxShadow: "0 0 12px oklch(0.62 0.27 42 / 0.4)",
          opacity: 0.5,
        }}
      />

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-48 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 50% 0%, oklch(0.62 0.27 42 / 0.06) 0%, transparent 80%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        {/* Top section */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 mb-12">
          {/* Logo + tagline */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2.5">
              <div
                style={{
                  filter: "drop-shadow(0 0 8px oklch(0.62 0.27 42 / 0.6))",
                }}
              >
                <MBLogo size={32} />
              </div>
              <span
                className="font-mono font-bold text-xl"
                style={{ color: ORANGE, letterSpacing: "0.05em" }}
              >
                MARIYAM.DEV
              </span>
            </div>
            <p className="text-muted-foreground text-sm italic mt-2">
              Building the future, one line at a time
            </p>
          </div>

          {/* Nav columns */}
          <div className="flex flex-wrap gap-12">
            {NAV_COLS.map((col) => (
              <div key={col.heading}>
                <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  {col.heading}
                </div>
                <div className="flex flex-col gap-2">
                  {col.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="footer-nav-link"
                      target={
                        link.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        link.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      onClick={(e) =>
                        scrollTo(
                          e as React.MouseEvent<HTMLAnchorElement>,
                          link.href,
                        )
                      }
                      data-ocid={`footer.nav.${link.label.toLowerCase()}.link`}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div
          aria-hidden="true"
          style={{
            height: "1px",
            background:
              "linear-gradient(90deg, transparent 0%, oklch(0.62 0.27 42 / 0.2) 50%, transparent 100%)",
            marginBottom: "2rem",
          }}
        />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <span className="text-muted-foreground text-xs">
            &copy; {year} Mariyam Babbar. All rights reserved.
          </span>

          {/* Social pills */}
          <div className="flex items-center gap-3 flex-wrap justify-center">
            {SOCIAL_LINKS.map((s) => {
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="footer-social-pill"
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  data-ocid={`footer.social.${s.label.toLowerCase().replace(/[^a-z0-9]/g, "_")}.link`}
                >
                  {s.icon === "x" ? (
                    <XIcon size={14} />
                  ) : (
                    <s.icon size={14} aria-hidden="true" />
                  )}
                  {s.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
