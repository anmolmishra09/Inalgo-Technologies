import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import MarqueeTestimonials from "../components/MarqueeTestimonials";
import CTASection from "../components/CTASection";
import "./PortfolioPage.css";

const GALLERY_FILTERS = [
  "All",
  "Websites",
  "Software",
  "CRM & Automation",
  "Mobile Apps",
  "Digital Marketing",
];

const ALL_REAL_PROJECTS = [
  // 3. Website Development Projects
  {
    id: "aigreenev",
    category: "Websites",
    sectionTag: "WEBSITE DEVELOPMENT",
    title: "AI GREEN EV Technology",
    client: "AI GREEN EV Technology",
    summary:
      "Responsive electric vehicle showcase and digital storefront built to display EV models, battery specifications, and dealer/customer inquiries.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "Responsive UI", "Technical SEO"],
    timeline: "3 Weeks",
    outcome: "Live commercial EV web presence with direct customer & dealership lead capture",
    liveUrl: "https://www.aigreenev.com/",
  },
  {
    id: "diwaliglow",
    category: "Websites",
    sectionTag: "WEBSITE DEVELOPMENT",
    title: "DiwaliGlow D2C Storefront",
    client: "DiwaliGlow Artisanal Store",
    summary:
      "Zero-dependency direct-to-consumer e-commerce storefront featuring instant in-browser catalog filtering, persistent cart/wishlist state, and JSON-LD product schema.",
    tech: ["Semantic HTML5", "CSS3 Grid", "Vanilla JavaScript", "LocalStorage API", "JSON-LD"],
    timeline: "2.5 Weeks",
    outcome: "Sub-second client-side catalog filtering with zero external framework overhead",
    liveUrl: "https://diwaliglowstore.vercel.app/",
  },
  {
    id: "miloza-web",
    category: "Websites",
    sectionTag: "WEBSITE DEVELOPMENT",
    title: "MILOZA Social Platform",
    client: "Inalgo Product Ecosystem",
    summary:
      "Modern dark-mode social networking and community discovery web platform connecting users around shared interests and real-time discussions.",
    tech: ["React", "Next.js", "Tailwind CSS", "Node.js", "Cloud Hosting"],
    timeline: "5 Weeks",
    outcome: "Live community platform optimized for mobile-first browsing and fast feed loading",
    liveUrl: "https://milozacom.vercel.app/",
  },
  {
    id: "buswala",
    category: "Websites",
    sectionTag: "WEBSITE DEVELOPMENT",
    title: "Bus Wala (NH-39 Experience)",
    client: "Interactive Web Showcase",
    summary:
      "Interactive highway journey web application featuring integrated Web Audio cassette/radio playback, ambient visuals, and keyboard hotkey controls.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Web Audio API"],
    timeline: "2 Weeks",
    outcome: "Smooth interactive audio-visual experience deployed on global edge CDN",
    liveUrl: "https://buswalain.vercel.app/",
  },

  // 4. Software Projects
  {
    id: "bhaiai",
    category: "Software",
    sectionTag: "SOFTWARE & AI",
    title: "BhaiAI — Intelligent Assistant & Agent",
    client: "Inalgo Technologies Product",
    summary:
      "Production conversational AI assistant and autonomous workflow agent engineered for real-time knowledge retrieval, task assistance, and customer support.",
    tech: ["React", "FastAPI", "Python", "LLM Orchestration", "Streaming APIs"],
    timeline: "6 Weeks",
    outcome: "Real-time streaming responses supporting 24/7 automated customer and team queries",
    liveUrl: "https://bhaiinalgoai.vercel.app/",
  },
  {
    id: "filevault",
    category: "Software",
    sectionTag: "SOFTWARE & SAAS",
    title: "Inalgo File Vault",
    client: "Cloud Workspace Tool",
    summary:
      "Clean, responsive cloud file management web application built for organized asset storage, quick previews, and secure access across devices.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    timeline: "3 Weeks",
    outcome: "Streamlined browser-based file organization with mobile-friendly controls",
    liveUrl: "https://inalgofilevault.vercel.app/",
  },
  {
    id: "cognara",
    category: "Software",
    sectionTag: "ENTERPRISE SOFTWARE",
    title: "Cognara Multi-Tenant RAG Platform",
    client: "Enterprise Knowledge Intelligence",
    summary:
      "Multi-tenant Retrieval-Augmented Generation (RAG) customer support platform connecting private business documents with verifiable AI answers.",
    tech: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Qdrant", "React"],
    timeline: "7 Weeks",
    outcome: "Grounded AI responses backed by tenant-isolated document indexing",
    liveUrl: null,
  },

  // 5. CRM Projects
  {
    id: "whatsapp-crm",
    category: "CRM & Automation",
    sectionTag: "CRM & AUTOMATION",
    title: "WhatsApp Campaign & Lead CRM",
    client: "B2B & Local Service Businesses",
    summary:
      "Full-stack lead management and automated WhatsApp messaging system integrating Meta WhatsApp Cloud API, background queues, and pipeline tracking.",
    tech: ["Node.js", "Express.js", "PostgreSQL", "Redis / BullMQ", "Meta WhatsApp Cloud API"],
    timeline: "4 Weeks",
    outcome: "Automated lead routing, scheduled follow-ups, and reliable message queue delivery",
    liveUrl: null,
  },
  {
    id: "sales-lead-crm",
    category: "CRM & Automation",
    sectionTag: "CRM SYSTEM",
    title: "Custom Sales & Inquiry CRM",
    client: "Growing SME Sales Teams",
    summary:
      "Centralized customer pipeline replacing manual Excel sheets with stage tracking, agent assignment, reminder alerts, and daily conversion reports.",
    tech: ["React", "Node.js", "PostgreSQL", "REST APIs", "JWT Auth"],
    timeline: "4 Weeks",
    outcome: "Unified inquiry tracking across website forms, phone calls, and WhatsApp",
    liveUrl: null,
  },

  // 6. Mobile Applications
  {
    id: "cafeflow",
    category: "Mobile Apps",
    sectionTag: "MOBILE APPLICATION",
    title: "CafeFlow — Mobile Cafe Ordering App",
    client: "Hospitality & Cafe Operations",
    summary:
      "Cross-platform mobile ordering application featuring digital menu browsing, cart customization, order status tracking, and fast checkout flows.",
    tech: ["React Native", "Expo Router", "TypeScript", "Node.js", "REST APIs"],
    timeline: "5 Weeks",
    outcome: "Smooth Android & iOS ordering flow reducing counter wait times",
    liveUrl: null,
  },
  {
    id: "water-delivery",
    category: "Mobile Apps",
    sectionTag: "MOBILE APPLICATION",
    title: "Water Delivery & Jar Tracking App",
    client: "Packaged Water & RO Distributors",
    summary:
      "End-to-end mobile solution managing daily water jar subscriptions, empty-container return ledgers, driver delivery routes, and monthly UPI billing.",
    tech: ["React Native", "Expo", "Node.js", "PostgreSQL", "Razorpay / UPI"],
    timeline: "6 Weeks",
    outcome: "Digital jar-in/jar-out ledger eliminating paper register errors and missing cans",
    liveUrl: null,
  },

  // 7. Digital Marketing Campaigns
  {
    id: "seo-schema-campaigns",
    category: "Digital Marketing",
    sectionTag: "SEO & GROWTH",
    title: "Technical SEO & Local Search Optimization",
    client: "Commercial Websites & D2C Storefronts",
    summary:
      "Complete on-page SEO, Core Web Vitals optimization, Google Search Console indexing, and JSON-LD schema implementation for organic search discovery.",
    tech: ["Google Search Console", "GA4", "JSON-LD Schema", "Core Web Vitals"],
    timeline: "Ongoing / 90-Day Sprints",
    outcome: "Clean search indexing, rich snippets, and steady growth in organic impressions",
    liveUrl: null,
  },
  {
    id: "social-ad-funnels",
    category: "Digital Marketing",
    sectionTag: "PERFORMANCE MARKETING",
    title: "Meta Ads & WhatsApp Lead Funnels",
    client: "Regional & Service Brands",
    summary:
      "Targeted Instagram/Facebook ad creatives connected directly to dedicated landing pages and instant WhatsApp inquiry workflows.",
    tech: ["Meta Ads Manager", "Conversion Landing Pages", "WhatsApp API", "GA4"],
    timeline: "Monthly Campaigns",
    outcome: "Faster lead response times by routing ad clicks straight to sales WhatsApp",
    liveUrl: null,
  },
];

const CASE_STUDIES = [
  {
    id: "cs-1",
    badge: "CASE STUDY 01 · EV MOBILITY WEB PLATFORM",
    title: "AI GREEN EV Technology — Digital Showcase & Lead Capture",
    clientRequirement:
      "Build a modern, trustworthy web platform to showcase electric vehicle models, technical specifications, and dealership/customer inquiry channels.",
    previousProblem:
      "Prospective buyers and regional dealers lacked a centralized, mobile-friendly digital catalog to compare EV models and submit inquiries online.",
    solutionDelivered:
      "Designed and developed a responsive, fast-loading EV showcase website with structured product pages, clear specification highlights, and direct inquiry forms.",
    technologiesUsed: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "Mobile-First UI",
      "Technical SEO",
    ],
    timeline: "3 Weeks (From wireframes to live deployment)",
    results: [
      "Launched live production platform at aigreenev.com",
      "Mobile-responsive browsing across low and high bandwidth networks",
      "Direct online inquiry channel for prospective EV buyers and dealers",
    ],
    liveUrl: "https://www.aigreenev.com/",
  },
  {
    id: "cs-2",
    badge: "CASE STUDY 02 · CRM & WHATSAPP AUTOMATION",
    title: "WhatsApp Campaign & Lead Management System",
    clientRequirement:
      "Automate customer follow-ups, bulk campaign notifications, and incoming lead tracking without manual copy-pasting.",
    previousProblem:
      "Sales teams managed leads across personal WhatsApp chats and spreadsheets, leading to delayed responses, missed follow-ups, and zero campaign visibility.",
    solutionDelivered:
      "Architected a full-stack campaign and lead CRM integrating the official Meta WhatsApp Cloud API with PostgreSQL storage and Redis/BullMQ background job queues.",
    technologiesUsed: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Meta WhatsApp Cloud API",
    ],
    timeline: "4 Weeks",
    results: [
      "Centralized lead database with automated status tracking",
      "Reliable queued message delivery with rate-limit compliance",
      "Saved hours of repetitive manual follow-up work every week",
    ],
    liveUrl: null,
  },
  {
    id: "cs-3",
    badge: "CASE STUDY 03 · AI PRODUCT & KNOWLEDGE ASSISTANT",
    title: "BhaiAI — Conversational AI Assistant & Workflow Agent",
    clientRequirement:
      "Create a fast, responsive AI assistant capable of answering user queries in real time and assisting with daily digital workflows.",
    previousProblem:
      "Standard static FAQ pages and slow manual support workflows failed to engage visitors or provide instant, contextual answers.",
    solutionDelivered:
      "Built BhaiAI with streaming response architecture, clean dark-mode glassmorphic UI, and modular backend endpoints for rapid AI inference.",
    technologiesUsed: [
      "React",
      "Python",
      "FastAPI",
      "Streaming APIs",
      "Modern CSS",
    ],
    timeline: "6 Weeks",
    results: [
      "Live production deployment at bhaiinalgoai.vercel.app",
      "Sub-second first-token streaming responses for smooth UX",
      "24/7 automated assistance across desktop and mobile viewports",
    ],
    liveUrl: "https://bhaiinalgoai.vercel.app/",
  },
];

const ACHIEVEMENTS = [
  {
    value: "25+",
    label: "Production Web, AI & App Builds",
    detail: "Across web platforms, SaaS tools, mobile apps, and automation systems",
  },
  {
    value: "7",
    label: "Core Engineering Verticals",
    detail: "Web, Custom Software, CRM, Mobile, AI/ML, UI/UX & Digital Marketing",
  },
  {
    value: "2–6 Wks",
    label: "Typical MVP & Website Turnaround",
    detail: "Agile sprint execution with weekly live previews and clear milestones",
  },
  {
    value: "100%",
    label: "Source & IP Ownership",
    detail: "Clean, documented codebases delivered with ongoing technical support",
  },
];

function PortfolioPage() {
  const [selectedFilter, setSelectedFilter] = useState("All");

  const galleryProjects = useMemo(() => {
    if (selectedFilter === "All") return ALL_REAL_PROJECTS;
    return ALL_REAL_PROJECTS.filter((p) => p.category === selectedFilter);
  }, [selectedFilter]);

  const websiteProjects = ALL_REAL_PROJECTS.filter(
    (p) => p.category === "Websites"
  );
  const softwareProjects = ALL_REAL_PROJECTS.filter(
    (p) => p.category === "Software"
  );
  const crmProjects = ALL_REAL_PROJECTS.filter(
    (p) => p.category === "CRM & Automation"
  );
  const mobileProjects = ALL_REAL_PROJECTS.filter(
    (p) => p.category === "Mobile Apps"
  );
  const marketingProjects = ALL_REAL_PROJECTS.filter(
    (p) => p.category === "Digital Marketing"
  );

  const renderProjectCard = (project) => (
    <article key={project.id} className="pfp-card">
      <div className="pfp-card-top">
        <span className="pfp-cat-badge">{project.sectionTag}</span>
        <span className="pfp-timeline-tag">{project.timeline}</span>
      </div>

      <h3>{project.title}</h3>
      <p className="pfp-client-name">Client / Scope: {project.client}</p>
      <p className="pfp-summary">{project.summary}</p>

      <div className="pfp-tech-row">
        {project.tech.map((t) => (
          <span key={t} className="pfp-tech-pill">
            {t}
          </span>
        ))}
      </div>

      <div className="pfp-outcome-box">
        <span>KEY OUTCOME</span>
        <p>{project.outcome}</p>
      </div>

      <div className="pfp-card-footer">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pfp-live-btn"
          >
            <span>Visit Live Project</span>
            <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <Link
            to={`/get-a-quote?service=${encodeURIComponent(project.title)}`}
            className="pfp-demo-btn"
          >
            <span>Request Walkthrough</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </article>
  );

  return (
    <>
      <SEO
        title="Portfolio & Case Studies | Real Client Work & Products — Inalgo Technologies"
        description="Explore real websites, custom software, CRM systems, mobile applications, and digital marketing campaigns delivered by Inalgo Technologies—including AI GREEN EV, BhaiAI, MILOZA, and DiwaliGlow."
        canonicalUrl="https://inalgotech.vercel.app/portfolio"
        openGraph={{
          url: "https://inalgotech.vercel.app/portfolio",
          title: "Portfolio & Case Studies | Inalgo Technologies",
          description:
            "Real-world websites, AI software, CRM automation, mobile apps, and case studies built by Inalgo Technologies.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <main className="portfolio-full-page">
        {/* ====================================================================
            1. PORTFOLIO HERO
            ==================================================================== */}
        <section className="pfp-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="pfp-watermark" aria-hidden="true">
            PORTFOLIO
          </div>

          <div className="container pfp-hero-content">
            <span className="pfp-pill">
              <span className="pfp-dot" aria-hidden="true" />
              <span>VERIFIED BUILDS · LIVE DEPLOYMENTS · CASE STUDIES</span>
            </span>

            <h1>
              Real Products &amp;{" "}
              <span className="text-orange">Client Solutions We’ve Built.</span>
            </h1>

            <p className="pfp-lead">
              From commercial electric vehicle platforms and D2C storefronts to
              conversational AI agents, WhatsApp CRMs, and mobile apps—explore
              our actual engineering and digital growth work.
            </p>

            <div className="pfp-hero-actions">
              <Link to="/get-a-quote" className="btn-orange-primary">
                <span>Start Your Project</span>
                <span aria-hidden="true">→</span>
              </Link>
              <a href="#case-studies" className="btn-glass-secondary">
                <span>Read Case Studies</span>
              </a>
            </div>
          </div>
        </section>

        {/* ====================================================================
            2. PROJECTS GALLERY (FILTERABLE SHOWCASE)
            ==================================================================== */}
        <section id="gallery" className="pfp-section">
          <div className="container">
            <div className="pfp-sec-header text-center">
              <span className="pfp-eyebrow">02 · PROJECTS GALLERY</span>
              <h2>
                Interactive{" "}
                <span className="text-purple-gradient">Work Showcase</span>
              </h2>
              <p>
                Filter across websites, software, CRM automation, mobile
                applications, and digital marketing campaigns.
              </p>

              <div
                className="pfp-filter-tabs"
                role="tablist"
                aria-label="Filter projects"
              >
                {GALLERY_FILTERS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={selectedFilter === tab}
                    className={`pfp-tab ${selectedFilter === tab ? "active" : ""}`}
                    onClick={() => setSelectedFilter(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="pfp-grid-3">
              {galleryProjects.map(renderProjectCard)}
            </div>
          </div>
        </section>

        {/* ====================================================================
            3. WEBSITE DEVELOPMENT PROJECTS
            ==================================================================== */}
        <section id="websites" className="pfp-section">
          <div className="container">
            <div className="pfp-sec-header">
              <span className="pfp-eyebrow">03 · WEBSITE DEVELOPMENT</span>
              <h2>
                Website Development{" "}
                <span className="text-orange">Projects</span>
              </h2>
              <p>
                Fast, responsive, SEO-ready corporate websites, EV showcases,
                and D2C storefronts built for conversion.
              </p>
            </div>
            <div className="pfp-grid-2">
              {websiteProjects.map(renderProjectCard)}
            </div>
          </div>
        </section>

        {/* ====================================================================
            4. SOFTWARE PROJECTS
            ==================================================================== */}
        <section id="software" className="pfp-section">
          <div className="container">
            <div className="pfp-sec-header">
              <span className="pfp-eyebrow">04 · SOFTWARE &amp; AI</span>
              <h2>
                Custom Software &amp;{" "}
                <span className="text-purple-gradient">AI Platforms</span>
              </h2>
              <p>
                Production SaaS applications, AI agents, and cloud knowledge
                platforms engineered for real-world reliability.
              </p>
            </div>
            <div className="pfp-grid-3">
              {softwareProjects.map(renderProjectCard)}
            </div>
          </div>
        </section>

        {/* ====================================================================
            5. CRM PROJECTS
            ==================================================================== */}
        <section id="crm" className="pfp-section">
          <div className="container">
            <div className="pfp-sec-header">
              <span className="pfp-eyebrow">05 · CRM &amp; AUTOMATION</span>
              <h2>
                CRM &amp; Lead{" "}
                <span className="text-orange">Management Projects</span>
              </h2>
              <p>
                Centralized sales pipelines and WhatsApp API automation systems
                that eliminate manual follow-up delays.
              </p>
            </div>
            <div className="pfp-grid-2">
              {crmProjects.map(renderProjectCard)}
            </div>
          </div>
        </section>

        {/* ====================================================================
            6. MOBILE APPLICATIONS
            ==================================================================== */}
        <section id="mobile" className="pfp-section">
          <div className="container">
            <div className="pfp-sec-header">
              <span className="pfp-eyebrow">06 · MOBILE APPLICATIONS</span>
              <h2>
                Android &amp; iOS{" "}
                <span className="text-purple-gradient">Mobile Apps</span>
              </h2>
              <p>
                Cross-platform mobile apps built with React Native and Expo for
                customer ordering, subscriptions, and field delivery tracking.
              </p>
            </div>
            <div className="pfp-grid-2">
              {mobileProjects.map(renderProjectCard)}
            </div>
          </div>
        </section>

        {/* ====================================================================
            7. DIGITAL MARKETING CAMPAIGNS
            ==================================================================== */}
        <section id="marketing" className="pfp-section">
          <div className="container">
            <div className="pfp-sec-header">
              <span className="pfp-eyebrow">07 · DIGITAL MARKETING</span>
              <h2>
                SEO &amp; Lead Generation{" "}
                <span className="text-orange">Campaigns</span>
              </h2>
              <p>
                Technical SEO, structured schema optimization, and Meta/Google
                ad funnels built to drive qualified customer inquiries.
              </p>
            </div>
            <div className="pfp-grid-2">
              {marketingProjects.map(renderProjectCard)}
            </div>
          </div>
        </section>

        {/* ====================================================================
            8. DETAILED CASE STUDIES (ALL 6 POINTS PER CASE STUDY)
            ==================================================================== */}
        <section id="case-studies" className="pfp-section">
          <div className="container">
            <div className="pfp-sec-header text-center">
              <span className="pfp-eyebrow">08 · IN-DEPTH CASE STUDIES</span>
              <h2>
                How We Solve Real{" "}
                <span className="text-orange">Business Challenges</span>
              </h2>
              <p>
                A transparent breakdown of client requirements, initial
                problems, engineering solutions, tech stacks, timelines, and
                outcomes.
              </p>
            </div>

            <div className="cs-stack">
              {CASE_STUDIES.map((cs) => (
                <article key={cs.id} className="cs-card">
                  <div className="cs-top-bar">
                    <span className="cs-badge">{cs.badge}</span>
                    <span className="cs-time-pill">
                      Timeline: {cs.timeline}
                    </span>
                  </div>

                  <h3>{cs.title}</h3>

                  <div className="cs-grid">
                    {/* 1. Client Requirement */}
                    <div className="cs-block">
                      <h4>01. Client Requirement</h4>
                      <p>{cs.clientRequirement}</p>
                    </div>

                    {/* 2. Previous Problem */}
                    <div className="cs-block problem">
                      <h4>02. Previous Problem</h4>
                      <p>{cs.previousProblem}</p>
                    </div>

                    {/* 3. Solution Delivered */}
                    <div className="cs-block solution">
                      <h4>03. Solution Delivered</h4>
                      <p>{cs.solutionDelivered}</p>
                    </div>

                    {/* 4. Technologies Used & 5. Timeline */}
                    <div className="cs-block">
                      <h4>04. Technologies Used</h4>
                      <div className="cs-tech-list">
                        {cs.technologiesUsed.map((tech) => (
                          <span key={tech} className="pfp-tech-pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <p className="cs-timeline-note">
                        <strong>05. Project Duration:</strong> {cs.timeline}
                      </p>
                    </div>
                  </div>

                  {/* 6. Measurable Results */}
                  <div className="cs-results-bar">
                    <h4>06. Results &amp; Outcomes Achieved</h4>
                    <ul>
                      {cs.results.map((res) => (
                        <li key={res}>✓ {res}</li>
                      ))}
                    </ul>

                    {cs.liveUrl && (
                      <a
                        href={cs.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cs-live-link"
                      >
                        Verify Live Deployment ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            9. RESULTS & ACHIEVEMENTS
            ==================================================================== */}
        <section id="achievements" className="pfp-section">
          <div className="container">
            <div className="pfp-sec-header text-center">
              <span className="pfp-eyebrow">09 · RESULTS &amp; ACHIEVEMENTS</span>
              <h2>
                Consistent Execution{" "}
                <span className="text-purple-gradient">Across Projects</span>
              </h2>
            </div>

            <div className="achievements-grid">
              {ACHIEVEMENTS.map((item) => (
                <div key={item.label} className="achievement-card">
                  <strong>{item.value}</strong>
                  <h3>{item.label}</h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            10. CLIENT TESTIMONIALS
            ==================================================================== */}
        <section id="testimonials" className="pfp-section">
          <div className="container">
            <div className="pfp-sec-header text-center">
              <span className="pfp-eyebrow">10 · CLIENT TESTIMONIALS</span>
              <h2>
                What Founders &amp;{" "}
                <span className="text-orange">Teams Say About Us</span>
              </h2>
            </div>
            <MarqueeTestimonials />
          </div>
        </section>

        {/* ====================================================================
            11. START YOUR PROJECT CTA
            ==================================================================== */}
        <CTASection
          badge="11 · START YOUR PROJECT"
          title="Ready to Build Your Next"
          titleHighlight="Website, App, or CRM?"
          description="Share your project idea and requirements with our engineering team. Get a free consultation, clear timeline, and transparent quote."
          buttonText="Start Your Project"
          buttonLink="/get-a-quote"
          secondaryText="Explore Our Services"
          secondaryLink="/services"
        />
      </main>
    </>
  );
}

export default PortfolioPage;