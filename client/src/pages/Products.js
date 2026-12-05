
import React, { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import CTASection from "../components/CTASection";
import {
  FLAGSHIP_LIVE_PRODUCTS,
  READY_MADE_PRODUCTS,
  CUSTOM_BUILT_PRODUCTS,
} from "./productsCatalog";
import "./Products.css";

const FILTER_TABS = [
  "All Products",
  "Flagship Live Products",
  "Ready-Made Products",
  "Custom-Built Products",
];

function Products() {
  const [activeTab, setActiveTab] = useState("All Products");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter products based on search query
  const filterList = useCallback(
    (list) => {
      const query = searchQuery.trim().toLowerCase();

      if (!query) return list;

      return list.filter((item) =>
        [item.name, item.badge, item.tagline, item.introduction]
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    },
    [searchQuery]
  );

  // Memoized filtered product lists
  const filteredFlagship = useMemo(
    () => filterList(FLAGSHIP_LIVE_PRODUCTS),
    [filterList]
  );

  const filteredReadyMade = useMemo(
    () => filterList(READY_MADE_PRODUCTS),
    [filterList]
  );

  const filteredCustomBuilt = useMemo(
    () => filterList(CUSTOM_BUILT_PRODUCTS),
    [filterList]
  );

  // Determine which product sections should be displayed
  const showFlagship =
    (activeTab === "All Products" ||
      activeTab === "Flagship Live Products") &&
    filteredFlagship.length > 0;

  const showReadyMade =
    (activeTab === "All Products" ||
      activeTab === "Ready-Made Products") &&
    filteredReadyMade.length > 0;

  const showCustomBuilt =
    (activeTab === "All Products" ||
      activeTab === "Custom-Built Products") &&
    filteredCustomBuilt.length > 0;

  const hasAnyResults = showFlagship || showReadyMade || showCustomBuilt;

  return (
    <>
      <SEO
        title="Products | BhaiAI, MILOZA, Ready-Made CRM/ERP & Custom Software — Inalgo Technologies"
        description="Explore Inalgo Technologies' live flagship platforms (BhaiAI, MILOZA, Water Delivery App), ready-made business software (Sales CRM, Lead Management, Inventory, Billing), and custom-built ERP & SaaS products."
        canonicalUrl="https://inalgotech.vercel.app/products"
        openGraph={{
          url: "https://inalgotech.vercel.app/products",
          title: "Products & Software Platforms | Inalgo Technologies",
          description:
            "Ready-to-deploy CRM, Billing, Inventory & Water Delivery software alongside custom-built ERP, SaaS, and AI platforms.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <main className="products-page">
        {/* HERO SECTION */}
        <section className="prod-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />

          <div className="prod-watermark" aria-hidden="true">
            PRODUCTS
          </div>

          <div className="container prod-hero-content">
            <span className="prod-pill">
              <span className="prod-dot" aria-hidden="true" />
              <span>READY-MADE &amp; CUSTOM SOFTWARE ECOSYSTEM</span>
            </span>

            <h1>
              Scalable Software Products{" "}
              <span className="text-orange">
                Built for Real Operations.
              </span>
            </h1>

            <p className="prod-lead">
              Launch immediately with our ready-to-deploy CRM, billing,
              inventory, and delivery platforms—or partner with us to build a
              custom ERP, SaaS, or AI product tailored to your business.
            </p>

            {/* Search Input */}
            <div className="prod-search-wrap">
              <input
                type="search"
                placeholder="Search products (e.g., BhaiAI, MILOZA, Water Delivery, Sales CRM, ERP...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search products"
              />
            </div>

            {/* Filter Tabs */}
            <div
              className="prod-tabs"
              role="tablist"
              aria-label="Product categories"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeTab === tab;

                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`prod-tab ${isActive ? "active" : ""}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* PRODUCT CATALOG SECTIONS */}
        <section className="prod-catalog-section">
          <div className="container">
            {hasAnyResults ? (
              <div className="prod-sections-stack">

                {/* FLAGSHIP LIVE PRODUCTS */}
                {showFlagship && (
                  <div className="prod-group-block">
                    <div className="prod-group-header">
                      <span className="group-eyebrow">
                        FEATURED &amp; LIVE PLATFORMS
                      </span>

                      <h2>Flagship Products &amp; Industry Apps</h2>

                      <p>
                        Production platforms and specialized applications built
                        and deployed by Inalgo Technologies.
                      </p>
                    </div>

                    <div className="prod-grid-2">
                      {filteredFlagship.map((product) => (
                        <article
                          key={product.slug}
                          className="prod-card is-flagship"
                        >
                          <div className="prod-card-top">
                            <span className="prod-badge orange">
                              {product.badge}
                            </span>

                            {product.liveUrl && (
                              <span className="live-indicator">
                                ● LIVE
                              </span>
                            )}
                          </div>

                          <h3>
                            <Link to={`/products/${product.slug}`}>
                              {product.name}
                            </Link>
                          </h3>

                          <p className="prod-tagline">
                            {product.tagline}
                          </p>

                          <p className="prod-desc">
                            {product.introduction}
                          </p>

                          <div className="prod-highlights">
                            {product.keyFeatures.slice(0, 3).map((feat) => (
                              <span key={feat} className="feat-chip">
                                ✓ {feat}
                              </span>
                            ))}
                          </div>

                          <div className="prod-card-actions">
                            <Link
                              to={`/products/${product.slug}`}
                              className="btn-orange-primary"
                            >
                              <span>Explore Product &amp; Demo</span>
                              <span aria-hidden="true">→</span>
                            </Link>

                            {product.liveUrl && (
                              <a
                                href={product.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-glass-secondary"
                              >
                                <span>Live App ↗</span>
                              </a>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {/* READY-MADE PRODUCTS */}
                {showReadyMade && (
                  <div className="prod-group-block">
                    <div className="prod-group-header">
                      <span className="group-eyebrow">
                        01 · FAST DEPLOYMENT
                      </span>

                      <h2>Ready-Made Products</h2>

                      <p>
                        Pre-built, proven business software ready to configure
                        with your branding and launch in days.
                      </p>
                    </div>

                    <div className="prod-grid-3">
                      {filteredReadyMade.map((product, idx) => (
                        <article
                          key={product.slug}
                          className="prod-card"
                        >
                          <div className="prod-card-top">
                            <span className="prod-badge purple">
                              {product.badge}
                            </span>

                            <span className="prod-num">
                              0{idx + 1}
                            </span>
                          </div>

                          <h3>
                            <Link to={`/products/${product.slug}`}>
                              {product.name}
                            </Link>
                          </h3>

                          <p className="prod-desc">
                            {product.tagline}
                          </p>

                          <div className="prod-meta-strip">
                            <span>
                              Setup: {product.dashboardPreview.kpis[0].value}
                            </span>

                            <strong>{product.pricing.starting}</strong>
                          </div>

                          <div className="prod-card-actions">
                            <Link
                              to={`/products/${product.slug}`}
                              className="prod-detail-link"
                            >
                              <span>View Details &amp; Preview</span>
                              <span aria-hidden="true">↗</span>
                            </Link>

                            <Link
                              to={`/products/${product.slug}#book-demo`}
                              className="prod-demo-pill"
                            >
                              Book Demo
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {/* CUSTOM-BUILT PRODUCTS */}
                {showCustomBuilt && (
                  <div className="prod-group-block">
                    <div className="prod-group-header">
                      <span className="group-eyebrow">
                        02 · TAILORED ARCHITECTURE
                      </span>

                      <h2>Custom-Built Products</h2>

                      <p>
                        End-to-end custom software, ERP, and SaaS platforms
                        engineered around your exact operational workflows.
                      </p>
                    </div>

                    <div className="prod-grid-3">
                      {filteredCustomBuilt.map((product, idx) => (
                        <article
                          key={product.slug}
                          className="prod-card"
                        >
                          <div className="prod-card-top">
                            <span className="prod-badge orange">
                              {product.badge}
                            </span>

                            <span className="prod-num">
                              0{idx + 1}
                            </span>
                          </div>

                          <h3>
                            <Link to={`/products/${product.slug}`}>
                              {product.name}
                            </Link>
                          </h3>

                          <p className="prod-desc">
                            {product.tagline}
                          </p>

                          <div className="prod-meta-strip">
                            <span>
                              Timeline: {product.dashboardPreview.kpis[0].value}
                            </span>

                            <strong>{product.pricing.starting}</strong>
                          </div>

                          <div className="prod-card-actions">
                            <Link
                              to={`/products/${product.slug}`}
                              className="prod-detail-link"
                            >
                              <span>View Details &amp; Preview</span>
                              <span aria-hidden="true">↗</span>
                            </Link>

                            <Link
                              to={`/products/${product.slug}#book-demo`}
                              className="prod-demo-pill"
                            >
                              Book Demo
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            ) : (
              <div className="prod-empty">
                <h3>No matching products found</h3>

                <p>
                  Try searching with another keyword or reset filters.
                </p>

                <button
                  type="button"
                  className="btn-orange-primary"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveTab("All Products");
                  }}
                >
                  Show All Products
                </button>
              </div>
            )}
          </div>
        </section>

        {/* BOTTOM CTA */}
        <CTASection
          badge="PRODUCT CONSULTATION"
          title="Want a Live Walkthrough or"
          titleHighlight="Custom Product Build?"
          description="Schedule a personalized demo of BhaiAI, MILOZA, Water Delivery App, or our CRM/ERP suite—or share your custom product idea."
          buttonText="Book a Live Demo"
          buttonLink="/get-a-quote"
          secondaryText="Explore All Services"
          secondaryLink="/services"
        />
      </main>
    </>
  );
}

export default Products;
