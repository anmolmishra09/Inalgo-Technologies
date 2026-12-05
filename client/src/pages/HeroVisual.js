import React, { useEffect, useState } from "react";
import "./HeroVisual.css";

const ARCHITECTURE_LAYERS = [
  {
    id: "web",
    step: "01",
    tab: "Web & Apps",
    headline: "Conversion-Engineered Storefronts & Mobile Apps",
    stack: ["React / Next.js", "React Native", "Technical SEO"],
    metrics: [
      { label: "CORE WEB VITALS", value: "98 / 100" },
      { label: "LAUNCH SPRINT", value: "2–4 Wks" },
    ],
    activity: [
      { status: "LIVE", text: "Responsive UI & SEO Schema deployed" },
      { status: "SYNC", text: "Payment gateway & WhatsApp lead capture active" },
    ],
  },
  {
    id: "crm",
    step: "02",
    tab: "CRM & Leads",
    headline: "Unified Sales Pipeline & Instant Lead Routing",
    stack: ["Sales CRM", "Lead Capture", "WhatsApp Cloud API"],
    metrics: [
      { label: "LEAD RESPONSE", value: "< 60 sec" },
      { label: "PIPELINE VIEW", value: "Real-Time" },
    ],
    activity: [
      { status: "AUTO", text: "Meta & website inquiries assigned to sales rep" },
      { status: "SENT", text: "Automated WhatsApp follow-up reminder triggered" },
    ],
  },
  {
    id: "ai",
    step: "03",
    tab: "AI & Automation",
    headline: "Autonomous AI Agents & Custom Business ERP",
    stack: ["BhaiAI Agents", "RAG Knowledge", "Workflow APIs"],
    metrics: [
      { label: "AVAILABILITY", value: "24 / 7" },
      { label: "ARCHITECTURE", value: "Tailored" },
    ],
    activity: [
      { status: "ONLINE", text: "AI assistant resolving customer queries" },
      { status: "SYNC", text: "Billing, inventory & reports updated automatically" },
    ],
  },
];

function HeroVisual() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ARCHITECTURE_LAYERS.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = ARCHITECTURE_LAYERS[activeIndex];

  return (
    <div
      className="hero-visual-stage"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="hv-ambient-glow" aria-hidden="true" />

      <div className="hv-floating-badge top-right" aria-hidden="true">
        <span className="hv-pulse-dot" />
        <div>
          <small>DELIVERY SPEED</small>
          <strong>Agile Weekly Sprints</strong>
        </div>
      </div>

      <div className="hv-main-card">
        <div
          className="hv-tabs-row"
          role="tablist"
          aria-label="Preview Inalgo digital layers"
        >
          {ARCHITECTURE_LAYERS.map((layer, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`hv-tab-btn ${isSelected ? "is-active" : ""}`}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="hv-tab-num">{layer.step}</span>
                <span>{layer.tab}</span>
              </button>
            );
          })}
        </div>

        <div className="hv-content-body" role="tabpanel">
          <div className="hv-headline-block">
            <span className="hv-eyebrow">
              LAYER {current.step} · INALGO ARCHITECTURE
            </span>
            <h3>{current.headline}</h3>
          </div>

          <div className="hv-stack-chips">
            {current.stack.map((tech) => (
              <span key={tech} className="hv-chip">
                {tech}
              </span>
            ))}
          </div>

          <div className="hv-metrics-row">
            {current.metrics.map((m) => (
              <div key={m.label} className="hv-metric-box">
                <span>{m.label}</span>
                <strong>{m.value}</strong>
              </div>
            ))}

            <div className="hv-sparkline-box" aria-hidden="true">
              <span>GROWTH TRAJECTORY</span>
              <svg viewBox="0 0 120 34" fill="none">
                <defs>
                  <linearGradient id="hvLineGrad" x1="0" y1="0" x2="120" y2="0">
                    <stop offset="0%" stopColor="#A88BEF" />
                    <stop offset="100%" stopColor="#FF7829" />
                  </linearGradient>
                </defs>
                <path
                  d="M4 28 C 28 26, 42 18, 62 19 C 82 20, 96 8, 116 4"
                  stroke="url(#hvLineGrad)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <circle cx="116" cy="4" r="3.5" fill="#FF7829" />
              </svg>
            </div>
          </div>

          <div className="hv-feed-box">
            {current.activity.map((item) => (
              <div key={item.text} className="hv-feed-row">
                <span className="hv-status-tag">{item.status}</span>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hv-floating-badge bottom-left" aria-hidden="true">
        <span className="hv-check-icon">✓</span>
        <div>
          <small>OWNERSHIP &amp; SCALE</small>
          <strong>Tailored to Your Business</strong>
        </div>
      </div>
    </div>
  );
}

export default HeroVisual;