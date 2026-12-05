import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./Home.css";
import SEO from "../components/SEO";

// Existing Inalgo components
import CTASection from "../components/CTASection";
import FAQ from "../components/FAQ";
import Portfolio from "../components/Portfolio";
import MarqueeTestimonials from "../components/MarqueeTestimonials";
import LogoMarquee from "../components/LogoMarquee";

// Structured section data
import {
  NAV_SECTIONS,
  TRUST_STATS,
  ABOUT_PILLARS,
  CORE_SERVICES,
  CUSTOM_SOLUTIONS_FEATURES,
  INDUSTRY_SOLUTIONS,
  PRODUCTS_TOOLS,
  WHY_CHOOSE_US,
  WORKING_PROCESS,
  PRICING_PLANS,
} from "./homeData";

// Assets
import heroImage from "../images/ageni.jpg";

const ARCHITECTURE_LAYERS = [
  {
    id: "web",
    step: "01",
    tab: "Web & Apps",
    headline: "Conversion-Engineered Storefronts & Mobile Apps",
    stack: ["React / Next.js", "React Native", "Technical SEO"],
    metrics: [
      { label: "PERFORMANCE", value: "Fast UX" },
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
      { label: "FOLLOW-UP", value: "Automated" },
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

// AEO & GEO Knowledge Graph / Structured Data
const INALGO_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://inalgotechnologies.vercel.app//#organization",
      name: "Inalgo Technologies Private Limited",
      alternateName: ["Inalgo Technologies", "Inalgo"],
      url: "https://inalgotechnologies.vercel.app//",
      telephone: "+91-8787222966",
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      sameAs: [
        "https://www.instagram.com/inaialgo/",
        "https://anmolmishra09-bhaiinalgoai.vercel.app/",
      ],
      knowsAbout: [
        "Custom Website Development",
        "Custom Business Software & ERP",
        "Sales CRM Systems",
        "Mobile App Development",
        "AI Agents & RAG Automation",
        "WhatsApp Cloud API Integration",
        "Technical SEO, AEO & GEO Optimization",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://inalgotechnologies.vercel.app//#website",
      url: "https://inalgotechnologies.vercel.app//",
      name: "Inalgo Technologies",
      publisher: {
        "@id": "https://inalgotechnologies.vercel.app//#organization",
      },
    },
    {
      "@type": "Service",
      "@id": "https://inalgotechnologies.vercel.app//#services",
      serviceType: "Custom Software, Website, CRM, Mobile App & AI Agent Development",
      provider: {
        "@id": "https://inalgotechnologies.vercel.app//#organization",
      },
      areaServed: "India",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Inalgo Digital & Software Packages",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Starter Business Website Package",
            priceCurrency: "INR",
            price: "8000",
          },
          {
            "@type": "Offer",
            name: "Growth Website & Lead Capture Package",
            priceCurrency: "INR",
            price: "12000",
          },
          {
            "@type": "Offer",
            name: "Enterprise Custom Web, CRM & Automation Package",
            priceCurrency: "INR",
            price: "20000",
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://inalgotechnologies.vercel.app//#faq-schema",
      mainEntity: [
        {
          "@type": "Question",
          name: "What services does Inalgo Technologies provide?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Inalgo Technologies builds custom websites, business ERP software, sales CRM systems, iOS/Android mobile apps, WhatsApp Cloud API automation, and BhaiAI autonomous agents with affordable pricing and 2–4 week delivery sprints.",
          },
        },
        {
          "@type": "Question",
          name: "How much does website development cost at Inalgo Technologies?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Inalgo Technologies offers transparent website and digital packages starting at ₹8,000, ₹12,000, and ₹20,000 with preview approval prior to payment and post-launch technical support.",
          },
        },
        {
          "@type": "Question",
          name: "How fast can Inalgo deliver a custom website or software MVP?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most conversion-engineered websites and business MVPs are delivered within 2 to 4 weeks using agile weekly sprints.",
          },
        },
      ],
    },
  ],
};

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

function Home() {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const assistantButtonRef = useRef(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  const structuredDataJson = useMemo(
    () => JSON.stringify(INALGO_STRUCTURED_DATA),
    []
  );

  /* ==========================================================================
     60FPS SCROLL PROGRESS
     ========================================================================== */
  useEffect(() => {
    let ticking = false;

    const updateScrollProgress = () => {
      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (documentHeight <= 0) {
        setScrollProgress(0);
        ticking = false;
        return;
      }

      const progress = (window.scrollY / documentHeight) * 100;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollProgress);
        ticking = true;
      }
    };

    updateScrollProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* ==========================================================================
     ACTIVE SECTION TRACKING
     ========================================================================== */
  useEffect(() => {
    const sections = NAV_SECTIONS.map(({ id }) =>
      document.getElementById(id)
    ).filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        threshold: [0.15, 0.35, 0.6],
        rootMargin: "-15% 0px -50% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* ==========================================================================
     SCROLL REVEAL ANIMATION
     ========================================================================== */
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    if (!revealElements.length) return undefined;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      revealElements.forEach((el) => el.classList.add("revealed"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* ==========================================================================
     HERO AMBIENT MOUSE GLOW
     ========================================================================== */
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(hover: none)").matches
    ) {
      return undefined;
    }

    let frameId = null;

    const handleMouseMove = (event) => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        if (rect.width && rect.height) {
          const x = ((event.clientX - rect.left) / rect.width) * 100;
          const y = ((event.clientY - rect.top) / rect.height) * 100;
          hero.style.setProperty("--mouse-x", `${x.toFixed(2)}%`);
          hero.style.setProperty("--mouse-y", `${y.toFixed(2)}%`);
        }
        frameId = null;
      });
    };

    hero.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      hero.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  /* ==========================================================================
     OPEN AI ASSISTANT PAGE (/agent)
     ========================================================================== */
  const handleAssistantOpen = useCallback(() => {
    navigate("/agent");
    window.dispatchEvent(new CustomEvent("inalgo:open-assistant"));
  }, [navigate]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.altKey && event.key.toLowerCase() === "a") {
        event.preventDefault();
        handleAssistantOpen();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleAssistantOpen]);

  return (
    <>
      <SEO
        title="Inalgo Technologies | Custom Websites, Software, CRM, Apps & AI Agents"
        description="Inalgo Technologies builds custom websites, business ERP software, sales CRM systems, mobile apps, WhatsApp automation, and BhaiAI agents in 2–4 week sprints."
        canonicalUrl="https://inalgotechnologies.vercel.app//"
        keywords="Inalgo Technologies, custom website development India, custom CRM software, mobile app development, AI agents, BhaiAI, WhatsApp Cloud API automation"
        structuredData={INALGO_STRUCTURED_DATA}
      />

      {/* Fallback JSON-LD script for crawlers & AI answer engines (SEO / AEO / GEO) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredDataJson }}
      />

      <main className="home-page">
        {/* SCROLL PROGRESS */}
        <div className="page-scroll-progress" aria-hidden="true">
          <span style={{ width: `${scrollProgress}%` }} />
        </div>

        {/* DESKTOP QUICK-JUMP SECTION RAIL */}
        <nav className="section-rail" aria-label="Page sections">
          {NAV_SECTIONS.map(({ id, label }) => {
            const isActive = activeSection === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                className={`section-rail-dot ${isActive ? "is-active" : ""}`}
                aria-label={`Jump to ${label}`}
                aria-current={isActive ? "true" : undefined}
                title={label}
              >
                <span className="section-rail-label">{label}</span>
              </a>
            );
          })}
        </nav>

        {/* =====================================================================
            SECTION 2: HERO SECTION
            ====================================================================== */}
        <section
          ref={heroRef}
          className="hero-section"
          id="home"
          aria-labelledby="hero-heading"
        >
          <div className="hero-mouse-glow" aria-hidden="true" />
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-watermark" aria-hidden="true">
            INALGO
          </div>

          <div className="container hero-container">
            <div className="hero-grid-layout">
              {/* Left Copy */}
              <div className="hero-content">
                <div className="hero-pill-badge">
                  <span className="live-dot" aria-hidden="true" />
                  <span>DIGITAL TRANSFORMATION &amp; SOFTWARE PARTNER</span>
                </div>

                <h1 id="hero-heading" className="hero-title">
                  Your Business Idea.{" "}
                  <span className="text-orange">Our Digital Expertise.</span>{" "}
                  <span className="text-purple-gradient">Unlimited Growth.</span>
                </h1>

                <p className="hero-subtitle">
                  We build custom websites, software, CRM systems, mobile
                  applications and digital marketing solutions designed around
                  your business needs — with quality, affordable pricing and
                  faster delivery.
                </p>

                <div className="hero-buttons">
                  <Link to="/get-a-quote" className="btn-orange-primary">
                    <span>Get a Free Consultation</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </Link>

                  <a href="#services" className="btn-glass-secondary">
                    <span>Explore Our Services</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>

              {/* Right Interactive 3D Layered Architecture Console */}
              <div className="hero-visual">
                <HeroVisual />
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 3: TRUST SECTION
            ====================================================================== */}
        <section
          id="trust"
          className="trust-section reveal"
          aria-label="Key metrics and client trust"
        >
          <div className="container">
            <div className="trust-stats-grid">
              {TRUST_STATS.map((stat) => (
                <div key={stat.label} className="trust-stat-card">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="trust-marquee-wrap">
              <p className="trust-caption">
                POWERING MODERN BUSINESSES ACROSS INDUSTRIES WITH PROVEN TECH
              </p>
              <LogoMarquee />
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 4: ABOUT INTRODUCTION (WITH AEO/GEO ENTITY SUMMARY)
            ====================================================================== */}
        <section
          id="about"
          className="about-section reveal"
          aria-labelledby="about-heading"
        >
          <div className="section-watermark" aria-hidden="true">
            ABOUT
          </div>
          <div className="container">
            <div className="about-grid">
              <div className="about-lead">
                <div className="section-tag">
                  <span className="live-dot" aria-hidden="true" />
                  <span>WHO WE ARE</span>
                </div>
                <h2 id="about-heading" className="section-title">
                  We turn ambitious ideas into{" "}
                  <span className="text-orange">high-performing</span> digital
                  products.
                </h2>
                <p className="section-subtitle-left">
                  At <strong>Inalgo Technologies</strong>, we don’t just write
                  code—we solve operational bottlenecks and build growth engines.
                  Unlike traditional agencies that deliver rigid templates, we
                  engineer custom websites, software, CRM systems, and marketing
                  ecosystems tailored specifically to how your business operates.
                </p>

                {/* AEO & GEO Direct Entity Definition Card */}
                <aside
                  className="aeo-entity-summary"
                  aria-label="Inalgo Technologies quick overview"
                >
                  <strong>Inalgo Technologies at a Glance:</strong> Full-stack
                  software &amp; AI development partner specializing in React/Next.js
                  websites, custom ERP/CRM platforms, React Native apps, and
                  BhaiAI automation—delivered in 2–4 week sprints with preview
                  approval before payment.
                </aside>

                <Link to="/about" className="inline-accent-link">
                  Learn more about our story &amp; vision →
                </Link>
              </div>

              <div className="about-pillars">
                {ABOUT_PILLARS.map((pillar) => (
                  <div key={pillar.code} className="glass-card pillar-card">
                    <span className="card-index">{pillar.code}</span>
                    <div>
                      <h3>{pillar.title}</h3>
                      <p>{pillar.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 5: OUR SERVICES
            ====================================================================== */}
        <section
          id="services"
          className="services-section reveal"
          aria-labelledby="services-heading"
        >
          <div className="section-watermark" aria-hidden="true">
            SERVICES
          </div>
          <div className="container">
            <div className="section-header text-center">
              <div className="section-tag">
                <span className="live-dot" aria-hidden="true" />
                <span>OUR SERVICES</span>
              </div>
              <h2 id="services-heading" className="section-title">
                Complete digital solutions{" "}
                <span className="text-purple-gradient">under one roof.</span>
              </h2>
              <p className="section-subtitle">
                From initial design and full-stack development to search engine
                dominance and digital marketing.
              </p>
            </div>

            <div className="cards-grid-3">
              {CORE_SERVICES.map((service) => (
                <article
                  key={service.number}
                  className="glass-card service-card"
                  itemScope
                  itemType="https://schema.org/Service"
                >
                  <div className="card-top-row">
                    <span className="pill-tag" itemProp="category">
                      {service.tag}
                    </span>
                    <span className="card-num">{service.number}</span>
                  </div>
                  <h3 itemProp="name">{service.title}</h3>
                  <p itemProp="description">{service.description}</p>
                  <Link to={service.route} className="card-cta-link">
                    <span>Explore Service</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 6: CUSTOM SOLUTIONS
            ====================================================================== */}
        <section
          id="custom-solutions"
          className="custom-section reveal"
          aria-labelledby="custom-heading"
        >
          <div className="container">
            <div className="custom-banner-box">
              <div className="custom-banner-content">
                <div className="section-tag">
                  <span>CUSTOM SOLUTIONS</span>
                </div>
                <h2 id="custom-heading" className="section-title">
                  Software engineered around{" "}
                  <span className="text-orange">your exact workflow.</span>
                </h2>
                <p className="section-subtitle-left">
                  Every business has unique operations. When off-the-shelf tools
                  slow you down, we architect custom web platforms, internal
                  dashboards, and automated pipelines built specifically for
                  your team.
                </p>
                <div className="custom-actions">
                  <Link to="/get-a-quote" className="btn-orange-primary">
                    <span>Discuss Your Custom Project</span>
                  </Link>
                  <Link to="/solutions" className="btn-glass-secondary">
                    <span>View Solutions</span>
                  </Link>
                </div>
              </div>

              <div className="custom-features-list">
                {CUSTOM_SOLUTIONS_FEATURES.map((feat) => (
                  <div key={feat.step} className="custom-feature-item">
                    <span className="feature-badge">{feat.step}</span>
                    <div>
                      <h4>{feat.title}</h4>
                      <p>{feat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 7: INDUSTRY SOLUTIONS
            ====================================================================== */}
        <section
          id="industries"
          className="industries-section reveal"
          aria-labelledby="industries-heading"
        >
          <div className="container">
            <div className="section-header text-center">
              <div className="section-tag">
                <span>INDUSTRY SOLUTIONS</span>
              </div>
              <h2 id="industries-heading" className="section-title">
                Tailored digital systems for{" "}
                <span className="text-purple-gradient">every sector.</span>
              </h2>
              <p className="section-subtitle">
                Domain-specific platforms designed to streamline operations and
                maximize revenue across diverse business categories.
              </p>
            </div>

            <div className="cards-grid-3">
              {INDUSTRY_SOLUTIONS.map((ind) => (
                <div key={ind.name} className="glass-card industry-card">
                  <div className="industry-dot" aria-hidden="true" />
                  <h3>{ind.name}</h3>
                  <p>{ind.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 8: PRODUCTS & TOOLS
            ====================================================================== */}
        <section
          id="products"
          className="products-section reveal"
          aria-labelledby="products-heading"
        >
          <div className="section-watermark" aria-hidden="true">
            PRODUCTS
          </div>
          <div className="container">
            <div className="section-header text-center">
              <div className="section-tag">
                <span className="live-dot" aria-hidden="true" />
                <span>PRODUCTS &amp; TOOLS</span>
              </div>
              <h2 id="products-heading" className="section-title">
                Ready-to-deploy business{" "}
                <span className="text-orange">platforms &amp; tools.</span>
              </h2>
              <p className="section-subtitle">
                Accelerate your operations immediately with our pre-built,
                customizable CRM, ERP, and automation suites.
              </p>
            </div>

            <div className="cards-grid-3">
              {PRODUCTS_TOOLS.map((prod) => (
                <article
                  key={prod.name}
                  className="glass-card product-card"
                  itemScope
                  itemType="https://schema.org/SoftwareApplication"
                >
                  <span className="product-badge">{prod.badge}</span>
                  <h3 itemProp="name">{prod.name}</h3>
                  <p itemProp="description">{prod.summary}</p>
                  <ul className="product-feature-list">
                    {prod.highlights.map((item) => (
                      <li key={item}>✓ {item}</li>
                    ))}
                  </ul>
                  <Link to="/products" className="card-cta-link">
                    <span>Explore Product</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 9: WHY CHOOSE US
            ====================================================================== */}
        <section
          id="why-us"
          className="why-section reveal"
          aria-labelledby="why-heading"
        >
          <div className="container">
            <div className="section-header text-center">
              <div className="section-tag">
                <span>WHY CHOOSE INALGO</span>
              </div>
              <h2 id="why-heading" className="section-title">
                Built for speed, quality &amp;{" "}
                <span className="text-orange">long-term value.</span>
              </h2>
            </div>

            <div className="cards-grid-4">
              {WHY_CHOOSE_US.map((item) => (
                <div key={item.number} className="glass-card why-card">
                  <span className="why-number">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 10: OUR WORKING PROCESS
            ====================================================================== */}
        <section
          id="process"
          className="process-section reveal"
          aria-labelledby="process-heading"
        >
          <div className="section-watermark" aria-hidden="true">
            PROCESS
          </div>
          <div className="container">
            <div className="section-header text-center">
              <div className="section-tag">
                <span>OUR WORKING PROCESS</span>
              </div>
              <h2 id="process-heading" className="section-title">
                From idea to launch in{" "}
                <span className="text-purple-gradient">6 structured steps.</span>
              </h2>
              <p className="section-subtitle">
                Discussion → Planning → Design → Development → Testing →
                Delivery
              </p>
            </div>

            <div className="process-grid">
              {WORKING_PROCESS.map((step) => (
                <article key={step.number} className="glass-card process-card">
                  <div className="process-step-header">
                    <span className="step-pill">STEP {step.number}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 11: PORTFOLIO
            ====================================================================== */}
        <section
          id="portfolio"
          className="portfolio-wrapper reveal"
          aria-label="Portfolio showcase"
        >
          <Portfolio />
        </section>

        {/* =====================================================================
            SECTION 12: PRICING OVERVIEW
            ====================================================================== */}
        <section
          id="pricing"
          className="pricing-section reveal"
          aria-labelledby="pricing-heading"
        >
          <div className="section-watermark" aria-hidden="true">
            PRICING
          </div>
          <div className="container">
            <div className="section-header text-center">
              <div className="section-tag">
                <span>PRICING OVERVIEW</span>
              </div>
              <h2 id="pricing-heading" className="section-title">
                Transparent packages &amp;{" "}
                <span className="text-orange">custom estimates.</span>
              </h2>
              <p className="section-subtitle">
                Flexible pricing designed to fit early-stage startups as well as
                growing enterprises.
              </p>
            </div>

            <div className="cards-grid-3">
              {PRICING_PLANS.map((plan) => (
                <article
                  key={plan.tier}
                  className={`glass-card pricing-card ${
                    plan.featured ? "is-featured" : ""
                  }`}
                  itemScope
                  itemType="https://schema.org/Offer"
                >
                  {plan.featured && (
                    <span className="popular-ribbon">MOST POPULAR</span>
                  )}
                  <h3 itemProp="name">{plan.tier}</h3>
                  <p className="pricing-sub" itemProp="description">
                    {plan.subtitle}
                  </p>
                  <div className="pricing-amount">
                    <strong itemProp="price">{plan.price}</strong>
                    <span>/ {plan.period}</span>
                  </div>
                  <ul className="pricing-features">
                    {plan.features.map((feat) => (
                      <li key={feat}>✓ {feat}</li>
                    ))}
                  </ul>
                  <Link
                    to="/get-a-quote"
                    className={
                      plan.featured
                        ? "btn-orange-primary full-width"
                        : "btn-glass-secondary full-width"
                    }
                  >
                    <span>{plan.ctaLabel}</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 13: TESTIMONIALS
            ====================================================================== */}
        <section
          id="testimonials"
          className="testimonials-section reveal"
          aria-labelledby="testimonials-heading"
        >
          <div className="container">
            <div className="section-header text-center">
              <div className="section-tag">
                <span>CLIENT REVIEWS</span>
              </div>
              <h2 id="testimonials-heading" className="section-title">
                Trusted by founders &amp;{" "}
                <span className="text-purple-gradient">business leaders.</span>
              </h2>
            </div>
            <MarqueeTestimonials />
          </div>
        </section>

        {/* =====================================================================
            SECTION 14: FAQ
            ====================================================================== */}
        <section
          id="faq"
          className="faq-wrapper reveal"
          aria-label="Frequently asked questions"
        >
          <FAQ />
        </section>

        {/* =====================================================================
            SECTION 15: FINAL CTA (Free Consultation / Get a Quote)
            ====================================================================== */}
        <section
          id="contact"
          className="final-cta-section reveal"
          aria-labelledby="final-cta-heading"
        >
          <div className="container">
            <div className="final-cta-card">
              <div className="final-cta-glow" aria-hidden="true" />
              <span className="section-tag">READY TO START?</span>
              <h2 id="final-cta-heading">
                Let’s build your next{" "}
                <span className="text-orange">digital breakthrough.</span>
              </h2>
              <p>
                Book a free 1-on-1 consultation with our technical team or
                request a detailed quote for your website, app, CRM, or
                marketing project.
              </p>
              <div className="final-cta-buttons">
                <Link to="/get-a-quote" className="btn-orange-primary">
                  <span>Get a Free Consultation</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </Link>
                <Link to="/contact" className="btn-glass-secondary">
                  <span>Request a Quote</span>
                </Link>
              </div>
            </div>
          </div>
          <CTASection />
        </section>

        {/* =====================================================================
            FLOATING QUICK ACTIONS (WHATSAPP + AI AGENT)
            ====================================================================== */}
        <div className="floating-widgets" aria-label="Quick actions">
          <a
            href="https://wa.me/918787222966?text=Hi%20Inalgo%20Technologies%2C%20I%27d%20like%20to%20get%20a%20free%20consultation."
            className="floating-btn whatsapp-btn"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.52 3.48A11.77 11.77 0 0012.1 0C5.6.0.31 5.29.31 11.8c0 2.08.54 4.11 1.57 5.9L.21 24l6.45-1.64a11.78 11.78 0 005.43 1.31h.01c6.5 0 11.8-5.29 11.8-11.8 0-3.15-1.23-6.11-3.38-8.39zM12.1 21.66h-.01a9.84 9.84 0 01-5.01-1.37l-.36-.21-3.83.98 1.02-3.74-.23-.38a9.82 9.82 0 01-1.5-5.14C2.18 6.37 6.62 1.93 12.1 1.93c2.66 0 5.16 1.04 7.04 2.93a9.89 9.89 0 012.92 7.05c0 5.48-4.45 9.75-9.96 9.75zm5.41-7.34c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.21 5.09 4.5.71.31 1.26.49 1.69.63.71.23 1.35.2 1.86.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
            </svg>
          </a>

          <button
            ref={assistantButtonRef}
            type="button"
            className="floating-btn agent-btn"
            aria-label="Open Inalgo AI assistant (Alt + A)"
            title="Open AI assistant (Alt + A)"
            onClick={handleAssistantOpen}
          >
            <img
              src={heroImage}
              alt="Inalgo AI Assistant"
              width="52"
              height="52"
              loading="lazy"
              className="agent-img"
            />
            <span className="agent-indicator" aria-hidden="true" />
          </button>
        </div>
      </main>
    </>
  );
}

export default Home;