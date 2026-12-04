import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import CTASection from "../components/CTASection";
import { INDUSTRIES_DATA } from "./industriesCatalog";
import "./Industries.css";

function Industries() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState("ALL");

  const filteredIndustries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return INDUSTRIES_DATA.filter((ind) => {
      const matchesTab = selectedSlug === "ALL" || ind.slug === selectedSlug;
      if (!matchesTab) return false;
      if (!query) return true;

      return [
        ind.name,
        ind.badge,
        ind.tagline,
        ...ind.solutionsSummary,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [searchQuery, selectedSlug]);

  return (
    <>
      <SEO
        title="Industries We Serve | Real Estate, Education, Healthcare, Retail, ERP & CRM — Inalgo Technologies"
        description="Industry-specific software, CRM, ERP, mobile apps, and websites by Inalgo Technologies across Real Estate, Education, Healthcare, E-commerce, Retail, Manufacturing, Travel, Hospitality, Finance, Construction, Automobile, and Agencies."
        canonicalUrl="https://inalgotech.vercel.app/industries"
        openGraph={{
          url: "https://inalgotech.vercel.app/industries",
          title: "Industry-Specific Digital Solutions | Inalgo Technologies",
          description:
            "Tailored CRM, ERP, booking systems, POS, and web platforms engineered for 12+ industry verticals.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <main className="industries-page">
        {/* ====================================================================
            HERO SECTION
            ==================================================================== */}
        <section className="ind-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="ind-watermark" aria-hidden="true">
            INDUSTRIES
          </div>

          <div className="container ind-hero-content">
            <span className="ind-pill">
              <span className="ind-dot" aria-hidden="true" />
              <span>12 CORE SECTORS · TAILORED SOFTWARE &amp; CRM</span>
            </span>

            <h1>
              Digital Solutions Built for{" "}
              <span className="text-orange">Your Specific Industry.</span>
            </h1>

            <p className="ind-lead">
              Every sector operates with its own workflows, compliance needs, and
              customer journey. Explore our dedicated solutions across Real
              Estate, Education, Healthcare, Retail, Manufacturing, Automobile,
              and more.
            </p>

            {/* Search Input */}
            <div className="ind-search-wrap">
              <input
                type="search"
                placeholder="Search industry or solution (e.g., Real Estate CRM, School ERP, Hospital, POS...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search industries"
              />
            </div>

            {/* Quick Industry Filter Pills */}
            <div
              className="ind-tabs"
              role="tablist"
              aria-label="Filter industries"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedSlug === "ALL"}
                className={`ind-tab ${selectedSlug === "ALL" ? "active" : ""}`}
                onClick={() => setSelectedSlug("ALL")}
              >
                All Industries ({INDUSTRIES_DATA.length})
              </button>

              {INDUSTRIES_DATA.map((ind) => (
                <button
                  key={ind.slug}
                  type="button"
                  role="tab"
                  aria-selected={selectedSlug === ind.slug}
                  className={`ind-tab ${
                    selectedSlug === ind.slug ? "active" : ""
                  }`}
                  onClick={() => setSelectedSlug(ind.slug)}
                >
                  {ind.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            12 INDUSTRY CARDS GRID
            ==================================================================== */}
        <section className="ind-directory-section">
          <div className="container">
            {filteredIndustries.length > 0 ? (
              <div className="ind-grid">
                {filteredIndustries.map((industry) => (
                  <article key={industry.slug} className="ind-card">
                    <div className="ind-card-top">
                      <span className="ind-badge">{industry.badge}</span>
                      <span className="ind-code">{industry.code}</span>
                    </div>

                    <h2>
                      <Link to={`/industries/${industry.slug}`}>
                        {industry.name}
                      </Link>
                    </h2>

                    <p className="ind-tagline">{industry.tagline}</p>

                    <div className="ind-solutions-box">
                      <span className="ind-sol-label">
                        POSSIBLE DIGITAL SOLUTIONS
                      </span>
                      <div className="ind-sol-chips">
                        {industry.solutionsSummary.map((sol) => (
                          <span key={sol} className="ind-sol-chip">
                            {sol}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="ind-card-footer">
                      <Link
                        to={`/industries/${industry.slug}`}
                        className="ind-detail-btn"
                      >
                        <span>Explore {industry.name} Solutions</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="ind-empty">
                <h3>No matching industry found</h3>
                <p>Try searching with a different keyword or reset filters.</p>
                <button
                  type="button"
                  className="btn-orange-primary"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedSlug("ALL");
                  }}
                >
                  Show All 12 Industries
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ====================================================================
            CONSULTATION CTA
            ==================================================================== */}
        <CTASection
          badge="INDUSTRY CONSULTATION"
          title="Don't See Your Exact"
          titleHighlight="Business Niche Listed?"
          description="We build custom software, CRMs, ERPs, and web/mobile platforms tailored to any industry workflow. Book a free consultation to discuss your requirements."
          buttonText="Get a Free Consultation"
          buttonLink="/get-a-quote"
          secondaryText="Explore All Services"
          secondaryLink="/services"
        />
      </main>
    </>
  );
}

export default Industries;