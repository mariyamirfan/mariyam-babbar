import { useEffect, useRef } from "react";

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const exactDotRef = useRef<HTMLDivElement>(null);
  const trailContainerRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const dotPosRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number | null>(null);
  const isHoveringInteractive = useRef(false);

  // Trail: circular buffer of last 10 positions
  const TRAIL_LEN = 10;
  const TRAIL_KEYS = Array.from(
    { length: 10 },
    (_, i) => `trail-dot-${i}`,
  ) as string[];
  const trailPositions = useRef<{ x: number; y: number }[]>(
    Array.from({ length: TRAIL_LEN }, () => ({ x: -200, y: -200 })),
  );
  const trailDotRefs = useRef<(HTMLDivElement | null)[]>(
    Array.from({ length: TRAIL_LEN }, () => null),
  );
  const trailVisible = useRef(false);
  const trailFadeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };

      // Shift trail buffer
      trailPositions.current.unshift({ x: e.clientX, y: e.clientY });
      trailPositions.current.length = TRAIL_LEN;

      // Show trail dots
      if (!trailVisible.current) {
        trailVisible.current = true;
        for (const d of trailDotRefs.current) {
          if (d) d.style.display = "block";
        }
      }
      // Reset fade-out timer
      if (trailFadeTimeout.current) clearTimeout(trailFadeTimeout.current);
      trailFadeTimeout.current = setTimeout(() => {
        trailVisible.current = false;
        for (const d of trailDotRefs.current) {
          if (d) {
            d.style.opacity = "0";
          }
        }
      }, 120);

      if (glowRef.current) {
        glowRef.current.style.setProperty("--x", `${e.clientX}px`);
        glowRef.current.style.setProperty("--y", `${e.clientY}px`);
        glowRef.current.style.opacity = isHoveringInteractive.current
          ? "0.85"
          : "0.7";
      }
      if (haloRef.current) {
        haloRef.current.style.setProperty("--x", `${e.clientX}px`);
        haloRef.current.style.setProperty("--y", `${e.clientY}px`);
        haloRef.current.style.opacity = "1";
      }
      if (exactDotRef.current) {
        exactDotRef.current.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 3}px)`;
        exactDotRef.current.style.opacity = "1";
      }
    };

    const handleMouseLeave = () => {
      if (glowRef.current) glowRef.current.style.opacity = "0";
      if (haloRef.current) haloRef.current.style.opacity = "0";
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (exactDotRef.current) exactDotRef.current.style.opacity = "0";
      trailVisible.current = false;
      for (const d of trailDotRefs.current) {
        if (d) d.style.opacity = "0";
      }
    };

    const handleMouseEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = "1";
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as Element;
      const interactive = target.closest(
        "button, a, [role='button'], input, textarea, select, label",
      );
      isHoveringInteractive.current = !!interactive;
      if (glowRef.current) {
        glowRef.current.style.transform = interactive
          ? "scale(1.2)"
          : "scale(1)";
      }
      if (exactDotRef.current) {
        exactDotRef.current.style.width = interactive ? "10px" : "6px";
        exactDotRef.current.style.height = interactive ? "10px" : "6px";
        exactDotRef.current.style.boxShadow = interactive
          ? "0 0 16px oklch(0.62 0.25 42), 0 0 32px oklch(0.62 0.25 42 / 0.6)"
          : "0 0 8px oklch(0.62 0.25 42 / 0.9), 0 0 16px oklch(0.62 0.25 42 / 0.5)";
      }
    };

    // Laggy follower dot + trail animation loop
    const animateDot = () => {
      const lerp = 0.12;
      dotPosRef.current.x += (posRef.current.x - dotPosRef.current.x) * lerp;
      dotPosRef.current.y += (posRef.current.y - dotPosRef.current.y) * lerp;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotPosRef.current.x - 4}px, ${dotPosRef.current.y - 4}px)`;
      }

      // Update trail dots
      if (trailVisible.current) {
        for (let i = 0; i < TRAIL_LEN; i++) {
          const d = trailDotRefs.current[i];
          const p = trailPositions.current[i];
          if (!d || !p) continue;
          const progress = i / TRAIL_LEN; // 0 = newest, 1 = oldest
          const opacity = Math.max(0, (1 - progress) * 0.7);
          const sz = Math.max(1.5, 5 - progress * 3.5);
          d.style.transform = `translate(${p.x - sz / 2}px, ${p.y - sz / 2}px)`;
          d.style.width = `${sz}px`;
          d.style.height = `${sz}px`;
          d.style.opacity = `${opacity}`;
        }
      }

      rafRef.current = requestAnimationFrame(animateDot);
    };
    rafRef.current = requestAnimationFrame(animateDot);

    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (trailFadeTimeout.current) clearTimeout(trailFadeTimeout.current);
    };
  }, []);

  return (
    <>
      {/* Large 800px radial glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="fixed inset-0 z-[9996] pointer-events-none opacity-0 transition-all duration-700"
        style={{
          background: [
            "radial-gradient(800px circle at var(--x, -999px) var(--y, -999px),",
            "  oklch(0.62 0.27 42 / 0.12) 0%,",
            "  oklch(0.65 0.24 44 / 0.07) 30%,",
            "  oklch(0.68 0.20 48 / 0.04) 55%,",
            "  transparent 70%",
            ")",
          ].join("\n"),
          transition:
            "opacity 0.5s, transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      />
      {/* Inner halo */}
      <div
        ref={haloRef}
        aria-hidden="true"
        className="fixed inset-0 z-[9997] pointer-events-none opacity-0"
        style={{
          background: [
            "radial-gradient(220px circle at var(--x, -999px) var(--y, -999px),",
            "  oklch(0.72 0.24 45 / 0.10) 0%,",
            "  oklch(0.65 0.22 42 / 0.06) 40%,",
            "  transparent 70%",
            ")",
          ].join("\n"),
          transition: "opacity 0.3s",
        }}
      />
      {/* Trail dots container */}
      <div
        ref={trailContainerRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9997] pointer-events-none"
      >
        {TRAIL_KEYS.map((key, i) => (
          <div
            key={key}
            ref={(el) => {
              trailDotRefs.current[i] = el;
            }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "5px",
              height: "5px",
              borderRadius: "9999px",
              background: `oklch(0.72 0.26 45 / ${1 - i / TRAIL_LEN})`,
              boxShadow: `0 0 ${6 - i * 0.5}px oklch(0.62 0.25 42 / 0.7)`,
              willChange: "transform, opacity",
              opacity: 0,
              display: "block",
              pointerEvents: "none",
              transition: "opacity 0.1s",
            }}
          />
        ))}
      </div>
      {/* Laggy follower dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9998] pointer-events-none opacity-0 transition-opacity duration-300"
        style={{
          width: "8px",
          height: "8px",
          borderRadius: "9999px",
          border: "1.5px solid oklch(0.72 0.24 45 / 0.7)",
          background: "transparent",
          willChange: "transform",
          transition: "opacity 0.3s",
        }}
      />
      {/* Exact-follow solid orange dot */}
      <div
        ref={exactDotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9999] pointer-events-none opacity-0"
        style={{
          width: "6px",
          height: "6px",
          borderRadius: "9999px",
          background: "oklch(0.72 0.26 45)",
          boxShadow:
            "0 0 8px oklch(0.62 0.25 42 / 0.9), 0 0 16px oklch(0.62 0.25 42 / 0.5)",
          willChange: "transform",
          transition: "opacity 0.2s, width 0.2s, height 0.2s, box-shadow 0.2s",
        }}
      />
    </>
  );
}
