import React, { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import "./Partners.css";

const PARTNERS_DATA = [
  {
    id: 1,
    name: "AI GREEN EV Technology",
    category: "Mobility & CleanTech",
    type: "Client & Ecosystem Partner",
    description:
      "Electric vehicle showcase, sustainable mobility platform, and digital commerce integration built with modern web engineering.",
    logo: "⚡",
    website: "https://www.aigreenev.com/",
    services: [
      "EV Digital Platform",
      "E-Commerce Storefront",
      "UI/UX Architecture",
      "Performance SEO",
    ],
    projects: "Electric Vehicle Mobility",
    status: "Strategic",
    featured: true,
  },
  {
    id: 2,
    name: "TechCorp Global",
    category: "Technology",
    type: "Technology Partner",
    description:
      "Technology and cloud infrastructure collaboration focused on scalable enterprise applications and modern digital platforms.",
    logo: "🌐",
    services: [
      "Cloud Services",
      "Enterprise Software",
      "AI Solutions",
      "API Integration",
    ],
    projects: "Enterprise Platforms",
    status: "Strategic",
  },
  {
    id: 3,
    name: "DesignHub Studio",
    category: "Design",
    type: "Creative Partner",
    description:
      "Design collaboration focused on user experience, product interfaces, digital branding, and high-quality interactive experiences.",
    logo: "🎨",
    services: ["UI/UX Design", "Branding", "Prototyping", "Design Systems"],
    projects: "Digital Experiences",
    status: "Active",
  },
  {
    id: 4,
    name: "DataFlow Analytics",
    category: "Data & AI",
    type: "Data Partner",
    description:
      "Data and analytics collaboration helping organizations transform operational data into useful business intelligence.",
    logo: "📊",
    services: [
      "Data Analytics",
      "Business Intelligence",
      "Machine Learning",
      "Data Engineering",
    ],
    projects: "Data Intelligence",
    status: "Strategic",
  },
  {
    id: 5,
    name: "SecureNet Systems",
    category: "Security",
    type: "Security Partner",
    description:
      "Security collaboration focused on application security, compliance, identity, risk management, and security assessments.",
    logo: "🔒",
    services: [
      "Cybersecurity",
      "Compliance",
      "Security Audits",
      "Identity Management",
    ],
    projects: "Secure Infrastructure",
    status: "Active",
  },
  {
    id: 6,
    name: "CloudScale Infrastructure",
    category: "Cloud",
    type: "Infrastructure Partner",
    description:
      "Cloud and DevOps collaboration designed to help businesses modernize infrastructure and operate reliable production systems.",
    logo: "☁️",
    services: [
      "Cloud Migration",
      "DevOps",
      "Infrastructure Management",
      "Cloud Optimization",
    ],
    projects: "Cloud Operations",
    status: "Strategic",
  },
  {
    id: 7,
    name: "MobileFirst Labs",
    category: "Mobile",
    type: "Mobile Partner",
    description:
      "Mobile development collaboration for modern cross-platform applications and connected digital experiences.",
    logo: "📱",
    services: [
      "iOS Development",
      "Android Development",
      "React Native",
      "Mobile UX",
    ],
    projects: "Mobile Applications",
    status: "Active",
  },
  {
    id: 8,
    name: "AI Nexus Labs",
    category: "Data & AI",
    type: "AI Partner",
    description:
      "AI-focused collaboration covering intelligent automation, machine learning systems, enterprise AI, and knowledge solutions.",
    logo: "🤖",
    services: [
      "Generative AI",
      "Machine Learning",
      "RAG Systems",
      "AI Automation",
    ],
    projects: "AI Applications",
    status: "Strategic",
  },
  {
    id: 9,
    name: "DevOpsWorks",
    category: "Cloud",
    type: "Engineering Partner",
    description:
      "Engineering partnership focused on continuous delivery, infrastructure automation, observability, and production reliability.",
    logo: "⚙️",
    services: ["CI/CD", "Docker", "Kubernetes", "Observability"],
    projects: "Production Engineering",
    status: "Active",
  },
  {
    id: 10,
    name: "Digital Commerce Group",
    category: "Technology",
    type: "Commerce Partner",
    description:
      "Digital commerce collaboration supporting e-commerce platforms, integrations, customer experiences, and business automation.",
    logo: "🛒",
    services: [
      "E-Commerce",
      "Payment Integration",
      "CRM Integration",
      "Automation",
    ],
    projects: "Commerce Platforms",
    status: "Active",
  },
];

const CATEGORIES = [
  "All",
  "Mobility & CleanTech",
  "Technology",
  "Design",
  "Data & AI",
  "Security",
  "Cloud",
  "Mobile",
];

const PARTNERSHIP_BENEFITS = [
  {
    icon: "🚀",
    title: "Faster Delivery",
    text: "Combine specialist expertise with Inalgo engineering capabilities to accelerate project delivery.",
  },
  {
    icon: "🧠",
    title: "Specialist Expertise",
    text: "Access focused knowledge across AI, cloud, security, design, data, and application development.",
  },
  {
    icon: "🔗",
    title: "Integrated Solutions",
    text: "Bring complementary technologies and services together to solve complex client requirements.",
  },
  {
    icon: "📈",
    title: "Business Growth",
    text: "Create new opportunities through collaborative solutions, capabilities, and technology expertise.",
  },
];

const PARTNERSHIP_STEPS = [
  {
    num: "01",
    title: "Connect",
    desc: "Tell us about your capabilities and the type of collaboration you are looking for.",
  },
  {
    num: "02",
    title: "Align",
    desc: "We identify complementary capabilities, markets, services, and opportunities.",
  },
  {
    num: "03",
    title: "Collaborate",
    desc: "Teams work together on suitable client projects and technology opportunities.",
  },
  {
    num: "04",
    title: "Grow",
    desc: "Successful collaboration can develop into long-term strategic relationships.",
  },
];

function Partners() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [expanded, setExpanded] = useState(null);
  const [activePartner, setActivePartner] = useState(null);

  const filteredPartners = useMemo(() => {
    const query = search.trim().toLowerCase();

    return PARTNERS_DATA.filter((partner) => {
      const matchesCategory =
        category === "All" || partner.category === category;

      const searchableContent = [
        partner.name,
        partner.category,
        partner.type,
        partner.description,
        partner.projects,
        ...partner.services,
      ]
        .join(" ")
        .toLowerCase();

      return matchesCategory && searchableContent.includes(query);
    });
  }, [search, category]);

  const toggleExpanded = (id) => {
    setExpanded((previous) => (previous === id ? null : id));
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
  };

  // Close modal with Escape key & lock scroll
  useEffect(() => {
    if (!activePartner) return undefined;

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setActivePartner(null);
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePartner]);

  return (
    <>
      <SEO
        title="Partners & Ecosystem | Inalgo Technologies"
        description="Inalgo Technologies' partner network includes mobility, technology, design, cloud, security, data, and engineering specialists collaborating to deliver complete digital solutions."
        canonicalUrl="https://inalgotech.vercel.app/partners"
        openGraph={{
          url: "https://inalgotech.vercel.app/partners",
          title: "Partners & Ecosystem | Inalgo Technologies",
          description:
            "Inalgo's partner network includes technology, design, cloud, security, data, and engineering specialists delivering complete digital solutions.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        twitter={{
          url: "https://inalgotech.vercel.app/partners",
          title: "Partners & Ecosystem | Inalgo Technologies",
          description:
            "Inalgo's partner network includes technology, design, cloud, security, data, and engineering specialists delivering complete digital solutions.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <div className="partners-page">
        {/* ================================================================
            HERO
        ================================================================ */}
        <section className="partners-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="partners-watermark" aria-hidden="true">
            PARTNERS
          </div>

          <div className="container partners-hero-content">
            <span className="hero-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>THE INALGO PARTNER NETWORK</span>
            </span>

            <h1>
              Better technology,{" "}
              <span className="text-orange">built together.</span>
            </h1>

            <p>
              We collaborate with mobility innovators, technology leaders,
              design studios, cloud architects, and AI specialists to deliver
              complete digital solutions for ambitious businesses.
            </p>

            <div className="hero-actions">
              <a href="#partners" className="hero-button primary">
                <span>Explore Partners</span>
                <span aria-hidden="true">→</span>
              </a>

              <Link to="/get-a-quote" className="hero-button secondary">
                Become a Partner
              </Link>
            </div>
          </div>
        </section>

        {/* ================================================================
            STATS
        ================================================================ */}
        <section className="partner-stats">
          <div className="container stats-grid">
            <div className="stat-item">
              <strong>10+</strong>
              <span>Ecosystem Partners</span>
            </div>

            <div className="stat-item">
              <strong>07</strong>
              <span>Technology Verticals</span>
            </div>

            <div className="stat-item">
              <strong>25+</strong>
              <span>Service Capabilities</span>
            </div>

            <div className="stat-item">
              <strong>01</strong>
              <span>Connected Delivery</span>
            </div>
          </div>
        </section>

        {/* ================================================================
            INTRO
        ================================================================ */}
        <section className="partners-intro-section">
          <div className="container intro-grid">
            <div className="intro-label">
              <span>01</span>
              <p>OUR ECOSYSTEM</p>
            </div>

            <div className="intro-content">
              <span className="section-eyebrow">Strategic Collaboration</span>

              <h2>
                Strong products are built through{" "}
                <span className="text-purple-gradient">
                  strong collaboration.
                </span>
              </h2>

              <p>
                No single team has every capability required to solve today’s
                most complex technology challenges. Our partner ecosystem brings
                complementary expertise together so clients can access broader
                capabilities through one connected delivery experience.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================
            FILTERS + PARTNERS DIRECTORY
        ================================================================ */}
        <section className="partners-content" id="partners">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-eyebrow">Partner Directory</span>
                <h2>Explore our capabilities</h2>
              </div>

              <span className="partner-count">
                Showing {filteredPartners.length}{" "}
                {filteredPartners.length === 1 ? "partner" : "partners"}
              </span>
            </div>

            <div className="partner-controls">
              <div className="partner-search">
                <span aria-hidden="true">⌕</span>

                <input
                  type="search"
                  placeholder="Search partners, EV mobility, cloud, AI..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  aria-label="Search partners"
                />

                {search && (
                  <button
                    type="button"
                    className="clear-button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>

              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                aria-label="Filter by category"
              >
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="partner-pills" role="tablist" aria-label="Categories">
              {CATEGORIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={category === item ? "active" : ""}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            {filteredPartners.length > 0 ? (
              <div className="partners-grid">
                {filteredPartners.map((partner) => {
                  const isExpanded = expanded === partner.id;

                  return (
                    <article
                      key={partner.id}
                      className={`partner-card ${
                        partner.featured ? "is-featured" : ""
                      }`}
                    >
                      <div className="partner-card-top">
                        <div className="partner-logo">{partner.logo}</div>

                        <span className="partner-status">
                          <i aria-hidden="true" />
                          {partner.status}
                        </span>
                      </div>

                      <span className="partner-type">{partner.type}</span>

                      <h3>{partner.name}</h3>

                      <p className="partner-description">
                        {partner.description}
                      </p>

                      <div className="partner-project">
                        <span>Focus</span>
                        <strong>{partner.projects}</strong>
                      </div>

                      <div className="partner-services">
                        <span className="services-label">CAPABILITIES</span>

                        <div className="service-tags">
                          {partner.services.map((service) => (
                            <span key={service}>{service}</span>
                          ))}
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="partner-details">
                          <div>
                            <span>Partnership type</span>
                            <strong>{partner.type}</strong>
                          </div>

                          <div>
                            <span>Primary category</span>
                            <strong>{partner.category}</strong>
                          </div>

                          <div>
                            <span>Delivery focus</span>
                            <strong>{partner.projects}</strong>
                          </div>

                          {partner.website && (
                            <div>
                              <span>Live Platform</span>
                              <a
                                href={partner.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="partner-ext-link"
                              >
                                Visit Website ↗
                              </a>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="partner-card-footer">
                        <button
                          type="button"
                          className="details-button"
                          onClick={() => toggleExpanded(partner.id)}
                        >
                          {isExpanded ? "Hide Details ↑" : "View Details →"}
                        </button>

                        <button
                          type="button"
                          className="connect-button"
                          onClick={() => setActivePartner(partner)}
                        >
                          Discuss
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="partner-empty">
                <div aria-hidden="true">🔎</div>
                <h3>No partners found</h3>
                <p>
                  Try another search term or select a different technology
                  category.
                </p>

                <button type="button" onClick={clearFilters}>
                  View All Partners
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ================================================================
            BENEFITS
        ================================================================ */}
        <section className="benefits-section">
          <div className="container">
            <div className="section-heading centered">
              <span className="section-eyebrow">Why Partnerships Matter</span>

              <h2>
                Built for <span className="text-orange">better outcomes</span>
              </h2>

              <p>
                Our partnership model is designed to combine capabilities
                without creating unnecessary complexity for clients.
              </p>
            </div>

            <div className="benefits-grid">
              {PARTNERSHIP_BENEFITS.map((benefit) => (
                <div className="benefit-card" key={benefit.title}>
                  <div className="benefit-icon">{benefit.icon}</div>

                  <h3>{benefit.title}</h3>

                  <p>{benefit.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            PARTNERSHIP PROCESS
        ================================================================ */}
        <section className="process-section">
          <div className="container">
            <div className="process-layout">
              <div className="process-heading">
                <span className="section-eyebrow">PARTNERSHIP PROCESS</span>

                <h2>
                  From conversation{" "}
                  <span className="text-purple-gradient">
                    to collaboration.
                  </span>
                </h2>

                <p>
                  We keep the partnership process straightforward, transparent,
                  and focused on creating measurable value.
                </p>
              </div>

              <div className="process-list">
                {PARTNERSHIP_STEPS.map((step) => (
                  <div className="process-item" key={step.num}>
                    <span>{step.num}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            CTA
        ================================================================ */}
        <section className="partner-cta">
          <div className="container">
            <div className="cta-inner">
              <div>
                <span className="section-eyebrow">JOIN THE NETWORK</span>

                <h2>
                  Have a capability{" "}
                  <span className="text-orange">worth sharing?</span>
                </h2>

                <p>
                  If your company brings valuable technology, expertise, or
                  services to the table, let’s explore how we can work
                  together.
                </p>
              </div>

              <div className="cta-actions">
                <Link to="/get-a-quote" className="cta-primary">
                  Start a Conversation →
                </Link>

                <a
                  href="mailto:anmolmishra86229@gmail.com"
                  className="cta-secondary"
                >
                  anmolmishra86229@gmail.com
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            PARTNER MODAL
        ================================================================ */}
        {activePartner && (
          <div
            className="partner-modal-overlay"
            onClick={() => setActivePartner(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="partner-modal-title"
          >
            <div
              className="partner-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => setActivePartner(null)}
                aria-label="Close modal"
              >
                ×
              </button>

              <div className="modal-logo">{activePartner.logo}</div>

              <span className="partner-type">{activePartner.type}</span>

              <h2 id="partner-modal-title">{activePartner.name}</h2>

              <p>{activePartner.description}</p>

              <div className="modal-services">
                {activePartner.services.map((service) => (
                  <span key={service}>{service}</span>
                ))}
              </div>

              <div className="modal-actions-row">
                <Link
                  to="/get-a-quote"
                  className="modal-contact"
                  onClick={() => setActivePartner(null)}
                >
                  Discuss a Collaboration →
                </Link>

                {activePartner.website && (
                  <a
                    href={activePartner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-website-btn"
                  >
                    Visit Live Site ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Partners;