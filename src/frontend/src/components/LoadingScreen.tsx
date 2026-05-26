import { MBLogo } from "@/components/MBLogo";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);

  const STATUS_MESSAGES = [
    "INITIALIZING...",
    "LOADING ASSETS...",
    "ALMOST READY...",
  ];

  useEffect(() => {
    const steps = [
      { delay: 120, value: 20 },
      { delay: 500, value: 48 },
      { delay: 900, value: 72 },
      { delay: 1300, value: 89 },
      { delay: 1700, value: 100 },
    ];
    const timers = steps.map(({ delay, value }) =>
      setTimeout(() => setProgress(value), delay),
    );
    const statusTimers = [
      setTimeout(() => setStatusIndex(1), 600),
      setTimeout(() => setStatusIndex(2), 1300),
    ];
    const fadeTimer = setTimeout(() => setFadeOut(true), 2100);
    const removeTimer = setTimeout(() => setVisible(false), 2900);
    return () => {
      timers.forEach(clearTimeout);
      statusTimers.forEach(clearTimeout);
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  const particles = [
    { left: "12%", top: "18%", delay: "0s", duration: "3.2s", size: "3px" },
    { left: "82%", top: "14%", delay: "0.8s", duration: "4.1s", size: "2px" },
    { left: "22%", top: "76%", delay: "1.4s", duration: "3.6s", size: "3px" },
    { left: "72%", top: "70%", delay: "0.3s", duration: "4.8s", size: "2px" },
    { left: "50%", top: "10%", delay: "1.9s", duration: "3.0s", size: "2px" },
    { left: "90%", top: "48%", delay: "0.6s", duration: "4.4s", size: "3px" },
    { left: "8%", top: "58%", delay: "2.1s", duration: "3.8s", size: "2px" },
    { left: "62%", top: "90%", delay: "1.1s", duration: "4.2s", size: "3px" },
    { left: "35%", top: "35%", delay: "2.5s", duration: "3.5s", size: "2px" },
    { left: "55%", top: "60%", delay: "0.4s", duration: "4.6s", size: "3px" },
  ];

  return (
    <div
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-background overflow-hidden"
      style={{
        transition: "opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
        opacity: fadeOut ? 0 : 1,
        pointerEvents: fadeOut ? "none" : "all",
      }}
    >
      {/* Ambient gradient orbs */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, oklch(0.62 0.25 42 / 0.16) 0%, transparent 65%)",
            filter: "blur(80px)",
            animation: "floating-orb 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute top-1/4 right-0 w-[360px] h-[360px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, oklch(0.72 0.22 52 / 0.10) 0%, transparent 70%)",
            filter: "blur(50px)",
            animation: "floating-orb 12s ease-in-out infinite 2s",
          }}
        />
        <div
          className="absolute bottom-1/4 left-0 w-[280px] h-[280px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, oklch(0.58 0.28 35 / 0.10) 0%, transparent 70%)",
            filter: "blur(40px)",
            animation: "floating-orb 10s ease-in-out infinite 4s",
          }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[200px] h-[200px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, oklch(0.68 0.24 48 / 0.08) 0%, transparent 70%)",
            filter: "blur(30px)",
            animation: "floating-orb 7s ease-in-out infinite 1s",
          }}
        />
      </div>

      {/* Floating particles */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {particles.map((p) => (
          <div
            key={`p-${p.left}-${p.top}`}
            className="absolute rounded-full"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              background: "oklch(0.62 0.25 42)",
              boxShadow: "0 0 8px oklch(0.62 0.25 42 / 0.9)",
              animation: `particle-float ${p.duration} ease-out infinite`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div
        className="relative z-10 flex flex-col items-center gap-8"
        style={{
          animation: "loading-fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) both",
        }}
      >
        {/* Orbital rings around logo */}
        <div className="relative flex items-center justify-center">
          {/* Outermost ring */}
          <div
            className="absolute w-44 h-44 rounded-full"
            style={{
              border: "1px solid oklch(0.62 0.25 42 / 0.10)",
              animation: "ring-spin-reverse 14s linear infinite",
            }}
          />
          {/* Ring 4 with orbiting dot — amber tint */}
          <div
            className="absolute w-36 h-36 rounded-full"
            style={{
              border: "1px dashed oklch(0.68 0.24 48 / 0.20)",
              animation: "ring-spin-reverse 10s linear infinite",
            }}
          >
            <div
              className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
              style={{
                background: "oklch(0.75 0.20 52)",
                boxShadow: "0 0 10px oklch(0.68 0.22 50)",
              }}
            />
          </div>
          {/* Ring 3 with orbiting dot */}
          <div
            className="absolute w-28 h-28 rounded-full"
            style={{
              border: "1px dashed oklch(0.62 0.25 42 / 0.30)",
              animation: "ring-spin-slow 7s linear infinite",
            }}
          >
            <div
              className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
              style={{
                background: "oklch(0.72 0.20 52)",
                boxShadow: "0 0 8px oklch(0.62 0.25 42)",
              }}
            />
          </div>
          {/* Ring 2 */}
          <div
            className="absolute w-20 h-20 rounded-full"
            style={{
              border: "1.5px solid oklch(0.62 0.25 42 / 0.45)",
              borderTopColor: "oklch(0.62 0.25 42 / 0.95)",
              animation: "ring-spin-slow 2.5s linear infinite",
            }}
          >
            <div
              className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full"
              style={{
                background: "oklch(0.62 0.25 42)",
                boxShadow:
                  "0 0 12px oklch(0.62 0.25 42), 0 0 24px oklch(0.62 0.25 42 / 0.5)",
              }}
            />
          </div>
          {/* Inner ring counter */}
          <div
            className="absolute w-[60px] h-[60px] rounded-full"
            style={{
              border: "1px solid oklch(0.62 0.25 42 / 0.30)",
              borderBottomColor: "oklch(0.72 0.20 52 / 0.9)",
              animation: "ring-spin-reverse 1.8s linear infinite",
            }}
          />
          {/* Center logo */}
          <div
            className="relative z-10 flex items-center justify-center"
            style={{
              filter:
                "drop-shadow(0 0 24px oklch(0.62 0.25 42 / 0.85)) drop-shadow(0 0 48px oklch(0.62 0.25 42 / 0.4))",
              animation:
                "pulse-glow 2.5s ease-in-out infinite, logo-scale-pulse 2s ease-in-out infinite",
            }}
          >
            <MBLogo size={64} />
          </div>
        </div>

        {/* MARIYAM.DEV title */}
        <div
          className="text-center space-y-2"
          style={{ animation: "fade-in 0.8s ease-out 0.3s both" }}
        >
          <h1
            className="text-4xl font-bold tracking-widest uppercase"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              background:
                "linear-gradient(90deg, oklch(0.58 0.26 38) 0%, oklch(0.72 0.24 45) 30%, oklch(0.88 0.12 52) 50%, oklch(0.72 0.24 45) 70%, oklch(0.58 0.26 38) 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "text-shimmer 3s ease-in-out infinite",
            }}
          >
            MARIYAM.DEV
          </h1>
          <p
            className="text-xs tracking-[0.3em] uppercase"
            style={{
              color: "oklch(0.55 0.01 0)",
              fontFamily: "'JetBrains Mono', monospace",
              animation: "loading-text-pulse 1.8s ease-in-out infinite",
            }}
          >
            Loading Portfolio...
          </p>
        </div>

        {/* Status + progress */}
        <div className="flex flex-col items-center gap-3 w-72">
          <p
            key={statusIndex}
            className="text-xs font-semibold tracking-[0.25em] uppercase"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: "oklch(0.62 0.25 42)",
              textShadow: "0 0 12px oklch(0.62 0.25 42 / 0.5)",
              animation: "fade-in 0.3s ease-out both",
            }}
          >
            {STATUS_MESSAGES[statusIndex]}
          </p>
          {/* Track */}
          <div
            className="w-full h-1 rounded-full overflow-hidden relative"
            style={{
              background: "oklch(0.90 0.01 0 / 0.6)",
              border: "1px solid oklch(0.85 0.02 0 / 0.4)",
              backdropFilter: "blur(4px)",
            }}
          >
            {/* Fill */}
            <div
              className="h-full rounded-full relative overflow-hidden"
              style={{
                width: `${progress}%`,
                background:
                  "linear-gradient(90deg, oklch(0.55 0.26 38), oklch(0.68 0.25 44), oklch(0.78 0.20 52))",
                boxShadow:
                  "0 0 14px oklch(0.62 0.25 42 / 0.8), 0 0 28px oklch(0.62 0.25 42 / 0.4)",
                transition: "width 0.45s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              {/* Shine sweep */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, oklch(1 0 0 / 0.4) 50%, transparent 100%)",
                  backgroundSize: "200% 100%",
                  animation: "shine-sweep 1.5s ease-in-out infinite",
                }}
              />
              {/* Glow trail */}
              <div
                className="absolute right-0 top-0 bottom-0 w-10"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, oklch(0.90 0.12 52 / 0.9))",
                  filter: "blur(2px)",
                }}
              />
            </div>
          </div>
          <span
            className="text-xs"
            style={{
              color: "oklch(0.62 0.25 42)",
              fontFamily: "'JetBrains Mono', monospace",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {progress}%
          </span>
          {/* Subtext label */}
          <p
            className="text-xs tracking-[0.2em] uppercase"
            style={{
              color: "oklch(0.55 0.01 0)",
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: "0.18em",
              animation: "loading-text-pulse 2s ease-in-out infinite 0.5s both",
            }}
          >
            Crafting your experience...
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes ring-spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes ring-spin-reverse { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 40px oklch(0.58 0.24 40 / 0.7), 0 0 80px oklch(0.58 0.24 40 / 0.35), inset 0 1px 0 oklch(1 0 0 / 0.2); }
          50% { box-shadow: 0 0 60px oklch(0.58 0.24 40 / 0.95), 0 0 120px oklch(0.58 0.24 40 / 0.55), inset 0 1px 0 oklch(1 0 0 / 0.2); }
        }
        @keyframes text-shimmer { 0% { background-position: 200% center; } 100% { background-position: -200% center; } }
        @keyframes floating-orb { 0%, 100% { transform: translateY(0px) scale(1); opacity: 0.5; } 33% { transform: translateY(-28px) scale(1.07); opacity: 0.7; } 66% { transform: translateY(-12px) scale(0.94); opacity: 0.55; } }
        @keyframes particle-float { 0% { transform: translateY(0px) scale(1); opacity: 0; } 20% { opacity: 1; } 80% { opacity: 0.8; } 100% { transform: translateY(-100px) scale(0.3); opacity: 0; } }
        @keyframes loading-text-pulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
        @keyframes shine-sweep { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @keyframes logo-scale-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.04); } }
        @keyframes loading-fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
