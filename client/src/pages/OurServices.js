import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import FAQ from "../components/FAQ";
import CTASection from "../components/CTASection";
import { SERVICE_CATEGORIES, slugifyService } from "./servicesCatalog";
import "./OurServices.css";

function OurServices() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const totalServiceCount = useMemo(
    () =>
      SERVICE_CATEGORIES.reduce(
        (total, category) => total + category.services.length,
        0
      ),
    []
  );

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return SERVICE_CATEGORIES.filter(
      (cat) => activeCategory === "ALL" || cat.id === activeCategory
    )
      .map((cat) => {
        if (!query) return cat;

        const matchesCategoryTitle =
          cat.title.toLowerCase().includes(query) ||
          cat.tagline.toLowerCase().includes(query);

        const matchingServices = matchesCategoryTitle
          ? cat.services
          : cat.services.filter((srv) => srv.toLowerCase().includes(query));

        return {
          ...cat,
          services: matchingServices,
        };
      })
      .filter((cat) => cat.services.length > 0);
  }, [activeCategory, searchQuery]);

  return (
    <>
      <SEO
        title="Our Services | Website, Software, CRM, Mobile Apps & Digital Marketing — Inalgo Technologies"
        description="Explore all 55+ digital services by Inalgo Technologies across Website Development, Custom Software, CRM Systems, Mobile Apps, Digital Marketing, UI/UX Design, and Business Automation."
        canonicalUrl="https://inalgotech.vercel.app/services"
        openGraph={{
          url: "https://inalgotech.vercel.app/services",
          title:
            "Our Services | Inalgo Technologies — Full-Service Digital & Software Partner",
          description:
            "Custom websites, ERP/CRM software, Android & iOS apps, SEO, paid ads, UI/UX branding, and WhatsApp/API automation tailored to your business.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        twitter={{
          url: "https://inalgotech.vercel.app/services",
          title: "Our Services | Inalgo Technologies",
          description:
            "Custom websites, ERP/CRM software, Android & iOS apps, SEO, paid ads, UI/UX branding, and WhatsApp/API automation.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        schemaOrg={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Inalgo Technologies Digital & Software Services",
          numberOfItems: totalServiceCount,
          itemListElement: SERVICE_CATEGORIES.map((cat, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: cat.title,
            url: `https://inalgotech.vercel.app/services/${cat.categorySlug}`,
          })),
        }}
      />

      <main className="our-services-page">
        {/* ====================================================================
            HERO SECTION
            ==================================================================== */}
        <section className="os-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="os-watermark" aria-hidden="true">
            SERVICES
          </div>

          <div className="container os-hero-content">
            <span className="os-pill">
              <span className="os-dot" aria-hidden="true" />
              <span>7 CORE DIVISIONS · {totalServiceCount}+ SPECIALIZED SERVICES</span>
            </span>

            <h1>
              Complete Digital &amp; Software{" "}
              <span className="text-orange">Services Directory.</span>
            </h1>

            <p className="os-lead">
              Everything your business needs to launch, automate, and scale—from
              custom websites, ERP/CRM software, and mobile apps to SEO,
              performance marketing, and WhatsApp API integrations.
            </p>

            {/* Search & Quick Filter Bar */}
            <div className="os-search-wrapper">
              <div className="os-search-box">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  type="search"
                  placeholder="Search any service (e.g., E-commerce, Real Estate CRM, SEO, WhatsApp API...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search services"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="os-clear-btn"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>

            {/* Category A–G Filter Tabs */}
            <div
              className="os-category-tabs"
              role="tablist"
              aria-label="Service categories"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "ALL"}
                className={`os-tab ${activeCategory === "ALL" ? "active" : ""}`}
                onClick={() => setActiveCategory("ALL")}
              >
                All Categories ({SERVICE_CATEGORIES.length})
              </button>

              {SERVICE_CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`os-tab ${isSelected ? "active" : ""}`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    <span className="tab-code">{cat.code}.</span>
                    <span>{cat.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ====================================================================
            CATEGORIES DIRECTORY (A THROUGH G)
            ==================================================================== */}
        <section className="os-directory-section">
          <div className="container">
            {filteredCategories.length > 0 ? (
              <div className="os-categories-stack">
                {filteredCategories.map((category) => (
                  <section
                    key={category.id}
                    id={category.id}
                    className="os-category-block"
                    aria-labelledby={`cat-heading-${category.id}`}
                  >
                    {/* Category Header Banner */}
                    <div className="os-category-header">
                      <div className="os-cat-title-group">
                        <span className="os-cat-badge">
                          CATEGORY {category.code}
                        </span>
                        <div>
                          <h2 id={`cat-heading-${category.id}`}>
                            {category.code}. {category.title}
                          </h2>
                          <p>{category.tagline}</p>
                        </div>
                      </div>

                      <div className="os-cat-actions">
                        <Link
                          to={`/services/${category.categorySlug}`}
                          className="os-cat-detail-link"
                        >
                          <span>Explore {category.shortTitle} Overview</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </div>

                    {/* Individual Service Cards Grid */}
                    <div className="os-services-grid">
                      {category.services.map((serviceName, index) => {
                        const slug = slugifyService(serviceName);

                        return (
                          <article key={slug} className="os-service-card">
                            <div className="os-card-top">
                              <span className="os-card-index">
                                {category.code}
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span className="os-seo-badge">SEO Page</span>
                            </div>

                            <h3>
                              <Link to={`/services/${slug}`}>
                                {serviceName}
                              </Link>
                            </h3>

                            <p>
                              Custom-engineered{" "}
                              <strong>{serviceName.toLowerCase()}</strong>{" "}
                              tailored to your workflow, budget, and growth
                              goals.
                            </p>

                            <div className="os-card-footer">
                              <Link
                                to={`/services/${slug}`}
                                className="os-detail-btn"
                              >
                                <span>Service Details</span>
                                <span aria-hidden="true">↗</span>
                              </Link>

                              <Link
                                to={`/get-a-quote?service=${encodeURIComponent(
                                  serviceName
                                )}`}
                                className="os-quote-link"
                              >
                                Get Quote
                              </Link>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <div className="os-empty-state">
                <h3>No matching services found</h3>
                <p>
                  Try searching with a different keyword or reset your category
                  filter.
                </p>
                <button
                  type="button"
                  className="os-reset-btn"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("ALL");
                  }}
                >
                  Show All Services
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ====================================================================
            FAQ & FINAL CONSULTATION CTA
            ==================================================================== */}
        <FAQ />

        <CTASection
          badge="CUSTOM SOLUTIONS"
          title="Need Multiple Services or a"
          titleHighlight="Custom Package?"
          description="Combine web development, custom CRM/ERP software, mobile apps, and digital marketing into one unified growth roadmap."
          buttonText="Get a Free Consultation"
          buttonLink="/get-a-quote"
          secondaryText="View Our Portfolio"
          secondaryLink="/portfolio"
        />
      </main>
    </>
  );
}

export default OurServices;