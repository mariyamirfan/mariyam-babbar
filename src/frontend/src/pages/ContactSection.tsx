import {
  AlertCircle,
  CheckCircle,
  Github,
  Linkedin,
  Mail,
  Send,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type React from "react";

const ORANGE = "oklch(0.62 0.27 42)";

type ToastType = "success" | "error";
interface ToastData {
  id: number;
  type: ToastType;
  message: string;
  dismissing: boolean;
}

const CONTACT_CARDS = [
  {
    icon: Mail,
    label: "Send an Email",
    value: "mariyamirfan110@gmail.com",
    href: "mailto:mariyamirfan110@gmail.com",
  },
  {
    icon: Linkedin,
    label: "Connect on LinkedIn",
    value: "linkedin.com/in/mariyam-babbar",
    href: "https://www.linkedin.com/in/mariyam-babbar-35078231b",
    target: "_blank",
  },
  {
    icon: Github,
    label: "View My Code",
    value: "github.com/mariyamirfan",
    href: "https://github.com/mariyamirfan",
    target: "_blank",
  },
];

const PARTICLES = [
  { top: "8%", left: "5%", delay: 0 },
  { top: "15%", left: "88%", delay: 0.4 },
  { top: "25%", left: "15%", delay: 0.8 },
  { top: "35%", left: "92%", delay: 1.2 },
  { top: "48%", left: "3%", delay: 0.6 },
  { top: "55%", left: "78%", delay: 1.5 },
  { top: "65%", left: "10%", delay: 0.2 },
  { top: "72%", left: "95%", delay: 0.9 },
  { top: "80%", left: "20%", delay: 1.1 },
  { top: "88%", left: "70%", delay: 0.3 },
  { top: "92%", left: "45%", delay: 0.7 },
  { top: "18%", left: "52%", delay: 1.3 },
];

function Toast({
  toast,
  onDismiss,
}: { toast: ToastData; onDismiss: (id: number) => void }) {
  const isSuccess = toast.type === "success";
  return (
    <div
      className="cs-toast"
      style={{
        animation: toast.dismissing
          ? "cs-toast-out 0.35s ease forwards"
          : "cs-toast-in 0.3s ease forwards",
        background: isSuccess
          ? "oklch(0.97 0.02 145 / 0.92)"
          : "oklch(0.97 0.02 25 / 0.92)",
        borderColor: isSuccess
          ? "oklch(0.65 0.18 145 / 0.5)"
          : "oklch(0.62 0.27 42 / 0.5)",
      }}
      role="alert"
      aria-live="polite"
      data-ocid={
        toast.type === "success"
          ? "contact.success_state"
          : "contact.error_state"
      }
    >
      <div className="flex items-start gap-3">
        <div
          className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-0.5"
          style={{
            background: isSuccess
              ? "oklch(0.65 0.18 145 / 0.15)"
              : "oklch(0.62 0.27 42 / 0.12)",
          }}
        >
          {isSuccess ? (
            <CheckCircle size={16} style={{ color: "oklch(0.45 0.18 145)" }} />
          ) : (
            <AlertCircle size={16} style={{ color: ORANGE }} />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p
            className="text-sm font-semibold mb-0.5"
            style={{
              color: isSuccess ? "oklch(0.35 0.15 145)" : "oklch(0.35 0.22 42)",
            }}
          >
            {isSuccess ? "Message Sent!" : "Sending Failed"}
          </p>
          <p
            className="text-xs leading-relaxed"
            style={{
              color: isSuccess ? "oklch(0.45 0.1 145)" : "oklch(0.45 0.18 42)",
            }}
          >
            {toast.message}
          </p>
        </div>
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={() => onDismiss(toast.id)}
          className="shrink-0 p-1 rounded-lg transition-all hover:opacity-70"
          style={{
            color: isSuccess ? "oklch(0.55 0.12 145)" : "oklch(0.55 0.2 42)",
          }}
          data-ocid="contact.close_button"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}

function ToastContainer({
  toasts,
  onDismiss,
}: { toasts: ToastData[]; onDismiss: (id: number) => void }) {
  if (toasts.length === 0) return null;
  return (
    <div
      className="fixed top-6 right-6 z-50 flex flex-col gap-3"
      style={{ maxWidth: "22rem", width: "calc(100vw - 3rem)" }}
      aria-label="Notifications"
    >
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

function FloatingParticle({
  top,
  left,
  delay,
}: { top: string; left: string; delay: number }) {
  return (
    <div
      aria-hidden="true"
      className="absolute w-1 h-1 rounded-full pointer-events-none"
      style={{
        top,
        left,
        background: ORANGE,
        boxShadow: `0 0 6px ${ORANGE}`,
        animation: `cs-pulse-glow 3s ${delay}s ease-in-out infinite`,
      }}
    />
  );
}

function AnimatedCheckmark() {
  return (
    <svg
      width="80"
      height="80"
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mx-auto"
      aria-hidden="true"
    >
      <circle
        cx="40"
        cy="40"
        r="36"
        stroke={ORANGE}
        strokeWidth="3"
        fill="oklch(0.62 0.27 42 / 0.12)"
        style={{
          strokeDasharray: "226",
          strokeDashoffset: "0",
          animation: "cs-check-circle 0.6s cubic-bezier(0.4,0,0.2,1) forwards",
        }}
      />
      <polyline
        points="24,40 36,52 56,30"
        stroke={ORANGE}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        style={{
          strokeDasharray: "50",
          strokeDashoffset: "50",
          animation:
            "cs-check-mark 0.5s 0.4s cubic-bezier(0.4,0,0.2,1) forwards",
        }}
      />
    </svg>
  );
}

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [rateLimitUntil, setRateLimitUntil] = useState<number | null>(null);
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const toastIdRef = useRef(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    _honey: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Rate limit countdown
  const [rateLimitSeconds, setRateLimitSeconds] = useState(0);
  useEffect(() => {
    if (!rateLimitUntil) return;
    const tick = () => {
      const remaining = Math.ceil((rateLimitUntil - Date.now()) / 1000);
      if (remaining <= 0) {
        setRateLimitSeconds(0);
        setRateLimitUntil(null);
      } else {
        setRateLimitSeconds(remaining);
      }
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [rateLimitUntil]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, dismissing: true } : t)),
    );
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 350);
  }, []);

  const addToast = useCallback(
    (type: ToastType, message: string, duration: number) => {
      const id = ++toastIdRef.current;
      setToasts((prev) => [...prev, { id, type, message, dismissing: false }]);
      setTimeout(() => dismissToast(id), duration);
    },
    [dismissToast],
  );

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      errs.name = form.name.trim()
        ? "Name must be at least 2 characters"
        : "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email address";
    if (!form.subject.trim() || form.subject.trim().length < 3)
      errs.subject = form.subject.trim()
        ? "Subject must be at least 3 characters"
        : "Subject is required";
    if (!form.message.trim() || form.message.trim().length < 10)
      errs.message = form.message.trim()
        ? "Message must be at least 10 characters"
        : "Message is required";
    return errs;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const isRateLimited = rateLimitUntil !== null && Date.now() < rateLimitUntil;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Honeypot check — if filled by a bot, silently succeed
    if (form._honey) {
      setSubmitted(true);
      return;
    }
    if (isRateLimited) return;
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    setSubmitError("");
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        _replyto: form.email.trim(),
        _captcha: "false",
        _subject: `New Portfolio Contact from ${form.name.trim()}`,
        _honey: "",
      };
      const response = await fetch(
        "https://formsubmit.co/ajax/mariyamirfan110@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        },
      );
      if (response.ok) {
        const data = await response.json().catch(() => ({ success: "true" }));
        if (
          data.success === "true" ||
          data.success === true ||
          response.status === 200
        ) {
          setSubmitted(true);
          setForm({
            name: "",
            email: "",
            subject: "",
            message: "",
            _honey: "",
          });
          setRateLimitUntil(Date.now() + 30000);
          addToast(
            "success",
            "Message sent! I'll get back to you within 24 hours. 🚀",
            5000,
          );
        } else {
          throw new Error("FormSubmit returned unsuccessful response");
        }
      } else {
        throw new Error(`HTTP ${response.status}`);
      }
    } catch (err) {
      const errorMsg =
        "Message delivery failed. Please email me directly — I respond within 24 hours.";
      setSubmitError(errorMsg);
      addToast("error", errorMsg, 8000);
      console.error("FormSubmit error:", err);
    }
    setSubmitting(false);
  };

  const inputClass = (field: string) =>
    `w-full rounded-xl px-4 py-3 text-sm bg-white/5 border transition-all duration-200
     focus:outline-none focus:ring-2 backdrop-blur-sm ${
       errors[field]
         ? "border-red-400 focus:ring-red-400/20"
         : "border-white/10 cs-input-focus"
     }`;

  return (
    <>
      <style>{`
        @keyframes cs-check-circle { from { stroke-dashoffset: 226; } to { stroke-dashoffset: 0; } }
        @keyframes cs-check-mark { from { stroke-dashoffset: 50; } to { stroke-dashoffset: 0; } }
        @keyframes cs-pulse-glow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(2); }
        }
        @keyframes cs-orb-float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        @keyframes cs-fade-up { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes cs-slide-right { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes cs-glow-btn {
          0%, 100% { box-shadow: 0 4px 20px oklch(0.62 0.27 42 / 0.35); }
          50% { box-shadow: 0 8px 40px oklch(0.62 0.27 42 / 0.6); }
        }
        @keyframes cs-toast-in {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes cs-toast-out {
          from { opacity: 1; transform: translateX(0); }
          to { opacity: 0; transform: translateX(110%); }
        }
        .cs-toast {
          padding: 1rem 1.1rem;
          border-radius: 1rem;
          border: 1.5px solid;
          backdrop-filter: blur(20px);
          box-shadow: 0 8px 32px oklch(0 0 0 / 0.12), 0 2px 8px oklch(0 0 0 / 0.06);
        }
        .cs-visible .cs-f1 { animation: cs-fade-up 0.6s 0.1s ease both; }
        .cs-visible .cs-f2 { animation: cs-fade-up 0.6s 0.2s ease both; }
        .cs-visible .cs-f3 { animation: cs-fade-up 0.6s 0.3s ease both; }
        .cs-visible .cs-s1 { animation: cs-slide-right 0.5s 0.15s ease both; }
        .cs-visible .cs-s2 { animation: cs-slide-right 0.5s 0.3s ease both; }
        .cs-visible .cs-s3 { animation: cs-slide-right 0.5s 0.45s ease both; }
        .cs-orb-1 { animation: cs-orb-float 7s ease-in-out infinite; }
        .cs-orb-2 { animation: cs-orb-float 9s 1.5s ease-in-out infinite; }
        .cs-orb-3 { animation: cs-orb-float 11s 3s ease-in-out infinite; }
        .cs-contact-card {
          display: flex; align-items: center; gap: 1rem;
          padding: 1.1rem 1.25rem; border-radius: 1.25rem;
          background: oklch(1 0 0 / 0.5);
          border: 1.5px solid oklch(0.62 0.27 42 / 0.12);
          backdrop-filter: blur(16px);
          transition: all 0.25s cubic-bezier(0.34, 1.4, 0.64, 1);
          text-decoration: none; color: inherit;
        }
        .cs-contact-card:hover {
          border-color: oklch(0.62 0.27 42 / 0.5);
          box-shadow: 0 8px 32px oklch(0.62 0.27 42 / 0.18);
          transform: translateX(6px);
        }
        .cs-avail-dot {
          width: 7px; height: 7px; border-radius: 9999px;
          background: oklch(0.7 0.2 145);
          box-shadow: 0 0 6px oklch(0.7 0.2 145 / 0.6);
          animation: cs-pulse-glow 2s ease-in-out infinite;
          flex-shrink: 0;
        }
        .cs-form-glass {
          background: oklch(1 0 0 / 0.5);
          border: 1.5px solid oklch(0.62 0.27 42 / 0.1);
          backdrop-filter: blur(20px);
        }
        .cs-input-focus:focus {
          border-color: oklch(0.62 0.27 42) !important;
          box-shadow: 0 0 0 2px oklch(0.62 0.27 42 / 0.2), 0 0 20px oklch(0.62 0.27 42 / 0.1) !important;
        }
        .cs-btn-submit {
          background: linear-gradient(135deg, oklch(0.58 0.24 40) 0%, oklch(0.65 0.27 48) 100%);
          animation: cs-glow-btn 2.8s ease-in-out infinite;
          transition: transform 0.18s cubic-bezier(0.34, 1.4, 0.64, 1), box-shadow 0.2s ease;
        }
        .cs-btn-submit:hover:not(:disabled) {
          transform: scale(1.025) translateY(-1px);
          animation: none;
          box-shadow: 0 8px 40px oklch(0.62 0.27 42 / 0.55);
        }
        .cs-btn-submit:disabled { opacity: 0.7; cursor: not-allowed; }
      `}</style>

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      <section
        id="contact"
        ref={sectionRef}
        data-ocid="contact.section"
        className={`relative py-24 lg:py-32 overflow-hidden${visible ? " cs-visible" : ""}`}
      >
        {/* Background orbs */}
        <div
          aria-hidden="true"
          className="cs-orb-1 pointer-events-none absolute -top-32 left-[8%] w-[36rem] h-[36rem] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.62 0.27 42 / 0.08) 0%, transparent 65%)",
          }}
        />
        <div
          aria-hidden="true"
          className="cs-orb-2 pointer-events-none absolute bottom-0 right-[5%] w-[28rem] h-[28rem] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.68 0.22 50 / 0.06) 0%, transparent 65%)",
          }}
        />
        <div
          aria-hidden="true"
          className="cs-orb-3 pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[20rem] h-[20rem] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.62 0.27 42 / 0.04) 0%, transparent 70%)",
          }}
        />

        {/* Floating particles */}
        {PARTICLES.map((p) => (
          <FloatingParticle
            key={`${p.top}-${p.left}`}
            top={p.top}
            left={p.left}
            delay={p.delay}
          />
        ))}

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          {/* Header */}
          <div className="text-center mb-16 lg:mb-20">
            <div
              className="cs-f1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-6 font-mono text-xs tracking-widest uppercase"
              style={{
                borderColor: "oklch(0.62 0.27 42 / 0.3)",
                background: "oklch(0.62 0.27 42 / 0.08)",
                color: ORANGE,
              }}
            >
              GET IN TOUCH
            </div>
            <h2
              className="cs-f2 font-display font-bold text-4xl lg:text-6xl mb-4"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.14 0.015 0) 0%, oklch(0.62 0.27 42) 50%, oklch(0.55 0.24 38) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Let&apos;s Build Something
            </h2>
            <p className="cs-f3 text-muted-foreground text-lg max-w-xl mx-auto">
              Have a project in mind? I&apos;d love to create it with you.
            </p>
          </div>

          {/* Two-column layout */}
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
            {/* Left column */}
            <div className="w-full lg:w-2/5 space-y-8">
              <p className="text-muted-foreground leading-relaxed">
                I&apos;m always open to exciting projects, collaborations, and
                opportunities. Whether you want a website, an AI system, or just
                want to say hello &mdash; I&apos;m here.
              </p>

              <div className="space-y-3">
                {CONTACT_CARDS.map((card, i) => {
                  const Icon = card.icon;
                  return (
                    <a
                      key={card.label}
                      href={card.href}
                      target={(card as { target?: string }).target}
                      rel={
                        (card as { target?: string }).target === "_blank"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className={`cs-contact-card cs-s${i + 1}`}
                      data-ocid={`contact.card.${i + 1}`}
                    >
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: "oklch(0.62 0.27 42 / 0.12)",
                          border: "1px solid oklch(0.62 0.27 42 / 0.25)",
                        }}
                      >
                        <Icon
                          size={18}
                          style={{ color: ORANGE }}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-0.5">
                          {card.label}
                        </div>
                        <div className="text-sm font-semibold text-foreground truncate">
                          {card.value}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>

              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono"
                style={{
                  background: "oklch(0.75 0.18 145 / 0.1)",
                  border: "1.5px solid oklch(0.75 0.18 145 / 0.3)",
                  color: "oklch(0.45 0.16 145)",
                }}
              >
                <div className="cs-avail-dot" />
                Currently available for freelance projects
              </div>
            </div>

            {/* Right column — Form */}
            <div className="w-full lg:w-3/5">
              <div className="cs-form-glass rounded-3xl p-8 lg:p-10 floating-card">
                {submitted ? (
                  <div
                    className="text-center py-8 space-y-5"
                    data-ocid="contact.success_state"
                  >
                    <div className="mb-4">
                      <AnimatedCheckmark />
                    </div>
                    <h3
                      className="font-display font-bold text-2xl lg:text-3xl"
                      style={{ color: ORANGE }}
                    >
                      Message Sent!
                    </h3>
                    <p className="text-muted-foreground">
                      I&apos;ll get back to you within 24 hours. Looking forward
                      to connecting! 🚀
                    </p>
                    {/* First-use activation note */}
                    <div
                      className="mx-auto max-w-sm rounded-2xl p-4 text-left text-xs leading-relaxed"
                      style={{
                        background: "oklch(0.62 0.27 42 / 0.07)",
                        border: "1.5px solid oklch(0.62 0.27 42 / 0.25)",
                        color: "oklch(0.42 0.18 42)",
                      }}
                    >
                      <span
                        className="font-bold uppercase tracking-wide block mb-1"
                        style={{ color: ORANGE }}
                      >
                        📬 First-time setup notice
                      </span>
                      If this is the <strong>first ever submission</strong>,
                      check{" "}
                      <span className="font-semibold">
                        mariyamirfan110@gmail.com
                      </span>{" "}
                      for a <strong>FormSubmit activation email</strong> and
                      click the confirmation link — this enables all future
                      deliveries. You only need to do this once.
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setSubmitError("");
                      }}
                      className="mt-2 px-6 py-2.5 rounded-xl text-sm font-semibold border transition-all hover:scale-105"
                      style={{
                        borderColor: "oklch(0.62 0.27 42 / 0.4)",
                        color: ORANGE,
                        background: "oklch(0.62 0.27 42 / 0.08)",
                      }}
                      data-ocid="contact.send_another_button"
                    >
                      {isRateLimited
                        ? `Wait ${rateLimitSeconds}s before sending again`
                        : "Send Another Message"}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    {/* Honeypot spam protection — must stay hidden */}
                    <input
                      type="text"
                      name="_honey"
                      value={form._honey}
                      onChange={handleChange}
                      style={{ display: "none" }}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                    />

                    <div className="flex items-center gap-3 mb-8">
                      <Send
                        size={20}
                        style={{ color: ORANGE }}
                        aria-hidden="true"
                      />
                      <h3 className="font-display font-bold text-xl">
                        Send a Message
                      </h3>
                    </div>

                    <div className="space-y-5">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="cs-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
                        >
                          Name{" "}
                          <span style={{ color: "oklch(0.55 0.22 25)" }}>
                            *
                          </span>
                        </label>
                        <input
                          id="cs-name"
                          name="name"
                          type="text"
                          required
                          disabled={submitting}
                          value={form.name}
                          onChange={handleChange}
                          className={`cs-input ${inputClass("name")}`}
                          placeholder="Your full name"
                          data-ocid="contact.name_input"
                        />
                        {errors.name && (
                          <p
                            className="mt-1 text-xs"
                            style={{ color: "oklch(0.55 0.22 25)" }}
                            data-ocid="contact.name_field_error"
                            role="alert"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="cs-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
                        >
                          Email{" "}
                          <span style={{ color: "oklch(0.55 0.22 25)" }}>
                            *
                          </span>
                        </label>
                        <input
                          id="cs-email"
                          name="email"
                          type="email"
                          required
                          disabled={submitting}
                          value={form.email}
                          onChange={handleChange}
                          className={`cs-input ${inputClass("email")}`}
                          placeholder="your@email.com"
                          data-ocid="contact.email_input"
                        />
                        {errors.email && (
                          <p
                            className="mt-1 text-xs"
                            style={{ color: "oklch(0.55 0.22 25)" }}
                            data-ocid="contact.email_field_error"
                            role="alert"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>

                      {/* Subject */}
                      <div>
                        <label
                          htmlFor="cs-subject"
                          className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
                        >
                          Subject{" "}
                          <span style={{ color: "oklch(0.55 0.22 25)" }}>
                            *
                          </span>
                        </label>
                        <input
                          id="cs-subject"
                          name="subject"
                          type="text"
                          required
                          disabled={submitting}
                          value={form.subject}
                          onChange={handleChange}
                          className={`cs-input ${inputClass("subject")}`}
                          placeholder="What's it about?"
                          data-ocid="contact.subject_input"
                        />
                        {errors.subject && (
                          <p
                            className="mt-1 text-xs"
                            style={{ color: "oklch(0.55 0.22 25)" }}
                            data-ocid="contact.subject_field_error"
                            role="alert"
                          >
                            {errors.subject}
                          </p>
                        )}
                      </div>

                      {/* Message */}
                      <div>
                        <label
                          htmlFor="cs-message"
                          className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
                        >
                          Message{" "}
                          <span style={{ color: "oklch(0.55 0.22 25)" }}>
                            *
                          </span>
                        </label>
                        <textarea
                          id="cs-message"
                          name="message"
                          required
                          rows={5}
                          disabled={submitting}
                          value={form.message}
                          onChange={handleChange}
                          className={`cs-input resize-none ${inputClass("message")}`}
                          placeholder="Tell me about your project or idea..."
                          data-ocid="contact.message_textarea"
                        />
                        {errors.message && (
                          <p
                            className="mt-1 text-xs"
                            style={{ color: "oklch(0.55 0.22 25)" }}
                            data-ocid="contact.message_field_error"
                            role="alert"
                          >
                            {errors.message}
                          </p>
                        )}
                      </div>

                      {/* Inline error state */}
                      {submitError && (
                        <div
                          className="rounded-2xl p-4 text-sm"
                          style={{
                            background: "oklch(0.97 0.02 25 / 0.9)",
                            border: "1.5px solid oklch(0.62 0.27 42 / 0.45)",
                            color: "oklch(0.35 0.22 42)",
                          }}
                          role="alert"
                          data-ocid="contact.error_state"
                        >
                          <p className="font-semibold mb-1 flex items-center gap-2">
                            <span>⚠️</span> Delivery Failed
                          </p>
                          <p className="text-xs leading-relaxed mb-2">
                            {submitError}
                          </p>
                          <a
                            href="mailto:mariyamirfan110@gmail.com"
                            className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-2 text-xs transition-opacity hover:opacity-70"
                            style={{ color: ORANGE }}
                          >
                            <Mail size={12} />
                            mariyamirfan110@gmail.com
                          </a>
                        </div>
                      )}

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={submitting || isRateLimited}
                        className="cs-btn-submit w-full py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2"
                        data-ocid="contact.submit_button"
                      >
                        {submitting ? (
                          <>
                            <svg
                              className="animate-spin w-4 h-4"
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                            >
                              <circle
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeDasharray="60"
                                strokeDashoffset="20"
                              />
                            </svg>
                            Sending…
                          </>
                        ) : isRateLimited ? (
                          <>
                            <svg
                              className="w-4 h-4"
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                            >
                              <circle
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="2"
                              />
                              <path
                                d="M12 6v6l4 2"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                              />
                            </svg>
                            Wait {rateLimitSeconds}s
                          </>
                        ) : (
                          <>
                            Send Message <span aria-hidden="true">→</span>
                          </>
                        )}
                      </button>

                      <p className="text-center text-xs text-muted-foreground">
                        Or email directly:{" "}
                        <a
                          href="mailto:mariyamirfan110@gmail.com"
                          className="underline underline-offset-2 transition-colors hover:opacity-80"
                          style={{ color: ORANGE }}
                        >
                          mariyamirfan110@gmail.com
                        </a>
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactSection;
