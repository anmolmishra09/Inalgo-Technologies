import React, { useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import CTASection from "../components/CTASection";
import "./Solutions.css";

const PROBLEM_SOLUTION_MAP = [
  {
    id: "leads",
    tag: "LEAD LEAKAGE",
    challenge: "Struggling to manage and follow up on incoming leads?",
    challengeDetail:
      "Inquiries scattered across WhatsApp, phone calls, website forms, and spreadsheets often slip through the cracks before your team responds.",
    solutionTitle: "Lead Management CRM",
    solutionDetail:
      "Capture every inquiry automatically in one central dashboard with instant agent assignment, automated reminders, and status tracking.",
    route: "/services/lead-management-crm",
    quoteParam: "Lead Management CRM",
  },
  {
    id: "sales",
    tag: "PIPELINE VISIBILITY",
    challenge: "Unable to track your sales pipeline and team performance?",
    challengeDetail:
      "Without clear stage visibility, managers cannot tell which deals are closing, where prospects stall, or what revenue to expect next month.",
    solutionTitle: "Sales CRM",
    solutionDetail:
      "Visual deal stages, automated follow-up sequences, real-time sales rep activity logs, and accurate revenue forecasting.",
    route: "/services/sales-crm",
    quoteParam: "Sales CRM",
  },
  {
    id: "online",
    tag: "DIGITAL PRESENCE",
    challenge: "Your business is not online—or your website fails to convert?",
    challengeDetail:
      "Customers search online before buying. An outdated site or zero web presence hands high-intent buyers directly to your competitors.",
    solutionTitle: "Business Website",
    solutionDetail:
      "Fast, mobile-first, SEO-ready business websites engineered to build instant trust, showcase your offerings, and capture inquiries 24/7.",
    route: "/services/business-website-development",
    quoteParam: "Business Website Development",
  },
  {
    id: "manual",
    tag: "OPERATIONAL BOTTLENECKS",
    challenge: "Daily operations rely on slow, repetitive manual work?",
    challengeDetail:
      "Manual billing, stock updates, WhatsApp replies, and copy-pasting data across tools consume hours every week and cause costly human errors.",
    solutionTitle: "Business Automation",
    solutionDetail:
      "End-to-end workflow automation connecting WhatsApp API, billing, inventory, and internal approvals so tasks run automatically.",
    route: "/services/automation-software",
    quoteParam: "Business Automation",
  },
  {
    id: "customers",
    tag: "CUSTOMER ACQUISITION",
    challenge: "Need more qualified customers and consistent inbound inquiries?",
    challengeDetail:
      "Relying solely on word-of-mouth limits growth. Without targeted search visibility and conversion funnels, customer flow stays unpredictable.",
    solutionTitle: "SEO & Lead Generation",
    solutionDetail:
      "High-intent Google rankings, local SEO, targeted Google/Meta ad campaigns, and conversion landing pages that deliver daily leads.",
    route: "/services/lead-generation",
    quoteParam: "SEO & Lead Generation",
  },
];

const BUSINESS_CHALLENGES = [
  {
    code: "01",
    title: "Scattered Customer Data",
    desc: "Important client details trapped in personal phones, notebooks, and disconnected Excel sheets.",
  },
  {
    code: "02",
    title: "Delayed Follow-Ups",
    desc: "Slow response times cause warm prospects to lose interest and choose faster competitors.",
  },
  {
    code: "03",
    title: "Repetitive Manual Tasks",
    desc: "Teams spend hours on manual invoicing, attendance, reporting, and status updates.",
  },
  {
    code: "04",
    title: "Low Online Visibility",
    desc: "Weak search rankings and outdated digital branding limit trust and inbound customer flow.",
  },
];

const CUSTOM_DEV_PILLARS = [
  {
    num: "01",
    title: "Built Around Your Exact Workflow",
    desc: "We design custom ERP, billing, inventory, and operations software tailored to how your team actually works—zero unnecessary bloat.",
  },
  {
    num: "02",
    title: "Role-Based Dashboards & Control",
    desc: "Dedicated views and permissions for owners, managers, sales reps, and field staff with real-time reporting.",
  },
  {
    num: "03",
    title: "Scalable Architecture & Full Ownership",
    desc: "Modular cloud-ready codebases that grow with your business, complete with full source code ownership and ongoing support.",
  },
];

const AUTOMATION_ITEMS = [
  {
    badge: "WHATSAPP & MESSAGING",
    title: "WhatsApp Cloud API Automation",
    desc: "Instant welcome messages, automated catalog sharing, payment reminders, and order status updates directly on WhatsApp.",
    route: "/services/whatsapp-api-integration",
  },
  {
    badge: "WORKFLOWS",
    title: "Internal Process & Billing Automation",
    desc: "Automate invoice generation, inventory alerts, approval chains, and daily summary reports without manual data entry.",
    route: "/services/workflow-automation",
  },
  {
    badge: "INTEGRATIONS",
    title: "Payment Gateway & Third-Party APIs",
    desc: "Connect Razorpay, Stripe, accounting software, website forms, and CRMs into one synchronized ecosystem.",
    route: "/services/api-development",
  },
];

const SALES_MARKETING_TOOLS = [
  {
    title: "Sales & Lead CRM",
    desc: "Track every prospect from first click to closed deal with automated follow-up reminders and conversion analytics.",
    route: "/services/custom-crm-development",
  },
  {
    title: "High-Converting Landing Pages",
    desc: "Focused campaign pages engineered for fast load speed, persuasive messaging, and maximum lead capture.",
    route: "/services/landing-page-development",
  },
  {
    title: "Google Ads & Meta Ads Funnels",
    desc: "Targeted paid acquisition campaigns paired with WhatsApp and CRM lead routing for measurable ROI.",
    route: "/services/performance-marketing",
  },
  {
    title: "Automated Email & WhatsApp Nurturing",
    desc: "Stay top-of-mind with scheduled follow-ups, festive offers, and automated re-engagement sequences.",
    route: "/services/marketing-automation",
  },
];

const GROWTH_SOLUTIONS = [
  {
    metric: "ORGANIC RANKINGS",
    title: "Search Engine Optimization (SEO)",
    desc: "Rank on Google for high-intent local and national keywords with technical SEO, content strategy, and authority building.",
    route: "/services/search-engine-optimization-seo",
  },
  {
    metric: "OMNICHANNEL STORE",
    title: "E-Commerce & Digital Storefronts",
    desc: "Sell products 24/7 with fast product catalogs, integrated checkout, inventory sync, and order tracking.",
    route: "/services/e-commerce-website-development",
  },
  {
    metric: "BRAND AUTHORITY",
    title: "UI/UX Redesign & Brand Identity",
    desc: "Elevate customer trust with a cohesive visual identity, modern interface design, and frictionless mobile experience.",
    route: "/services/ui-ux-design",
  },
];

function Solutions() {
  const [selectedId, setSelectedId] = useState(PROBLEM_SOLUTION_MAP[0].id);

  const activeMapping =
    PROBLEM_SOLUTION_MAP.find((item) => item.id === selectedId) ||
    PROBLEM_SOLUTION_MAP[0];

  return (
    <>
      <SEO
        title="Business Solutions | CRM, Automation, Custom Software & Digital Growth — Inalgo Technologies"
        description="Smart digital solutions for every business challenge. Solve lead management, sales tracking, manual operations, online presence, and customer acquisition with Inalgo Technologies."
        canonicalUrl="https://inalgotech.vercel.app/solutions"
        openGraph={{
          url: "https://inalgotech.vercel.app/solutions",
          title:
            "Smart Digital Solutions for Every Business | Inalgo Technologies",
          description:
            "From Lead & Sales CRM and Business Websites to Workflow Automation and SEO Lead Generation—built around your real business challenges.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        twitter={{
          url: "https://inalgotech.vercel.app/solutions",
          title:
            "Smart Digital Solutions for Every Business | Inalgo Technologies",
          description:
            "Solve lead leakage, untracked sales, and manual bottlenecks with custom digital solutions by Inalgo Technologies.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <main className="solutions-page">
        {/* ====================================================================
            1. HERO — Smart Digital Solutions for Every Business
            ==================================================================== */}
        <section className="sol-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="sol-watermark" aria-hidden="true">
            SOLUTIONS
          </div>

          <div className="container sol-hero-content">
            <span className="sol-pill">
              <span className="sol-dot" aria-hidden="true" />
              <span>PROBLEM-FIRST DIGITAL ENGINEERING</span>
            </span>

            <h1>
              Smart Digital Solutions for{" "}
              <span className="text-orange">Every Business.</span>
            </h1>

            <p className="sol-lead">
              We don’t start with buzzwords—we start with your daily business
              bottlenecks. Whether you are losing leads, struggling to track
              sales, or slowed down by manual work, Inalgo builds practical
              systems that solve real problems.
            </p>

            <div className="sol-hero-actions">
              <Link to="/get-a-quote" className="btn-orange-solid">
                <span>Discuss Your Business Challenge</span>
                <span aria-hidden="true">→</span>
              </Link>

              <a href="#problem-matcher" className="btn-glass-outline">
                <span>Find Your Solution</span>
              </a>
            </div>
          </div>
        </section>

        {/* ====================================================================
            2. BUSINESS CHALLENGES
            ==================================================================== */}
        <section className="sol-section challenges-section">
          <div className="container">
            <div className="sol-header text-center">
              <span className="sol-eyebrow">02 · BUSINESS CHALLENGES</span>
              <h2>
                Common roadblocks holding{" "}
                <span className="text-purple-gradient">
                  growing businesses back.
                </span>
              </h2>
              <p>
                If any of these sound familiar, your team is working harder
                than necessary because your tools haven’t caught up with your
                ambition.
              </p>
            </div>

            <div className="challenges-grid">
              {BUSINESS_CHALLENGES.map((item) => (
                <article key={item.code} className="sol-glass-card challenge-card">
                  <span className="challenge-code">{item.code}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            3. OUR SOLUTIONS (INTERACTIVE PROBLEM -> SOLUTION MATCHER + MATRIX)
            ==================================================================== */}
        <section id="problem-matcher" className="sol-section matcher-section">
          <div className="container">
            <div className="sol-header text-center">
              <span className="sol-eyebrow">03 · OUR SOLUTIONS</span>
              <h2>
                Your challenge.{" "}
                <span className="text-orange">Our exact digital solution.</span>
              </h2>
              <p>
                Select a business problem below—or explore the complete
                problem-to-solution matrix tailored for modern companies.
              </p>
            </div>

            {/* Interactive Selector + Spotlight Card */}
            <div className="matcher-box">
              <div
                className="matcher-tabs"
                role="tablist"
                aria-label="Select business problem"
              >
                {PROBLEM_SOLUTION_MAP.map((item) => {
                  const isActive = item.id === selectedId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`matcher-tab-btn ${isActive ? "active" : ""}`}
                      onClick={() => setSelectedId(item.id)}
                    >
                      <span className="m-tab-question">{item.challenge}</span>
                      <span className="m-tab-arrow">→ {item.solutionTitle}</span>
                    </button>
                  );
                })}
              </div>

              <div className="matcher-result-panel" role="tabpanel">
                <div className="mr-problem">
                  <span className="mr-badge problem">THE PROBLEM</span>
                  <h3>{activeMapping.challenge}</h3>
                  <p>{activeMapping.challengeDetail}</p>
                </div>

                <div className="mr-divider" aria-hidden="true">
                  <span>→</span>
                </div>

                <div className="mr-solution">
                  <span className="mr-badge solution">INALGO SOLUTION</span>
                  <h3>{activeMapping.solutionTitle}</h3>
                  <p>{activeMapping.solutionDetail}</p>

                  <div className="mr-actions">
                    <Link
                      to={`/get-a-quote?service=${encodeURIComponent(
                        activeMapping.quoteParam
                      )}`}
                      className="btn-orange-solid"
                    >
                      <span>Get {activeMapping.solutionTitle}</span>
                      <span aria-hidden="true">↗</span>
                    </Link>

                    <Link to={activeMapping.route} className="btn-glass-outline">
                      <span>Explore Details</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Complete 5-Row Problem -> Solution Reference Cards */}
            <div className="matrix-grid">
              {PROBLEM_SOLUTION_MAP.map((row) => (
                <div key={row.id} className="matrix-row-card">
                  <div className="matrix-left">
                    <span className="matrix-tag">{row.tag}</span>
                    <p className="matrix-problem">{row.challenge}</p>
                  </div>

                  <div className="matrix-arrow" aria-hidden="true">
                    →
                  </div>

                  <div className="matrix-right">
                    <Link to={row.route} className="matrix-solution-link">
                      <strong>{row.solutionTitle}</strong>
                      <span>View Solution ↗</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            4. CUSTOM DEVELOPMENT
            ==================================================================== */}
        <section className="sol-section custom-dev-section">
          <div className="container">
            <div className="split-feature-box">
              <div className="split-feature-lead">
                <span className="sol-eyebrow">04 · CUSTOM DEVELOPMENT</span>
                <h2>
                  Software built{" "}
                  <span className="text-orange">around your rules.</span>
                </h2>
                <p>
                  Off-the-shelf software forces you to change how you run your
                  business. We build custom web applications, ERP platforms,
                  inventory systems, and client portals tailored to your exact
                  processes.
                </p>
                <Link
                  to="/services/custom-software-development"
                  className="inline-orange-link"
                >
                  Explore Custom Software Development →
                </Link>
              </div>

              <div className="split-feature-list">
                {CUSTOM_DEV_PILLARS.map((pillar) => (
                  <div key={pillar.num} className="pillar-row">
                    <span className="pillar-badge">{pillar.num}</span>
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

        {/* ====================================================================
            5. AUTOMATION SOLUTIONS
            ==================================================================== */}
        <section className="sol-section automation-section">
          <div className="container">
            <div className="sol-header text-center">
              <span className="sol-eyebrow">05 · AUTOMATION SOLUTIONS</span>
              <h2>
                Save hours of manual effort{" "}
                <span className="text-purple-gradient">every single week.</span>
              </h2>
              <p>
                Eliminate repetitive data entry, missed follow-ups, and
                disconnected tools with intelligent workflow and API automation.
              </p>
            </div>

            <div className="sol-cards-3">
              {AUTOMATION_ITEMS.map((item) => (
                <article key={item.title} className="sol-glass-card">
                  <span className="card-mini-badge">{item.badge}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <Link to={item.route} className="card-bottom-link">
                    <span>Learn More</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            6. SALES & MARKETING SOLUTIONS
            ==================================================================== */}
        <section className="sol-section sales-mkt-section">
          <div className="container">
            <div className="sol-header text-center">
              <span className="sol-eyebrow">
                06 · SALES &amp; MARKETING SOLUTIONS
              </span>
              <h2>
                Tools engineered to{" "}
                <span className="text-orange">multiply leads &amp; sales.</span>
              </h2>
              <p>
                Connect your marketing campaigns directly to your sales
                pipeline so every rupee spent turns into tracked, actionable
                opportunities.
              </p>
            </div>

            <div className="sol-cards-4">
              {SALES_MARKETING_TOOLS.map((tool) => (
                <article key={tool.title} className="sol-glass-card">
                  <h3>{tool.title}</h3>
                  <p>{tool.desc}</p>
                  <Link to={tool.route} className="card-bottom-link">
                    <span>Explore Tool</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            7. BUSINESS GROWTH SOLUTIONS
            ==================================================================== */}
        <section className="sol-section growth-section">
          <div className="container">
            <div className="sol-header text-center">
              <span className="sol-eyebrow">
                07 · BUSINESS GROWTH SOLUTIONS
              </span>
              <h2>
                Scale your brand across{" "}
                <span className="text-purple-gradient">digital channels.</span>
              </h2>
              <p>
                Long-term digital assets that compound your visibility,
                authority, and revenue month after month.
              </p>
            </div>

            <div className="sol-cards-3">
              {GROWTH_SOLUTIONS.map((item) => (
                <article key={item.title} className="sol-glass-card">
                  <span className="card-mini-badge purple">{item.metric}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <Link to={item.route} className="card-bottom-link">
                    <span>View Growth Plan</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            8. CONSULTATION CTA
            ==================================================================== */}
        <CTASection
          badge="08 · FREE STRATEGY CONSULTATION"
          title="Not Sure Which Solution"
          titleHighlight="Fits Your Business Best?"
          description="Tell us about your current workflow, challenges, and growth goals. Our experts will recommend a practical, budget-friendly roadmap with zero obligation."
          buttonText="Book a Free Consultation"
          buttonLink="/get-a-quote"
          secondaryText="Browse All Services"
          secondaryLink="/services"
        />
      </main>
    </>
  );
}

export default Solutions;