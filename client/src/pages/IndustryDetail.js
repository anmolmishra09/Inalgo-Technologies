import React from "react";
import { Link, useParams } from "react-router-dom";
import SEO from "../components/SEO";
import CTASection from "../components/CTASection";
import { INDUSTRIES_BY_SLUG, INDUSTRIES_DATA } from "./industriesCatalog";
import "./IndustryDetail.css";

function IndustryDetail() {
  const { slug } = useParams();
  const industry = INDUSTRIES_BY_SLUG[slug] || INDUSTRIES_DATA[0];

  return (
    <>
      <SEO
        title={`${industry.name} Software, CRM & Digital Solutions | Inalgo Technologies`}
        description={`${industry.tagline} Discover challenges, digital solutions (${industry.solutionsSummary.join(
          ", "
        )}), key features, and business benefits for ${industry.name}.`}
        canonicalUrl={`https://inalgotech.vercel.app/industries/${industry.slug}`}
        openGraph={{
          url: `https://inalgotech.vercel.app/industries/${industry.slug}`,
          title: `${industry.name} Digital Solutions | Inalgo Technologies`,
          description: industry.tagline,
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <main className="industry-detail-page">
        {/* ====================================================================
            HERO / INDUSTRY INTRODUCTION
            ==================================================================== */}
        <section className="ind-det-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="container">
            <nav className="ind-det-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/industries">Industries</Link>
              <span>/</span>
              <span>{industry.name}</span>
            </nav>

            <span className="ind-det-badge">{industry.badge}</span>
            <h1>
              Digital Solutions for{" "}
              <span className="text-orange">{industry.name}</span>
            </h1>
            <p className="ind-det-tagline">{industry.tagline}</p>
            <p className="ind-det-overview">{industry.overview}</p>

            <div className="ind-det-hero-actions">
              <Link
                to={`/get-a-quote?service=${encodeURIComponent(
                  `${industry.name} Software & CRM`
                )}`}
                className="btn-orange-primary"
              >
                <span>Get a Free Consultation</span>
                <span aria-hidden="true">→</span>
              </Link>

              <Link
                to={`/services/${industry.relatedServiceSlug}`}
                className="btn-glass-secondary"
              >
                <span>Explore Core Service</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ====================================================================
            1. INDUSTRY PROBLEMS & 2. TAILORED SOLUTIONS
            ==================================================================== */}
        <section className="ind-det-section">
          <div className="container">
            <div className="ind-det-grid-2">
              {/* Industry Problems */}
              <div className="ind-det-panel problem">
                <span className="ind-det-eyebrow red">
                  01 · INDUSTRY CHALLENGES
                </span>
                <h2>Common {industry.name} Problems</h2>
                <ul className="ind-det-list cross">
                  {industry.problems.map((prob) => (
                    <li key={prob}>{prob}</li>
                  ))}
                </ul>
              </div>

              {/* Digital Solutions */}
              <div className="ind-det-panel solution">
                <span className="ind-det-eyebrow green">
                  02 · INALGO DIGITAL SOLUTIONS
                </span>
                <h2>How We Solve Them</h2>
                <div className="ind-sol-stack">
                  {industry.solutions.map((sol, idx) => (
                    <div key={sol.title} className="ind-sol-item">
                      <span className="sol-step">0{idx + 1}</span>
                      <div>
                        <h3>{sol.title}</h3>
                        <p>{sol.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            3. KEY FEATURES
            ==================================================================== */}
        <section className="ind-det-section">
          <div className="container">
            <div className="ind-det-header">
              <span className="ind-det-eyebrow">03 · KEY FEATURES</span>
              <h2>
                Built-In Capabilities for{" "}
                <span className="text-orange">{industry.name}</span>
              </h2>
            </div>

            <div className="ind-det-grid-3">
              {industry.features.map((feat, idx) => (
                <article key={feat} className="ind-det-card">
                  <span className="ind-feat-num">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p>{feat}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            4. BUSINESS BENEFITS
            ==================================================================== */}
        <section className="ind-det-section">
          <div className="container">
            <div className="ind-det-header">
              <span className="ind-det-eyebrow">04 · BUSINESS BENEFITS</span>
              <h2>
                Measurable Impact for{" "}
                <span className="text-purple-gradient">Your Organization</span>
              </h2>
            </div>

            <div className="ind-det-grid-2">
              {industry.benefits.map((benefit) => (
                <div key={benefit} className="ind-benefit-card">
                  <span className="benefit-check" aria-hidden="true">
                    ✓
                  </span>
                  <p>{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            EXPLORE OTHER INDUSTRIES (INTERNAL SEO LINKS)
            ==================================================================== */}
        <section className="ind-det-section">
          <div className="container">
            <div className="ind-det-header">
              <span className="ind-det-eyebrow">EXPLORE MORE SECTORS</span>
              <h2>Other Industries We Serve</h2>
            </div>

            <div className="other-ind-pills">
              {INDUSTRIES_DATA.filter((item) => item.slug !== industry.slug).map(
                (other) => (
                  <Link
                    key={other.slug}
                    to={`/industries/${other.slug}`}
                    className="other-ind-link"
                  >
                    {other.name} →
                  </Link>
                )
              )}
            </div>
          </div>
        </section>

        {/* ====================================================================
            CTA
            ==================================================================== */}
        <CTASection
          badge={`${industry.name.toUpperCase()} CONSULTATION`}
          title={`Ready to Digitize Your ${industry.name}`}
          titleHighlight="Operations?"
          description={`Schedule a free consultation with our team to get a tailored roadmap, demo, and quote for your ${industry.name.toLowerCase()} business.`}
          buttonText="Request a Free Demo & Quote"
          buttonLink={`/get-a-quote?service=${encodeURIComponent(
            `${industry.name} Solution`
          )}`}
          secondaryText="View All Industries"
          secondaryLink="/industries"
        />
      </main>
    </>
  );
}

export default IndustryDetail;