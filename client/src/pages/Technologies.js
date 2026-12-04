import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import CTASection from "../components/CTASection";
import "./Technologies.css";

const TECH_STACK_SECTIONS = [
  {
    id: "frontend",
    code: "01",
    title: "Frontend Technologies",
    subtitle:
      "Fast, responsive, SEO-friendly interfaces crafted with modern component architectures and clean styling.",
    items: [
      {
        name: "React.js",
        role: "SPA & Component UI",
        usage: "Interactive web applications, dashboards, and modular design systems.",
      },
      {
        name: "Next.js",
        role: "SSR & Full-Stack Web",
        usage: "High-speed SEO-ready websites, landing pages, and SaaS frontends.",
      },
      {
        name: "TypeScript & JavaScript (ES6+)",
        role: "Core Web Languages",
        usage: "Type-safe frontend logic, real-time state management, and browser utilities.",
      },
      {
        name: "HTML5 & CSS3",
        role: "Zero-Dependency Web",
        usage: "Lightweight, ultra-fast storefronts and custom glassmorphism UIs.",
      },
      {
        name: "Tailwind CSS",
        role: "Utility-First Styling",
        usage: "Rapid responsive layouts, dark-mode themes, and consistent design tokens.",
      },
      {
        name: "Vite",
        role: "Frontend Build Tooling",
        usage: "Instant hot-reload development and optimized production asset bundling.",
      },
    ],
  },
  {
    id: "backend",
    code: "02",
    title: "Backend Technologies",
    subtitle:
      "Reliable, scalable server architectures, REST APIs, background queues, and AI orchestration services.",
    items: [
      {
        name: "Node.js",
        role: "Runtime Environment",
        usage: "Event-driven APIs, real-time WebSocket servers, and scalable backends.",
      },
      {
        name: "Express.js",
        role: "REST API Framework",
        usage: "Custom CRM backends, authentication gateways, and webhook processors.",
      },
      {
        name: "Python",
        role: "AI, Automation & Data",
        usage: "AI agent pipelines, data analytics, background workers, and scripting.",
      },
      {
        name: "FastAPI",
        role: "High-Speed Python APIs",
        usage: "Low-latency AI inference endpoints, RAG services, and microservices.",
      },
      {
        name: "LangChain & LangGraph",
        role: "AI Agent Orchestration",
        usage: "Multi-step reasoning agents, knowledge retrieval, and workflow automation.",
      },
      {
        name: "BullMQ & Celery",
        role: "Background Job Queues",
        usage: "Scheduled WhatsApp campaigns, bulk notifications, and async task processing.",
      },
    ],
  },
  {
    id: "mobile",
    code: "03",
    title: "Mobile Development",
    subtitle:
      "Cross-platform Android and iOS applications delivering smooth native performance from a unified codebase.",
    items: [
      {
        name: "React Native",
        role: "Android & iOS Apps",
        usage: "Customer apps, delivery tracking apps, and mobile business portals.",
      },
      {
        name: "Expo & Expo Router",
        role: "Mobile App Framework",
        usage: "File-based mobile navigation, OTA updates, push notifications, and fast builds.",
      },
      {
        name: "Firebase Mobile SDK",
        role: "Push & Real-Time Sync",
        usage: "Cloud messaging alerts, mobile auth, and real-time order status updates.",
      },
      {
        name: "Play Store & App Store Deployment",
        role: "Release & Signing",
        usage: "End-to-end app packaging, store listing compliance, and production rollouts.",
      },
    ],
  },
  {
    id: "database",
    code: "04",
    title: "Database Technologies",
    subtitle:
      "Structured relational databases, high-speed caching layers, and vector stores for AI knowledge search.",
    items: [
      {
        name: "PostgreSQL",
        role: "Primary Relational DB",
        usage: "ACID-compliant storage for CRM, ERP, billing, and multi-tenant SaaS data.",
      },
      {
        name: "MongoDB",
        role: "Document Database",
        usage: "Flexible schemas for content platforms, social feeds, and dynamic catalogs.",
      },
      {
        name: "MySQL",
        role: "Structured SQL Storage",
        usage: "Business management portals, WordPress backends, and reporting systems.",
      },
      {
        name: "Redis",
        role: "In-Memory Cache & Queues",
        usage: "Sub-millisecond API caching, session management, and rate limiting.",
      },
      {
        name: "pgvector & Qdrant",
        role: "Vector Databases for AI",
        usage: "Semantic search and enterprise knowledge base retrieval for AI agents.",
      },
    ],
  },
  {
    id: "cloud",
    code: "05",
    title: "Cloud & Hosting",
    subtitle:
      "Production cloud infrastructure, containerized deployments, and global edge hosting for high uptime.",
    items: [
      {
        name: "Vercel",
        role: "Global Edge Hosting",
        usage: "Instant CI/CD deployments and CDN caching for React and Next.js platforms.",
      },
      {
        name: "AWS (EC2, S3, RDS)",
        role: "Cloud Infrastructure",
        usage: "Scalable compute instances, secure object media storage, and managed databases.",
      },
      {
        name: "Google Cloud Platform (GCP)",
        role: "Cloud & AI Services",
        usage: "Cloud run services, OAuth credentials, Maps APIs, and AI integrations.",
      },
      {
        name: "Docker",
        role: "Containerization",
        usage: "Consistent, reproducible server environments across development and production.",
      },
      {
        name: "Git & GitHub Actions",
        role: "Version Control & CI/CD",
        usage: "Automated build checks, branch workflows, and zero-downtime releases.",
      },
    ],
  },
  {
    id: "uiux",
    code: "06",
    title: "UI/UX Tools",
    subtitle:
      "Collaborative wireframing, interactive prototyping, brand identity design, and visual asset creation.",
    items: [
      {
        name: "Figma",
        role: "UI/UX & Prototyping",
        usage: "Interactive wireframes, responsive web/app mockups, and reusable design systems.",
      },
      {
        name: "Vector Logo & Brand Systems",
        role: "Visual Identity",
        usage: "Custom SVG logos, typography hierarchies, and cohesive brand color palettes.",
      },
      {
        name: "Social & Promotional Design Tools",
        role: "Marketing Creatives",
        usage: "High-converting social media posters, ad creatives, and product banners.",
      },
    ],
  },
  {
    id: "seo-marketing",
    code: "07",
    title: "SEO & Marketing Tools",
    subtitle:
      "Search engine visibility, analytics tracking, structured schema data, and paid lead-generation tools.",
    items: [
      {
        name: "Google Search Console",
        role: "Search Indexing & Health",
        usage: "Sitemap submission, keyword ranking tracking, and Core Web Vitals monitoring.",
      },
      {
        name: "Google Analytics 4 (GA4)",
        role: "Traffic & Funnel Analytics",
        usage: "User behavior insights, conversion goal tracking, and campaign attribution.",
      },
      {
        name: "JSON-LD Schema & Technical SEO",
        role: "Rich Search Snippets",
        usage: "Structured Organization, Service, Product, and FAQ markup for Google ranking.",
      },
      {
        name: "Google Ads & Meta Ads Manager",
        role: "Paid Lead Acquisition",
        usage: "Targeted search and social ad campaigns routed directly into client CRMs.",
      },
    ],
  },
  {
    id: "apis",
    code: "08",
    title: "APIs & Integrations",
    subtitle:
      "Seamless third-party connections automating customer messaging, payments, maps, and business workflows.",
    items: [
      {
        name: "Meta WhatsApp Cloud API",
        role: "Automated Messaging",
        usage: "Instant lead alerts, order confirmations, bulk campaigns, and chatbot replies.",
      },
      {
        name: "Razorpay & Stripe",
        role: "Payment Gateways",
        usage: "UPI, cards, netbanking, recurring SaaS subscriptions, and webhook verification.",
      },
      {
        name: "Gemini & OpenAI APIs",
        role: "Generative AI Models",
        usage: "Intelligent chat assistants, content summarization, and workflow automation.",
      },
      {
        name: "Google OAuth & Maps APIs",
        role: "Auth & Location Services",
        usage: "1-click Google sign-in, address autocomplete, and delivery route tracking.",
      },
      {
        name: "Custom REST APIs & Webhooks",
        role: "System Synchronization",
        usage: "Connecting websites, mobile apps, CRMs, and accounting/ERP tools in real time.",
      },
    ],
  },
  {
    id: "security",
    code: "09",
    title: "Security & Testing",
    subtitle:
      "End-to-end API verification, secure authentication, encrypted transport, and multi-device quality assurance.",
    items: [
      {
        name: "JWT & OAuth 2.0",
        role: "Authentication & RBAC",
        usage: "Token-based session security, OTP verification, and role-based access controls.",
      },
      {
        name: "HTTPS / SSL & Input Sanitization",
        role: "Data & API Protection",
        usage: "Encrypted transport, SQL injection prevention, CORS policies, and rate limiting.",
      },
      {
        name: "Postman",
        role: "API Testing & Validation",
        usage: "Automated endpoint collections, payload verification, and webhook debugging.",
      },
      {
        name: "Lighthouse & Cross-Device QA",
        role: "Performance & UI Testing",
        usage: "Speed audits, accessibility checks, and responsive testing across mobile & desktop.",
      },
    ],
  },
];

function Technologies() {
  const [selectedSection, setSelectedSection] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const totalTechCount = useMemo(
    () =>
      TECH_STACK_SECTIONS.reduce(
        (count, section) => count + section.items.length,
        0
      ),
    []
  );

  const filteredSections = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return TECH_STACK_SECTIONS.filter(
      (sec) => selectedSection === "ALL" || sec.id === selectedSection
    )
      .map((sec) => {
        if (!query) return sec;

        const matchesSecTitle =
          sec.title.toLowerCase().includes(query) ||
          sec.subtitle.toLowerCase().includes(query);

        const matchingItems = matchesSecTitle
          ? sec.items
          : sec.items.filter((item) =>
              [item.name, item.role, item.usage]
                .join(" ")
                .toLowerCase()
                .includes(query)
            );

        return {
          ...sec,
          items: matchingItems,
        };
      })
      .filter((sec) => sec.items.length > 0);
  }, [selectedSection, searchQuery]);

  return (
    <>
      <SEO
        title="Technologies & Engineering Stack | Inalgo Technologies"
        description="Explore the production technologies Inalgo Technologies uses to build websites, custom software, CRM platforms, mobile apps, and AI systems—React, Next.js, Node.js, Python, PostgreSQL, AWS, WhatsApp API & more."
        canonicalUrl="https://inalgotech.vercel.app/technologies"
        openGraph={{
          url: "https://inalgotech.vercel.app/technologies",
          title: "Technologies & Engineering Stack | Inalgo Technologies",
          description:
            "Our battle-tested stack across Frontend, Backend, Mobile, Databases, Cloud, UI/UX, SEO, APIs, and Security.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <main className="technologies-page">
        {/* ====================================================================
            HERO SECTION
            ==================================================================== */}
        <section className="tech-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="tech-watermark" aria-hidden="true">
            TECH STACK
          </div>

          <div className="container tech-hero-content">
            <span className="tech-pill">
              <span className="tech-dot" aria-hidden="true" />
              <span>9 CORE DOMAINS · {totalTechCount}+ PRODUCTION TECHNOLOGIES</span>
            </span>

            <h1>
              Modern Engineering Stack{" "}
              <span className="text-orange">Built for Speed &amp; Scale.</span>
            </h1>

            <p className="tech-lead">
              We choose proven, maintainable technologies that our team works
              with every single day—ensuring fast delivery, high security, and
              smooth long-term scalability for your business.
            </p>

            {/* Search Input */}
            <div className="tech-search-wrap">
              <input
                type="search"
                placeholder="Search technologies (e.g., React, Python, PostgreSQL, WhatsApp API, Razorpay...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search technologies"
              />
            </div>

            {/* Domain Filter Pills */}
            <div
              className="tech-tabs"
              role="tablist"
              aria-label="Technology domains"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedSection === "ALL"}
                className={`tech-tab ${selectedSection === "ALL" ? "active" : ""}`}
                onClick={() => setSelectedSection("ALL")}
              >
                All Domains ({TECH_STACK_SECTIONS.length})
              </button>

              {TECH_STACK_SECTIONS.map((sec) => {
                const isActive = selectedSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`tech-tab ${isActive ? "active" : ""}`}
                    onClick={() => setSelectedSection(sec.id)}
                  >
                    {sec.title.replace(" Technologies", "").replace(" Tools", "")}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ====================================================================
            9 TECHNOLOGY STACK SECTIONS
            ==================================================================== */}
        <section className="tech-directory-section">
          <div className="container">
            {filteredSections.length > 0 ? (
              <div className="tech-sections-stack">
                {filteredSections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="tech-domain-block"
                    aria-labelledby={`tech-heading-${section.id}`}
                  >
                    <div className="tech-domain-header">
                      <span className="domain-code">
                        DOMAIN {section.code}
                      </span>
                      <h2 id={`tech-heading-${section.id}`}>{section.title}</h2>
                      <p>{section.subtitle}</p>
                    </div>

                    <div className="tech-cards-grid">
                      {section.items.map((tech) => (
                        <article key={tech.name} className="tech-spec-card">
                          <div className="tech-spec-top">
                            <h3>{tech.name}</h3>
                            <span className="tech-role-badge">{tech.role}</span>
                          </div>
                          <p>{tech.usage}</p>
                        </article>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <div className="tech-empty">
                <h3>No matching technologies found</h3>
                <p>Try searching for another framework, database, or tool.</p>
                <button
                  type="button"
                  className="btn-orange-primary"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedSection("ALL");
                  }}
                >
                  Show Full Tech Stack
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ====================================================================
            ARCHITECTURE CONSULTATION CTA
            ==================================================================== */}
        <CTASection
          badge="ARCHITECTURE & CONSULTATION"
          title="Not Sure Which Tech Stack"
          titleHighlight="Fits Your Project Best?"
          description="Share your project requirements and budget—our engineers will recommend the fastest, most cost-effective technology architecture for your launch."
          buttonText="Get a Free Technical Consultation"
          buttonLink="/get-a-quote"
          secondaryText="Explore Our Services"
          secondaryLink="/services"
        />
      </main>
    </>
  );
}

export default Technologies;