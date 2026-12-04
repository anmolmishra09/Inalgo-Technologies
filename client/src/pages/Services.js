import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import FAQ from "../components/FAQ";
import SEO from "../components/SEO";
import "./Services.css";

const SERVICE_CATEGORIES = [
  "All",
  "Web & Mobile",
  "AI & SaaS",
  "Cloud & Security",
  "Design & Data",
];

const SERVICES_DATA = [
  {
    id: 1,
    category: "Web & Mobile",
    popular: true,
    title: "Full-Stack Web Development",
    description:
      "High-performance, search-optimized web apps engineered for conversion and scale.",
    icon: "💻",
    features: [
      "Custom Single Page & Multi-Page Apps",
      "Next.js SSR/SSG Architecture",
      "Headless CMS & Database Integration",
      "Core Web Vitals & Technical SEO",
      "Role-Based Auth & Admin Dashboards",
      "Automated CI/CD Deployment",
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    timeline: "3–8 weeks",
    pricing: "₹95,000 – ₹4,50,000",
    cta: "Start Your Project",
  },
  {
    id: 2,
    category: "Web & Mobile",
    title: "Cross-Platform Mobile Apps",
    description:
      "Fluid iOS and Android experiences built from a unified, maintainable codebase.",
    icon: "📱",
    features: [
      "Native Feel on iOS & Android",
      "Offline Caching & Background Sync",
      "Push Notifications & Deep Linking",
      "Payment Gateways & Biometric Auth",
      "App Store & Play Store Submissions",
      "Crashlytics & Event Tracking",
    ],
    technologies: [
      "React Native",
      "Expo",
      "Flutter",
      "Firebase",
      "Supabase",
      "TypeScript",
    ],
    timeline: "6–12 weeks",
    pricing: "₹1,50,000 – ₹6,00,000",
    cta: "Build Your App",
  },
  {
    id: 3,
    category: "AI & SaaS",
    popular: true,
    title: "SaaS Architecture & MVPs",
    description:
      "End-to-end software platforms with billing, tenant separation, and customer dashboards.",
    icon: "☁️",
    features: [
      "Multi-Tenant Data Isolation",
      "Stripe / Razorpay Recurring Billing",
      "Granular RBAC & Permissions",
      "Usage-Based Metering & Analytics",
      "Webhooks & Public API Gateway",
      "Onboarding & Email Workflows",
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Razorpay",
    ],
    timeline: "8–16 weeks",
    pricing: "₹2,75,000 – ₹12,00,000",
    cta: "Launch Your SaaS",
  },
  {
    id: 4,
    category: "AI & SaaS",
    popular: true,
    title: "Custom AI & LLM Systems",
    description:
      "Domain-specific AI copilots, retrieval pipelines (RAG), and operational automations.",
    icon: "🤖",
    features: [
      "Private Knowledge Base RAG Systems",
      "Autonomous Workflow Agents",
      "LLM Fine-Tuning & Model Eval",
      "Smart Document Processing (OCR/NLP)",
      "Custom Vector DB Integrations",
      "Fallback & Guardrail Architecture",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Qdrant",
      "pgvector",
      "Gemini / OpenAI",
    ],
    timeline: "4–10 weeks",
    pricing: "₹1,80,000 – ₹7,50,000",
    cta: "Integrate AI",
  },
  {
    id: 5,
    category: "AI & SaaS",
    title: "High-Scale Backend & APIs",
    description:
      "Distributed services engineered for sub-100ms response times and zero downtime.",
    icon: "⚙️",
    features: [
      "RESTful & GraphQL Architectures",
      "Microservices & Event-Driven Pub/Sub",
      "Multi-Layer Distributed Caching",
      "Schema Migrations & Index Tuning",
      "OpenAPI / Swagger Documentation",
      "Rate-Limiting & DDoS Throttling",
    ],
    technologies: [
      "Node.js",
      "FastAPI",
      "Express",
      "Redis",
      "PostgreSQL",
      "BullMQ",
    ],
    timeline: "3–8 weeks",
    pricing: "₹85,000 – ₹3,50,000",
    cta: "Build Your Backend",
  },
  {
    id: 6,
    category: "Cloud & Security",
    title: "Cloud & DevOps Automation",
    description:
      "Reproducible cloud setups, zero-downtime rollouts, and proactive observability.",
    icon: "🚀",
    features: [
      "Infrastructure as Code (Terraform)",
      "Kubernetes & Container Orchestration",
      "GitOps-Driven CI/CD Pipelines",
      "Zero-Downtime Blue/Green Deploys",
      "24/7 Uptime & Error Alerting",
      "Cloud Cost Optimization & Audits",
    ],
    technologies: [
      "AWS",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "Grafana",
    ],
    timeline: "2–6 weeks",
    pricing: "₹75,000 – ₹3,00,000",
    cta: "Scale Infrastructure",
  },
  {
    id: 7,
    category: "Web & Mobile",
    title: "E-Commerce & Custom Headless Stores",
    description:
      "Lightning-fast online stores engineered to cut cart abandonment and maximize AOV.",
    icon: "🛒",
    features: [
      "Headless Commerce Frontends",
      "Custom Cart & Checkout Flows",
      "Multi-Currency & Regional Taxes",
      "ERP, Inventory & 3PL Integration",
      "Automated Abandoned Cart Sequences",
      "Instant Search & Faceted Filters",
    ],
    technologies: [
      "Next.js",
      "Shopify Plus",
      "Medusa.js",
      "Razorpay",
      "Stripe",
      "Tailwind CSS",
    ],
    timeline: "4–10 weeks",
    pricing: "₹1,20,000 – ₹5,00,000",
    cta: "Start Selling",
  },
  {
    id: 8,
    category: "Design & Data",
    title: "UI/UX Design & Design Systems",
    description:
      "Data-driven UI/UX and reusable design systems ready for developer handoff.",
    icon: "🎨",
    features: [
      "User Journey Mapping & Wireframes",
      "Interactive Figma Clickable Prototypes",
      "Tokenized Design Systems in Figma",
      "Usability Audits & User Testing",
      "Micro-Interactions & Motion Design",
      "Pixel-Perfect Developer Handoff",
    ],
    technologies: [
      "Figma",
      "FigJam",
      "Tokens Studio",
      "Framer",
      "Design Systems",
    ],
    timeline: "3–6 weeks",
    pricing: "₹60,000 – ₹2,50,000",
    cta: "Design With Us",
  },
  {
    id: 9,
    category: "Cloud & Security",
    title: "Security Audits & Pen Testing",
    description:
      "End-to-end vulnerability scanning and regulatory hardening for web and API layers.",
    icon: "🔒",
    features: [
      "OWASP Top 10 Vulnerability Scans",
      "Manual Penetration Testing",
      "Authentication & Session Auditing",
      "API Security & Data Leak Analysis",
      "Compliance Roadmaps (SOC2, ISO, DPDP)",
      "Remediation Support & Re-Testing",
    ],
    technologies: [
      "OWASP ZAP",
      "Burp Suite",
      "SonarQube",
      "Snyk",
      "Zero-Trust IAM",
    ],
    timeline: "2–4 weeks",
    pricing: "₹70,000 – ₹2,80,000",
    cta: "Audit Your Security",
  },
  {
    id: 10,
    category: "Design & Data",
    title: "Data Engineering & BI Dashboards",
    description:
      "Centralized data pipelines and real-time executive dashboards for rapid decisions.",
    icon: "📊",
    features: [
      "ETL/ELT Data Pipeline Setup",
      "Warehouse Modeling (Snowflake / BigQuery)",
      "Automated Executive Dashboards",
      "Customer Cohort & Churn Analytics",
      "Granular Event Tracking Instrumentation",
      "Scheduled Alert Reports via Slack / Email",
    ],
    technologies: [
      "Python",
      "PostgreSQL",
      "Power BI",
      "BigQuery",
      "dbt",
      "Metabase",
    ],
    timeline: "4–8 weeks",
    pricing: "₹1,10,000 – ₹4,50,000",
    cta: "Connect Your Data",
  },
  {
    id: 11,
    category: "Cloud & Security",
    title: "Codebase Refactoring & Performance",
    description:
      "Rescue slow, buggy legacy apps and transform them into maintainable codebases.",
    icon: "⚡",
    features: [
      "Full Architecture & Code Review",
      "Bundle Size & Latency Optimization",
      "Database Query & Index Tuning",
      "JavaScript / TypeScript Upgrades",
      "Unit & Integration Test Coverage",
      "Technical Debt Elimination Plan",
    ],
    technologies: [
      "TypeScript",
      "Lighthouse",
      "PostgreSQL",
      "Jest",
      "Playwright",
      "Vite",
    ],
    timeline: "2–5 weeks",
    pricing: "₹55,000 – ₹2,20,000",
    cta: "Audit Your App",
  },
  {
    id: 12,
    category: "AI & SaaS",
    title: "Dedicated Engineering Pods",
    description:
      "Embedded senior engineers, product designers, and QA talent on a monthly basis.",
    icon: "👥",
    features: [
      "Vetted Senior Engineers & Leads",
      "Agile Sprints & Daily Standups",
      "Direct Slack / Discord Collaboration",
      "No Long-Term Hiring Lock-in",
      "Zero Overhead for Equipment / Benefits",
      "Flexible Pod Scaling (1 to 6 members)",
    ],
    technologies: [
      "Full-Stack",
      "AI / ML",
      "Mobile",
      "DevOps",
      "QA Automation",
    ],
    timeline: "Monthly Rolling",
    pricing: "₹1,25,000 / mo / engineer",
    cta: "Hire a Pod",
  },
];

function Services() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredServices = useMemo(() => {
    if (selectedCategory === "All") return SERVICES_DATA;
    return SERVICES_DATA.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <SEO
        title="Services | Inalgo Technologies"
        description="Inalgo Technologies offers full-stack web development, mobile app development, custom AI & LLM systems, SaaS architecture, cloud DevOps, and UI/UX design."
        canonicalUrl="https://inalgotech.vercel.app/services"
        openGraph={{
          url: "https://inalgotech.vercel.app/services",
          title: "Services | Inalgo Technologies",
          description:
            "Production-grade web, mobile, AI, SaaS, and cloud engineering solutions built with transparent timelines and fixed milestones.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        twitter={{
          url: "https://inalgotech.vercel.app/services",
          title: "Services | Inalgo Technologies",
          description:
            "Production-grade web, mobile, AI, SaaS, and cloud engineering solutions built with transparent timelines and fixed milestones.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        schemaOrg={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Inalgo Technologies Services",
          description:
            "Full-stack web development, mobile app development, custom AI & LLM systems, SaaS platforms, and cloud engineering.",
          url: "https://inalgotech.vercel.app/services",
          serviceType: "Custom Software & AI Development",
          provider: {
            "@type": "Organization",
            name: "Inalgo Technologies Private Limited",
          },
        }}
      />

      <div className="services-page">
        {/* ================================================================
            HERO SECTION
        ================================================================ */}
        <section className="services-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="services-watermark" aria-hidden="true">
            SERVICES
          </div>

          <div className="container services-hero-inner">
            <span className="hero-pill">
              <span className="pill-dot" aria-hidden="true" />
              <span>END-TO-END DIGITAL ENGINEERING</span>
            </span>

            <h1>
              Engineered for Growth.{" "}
              <span className="text-orange">Priced for Value.</span>
            </h1>

            <p className="lead">
              Production-grade websites, mobile apps, CRM/SaaS platforms, and
              autonomous AI systems built with modern engineering practices,
              transparent timelines, and clear milestones.
            </p>

            {/* Category Filter Pills */}
            <div
              className="services-filter-bar"
              role="tablist"
              aria-label="Filter services by category"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`filter-btn ${isActive ? "active" : ""}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            SERVICES GRID
        ================================================================ */}
        <section className="services-content">
          <div className="container">
            <div className="services-grid">
              {filteredServices.map((service) => (
                <article
                  key={service.id}
                  className={`service-card ${
                    service.popular ? "is-popular" : ""
                  }`}
                >
                  {service.popular && (
                    <span className="popular-badge">POPULAR</span>
                  )}

                  <div className="service-card-top">
                    <div className="service-icon" aria-hidden="true">
                      {service.icon}
                    </div>
                    <span className="service-cat-tag">{service.category}</span>
                  </div>

                  <h3>{service.title}</h3>
                  <p className="service-desc">{service.description}</p>

                  <div className="service-section">
                    <h4>Key Deliverables</h4>
                    <ul className="service-features">
                      {service.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="service-section">
                    <h4>Technologies</h4>
                    <div className="service-tech">
                      {service.technologies.map((tech, index) => (
                        <span key={index} className="tech-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="service-details">
                    <div className="detail-item">
                      <span className="detail-icon" aria-hidden="true">
                        ⏱️
                      </span>
                      <div>
                        <div className="detail-label">Est. Timeline</div>
                        <div className="detail-value">{service.timeline}</div>
                      </div>
                    </div>

                    <div className="detail-item">
                      <span className="detail-icon" aria-hidden="true">
                        💰
                      </span>
                      <div>
                        <div className="detail-label">Typical Range</div>
                        <div className="detail-value">{service.pricing}</div>
                      </div>
                    </div>
                  </div>

                  <Link
                    to={`/get-a-quote?service=${encodeURIComponent(
                      service.title
                    )}`}
                    className="service-btn"
                  >
                    <span className="btn-text">{service.cta}</span>
                    <span className="btn-icon" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            FAQ SECTION
        ================================================================ */}
        <FAQ />

        {/* ================================================================
            BOTTOM CTA BANNER
        ================================================================ */}
        <section className="services-cta-section">
          <div className="container">
            <div className="cta-content">
              <span className="hero-pill">
                <span className="pill-dot" aria-hidden="true" />
                <span>CUSTOM ARCHITECTURE</span>
              </span>
              <h2>
                Have a Unique{" "}
                <span className="text-purple-gradient">Requirement?</span>
              </h2>
              <p>
                We tailor custom development scopes, tech stacks, and
                milestone-based budgets to match your exact launch goals.
              </p>
              <div className="cta-btn-group">
                <Link to="/get-a-quote" className="cta-orange-btn">
                  <span>Book a Free Discovery Call</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link to="/contact" className="cta-glass-btn">
                  <span>Contact Sales</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Services;