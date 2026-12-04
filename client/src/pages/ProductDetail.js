import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import SEO from "../components/SEO";
import { PRODUCTS_BY_SLUG, FLAGSHIP_LIVE_PRODUCTS } from "./productsCatalog";
import "./ProductDetail.css";

function ProductDetail() {
  const { slug } = useParams();
  const product = PRODUCTS_BY_SLUG[slug] || FLAGSHIP_LIVE_PRODUCTS[0];

  const [openFaq, setOpenFaq] = useState(0);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoForm, setDemoForm] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    notes: "",
  });

  const handleDemoChange = (e) => {
    const { name, value } = e.target;
    setDemoForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDemoSubmit = (e) => {
    e.preventDefault();
    setDemoSubmitted(true);
  };

  return (
    <>
      <SEO
        title={`${product.name} | ${product.group} — Inalgo Technologies`}
        description={product.tagline}
        canonicalUrl={`https://inalgotech.vercel.app/products/${product.slug}`}
        schemaOrg={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: product.name,
          applicationCategory: "BusinessApplication",
          description: product.introduction,
          url: `https://inalgotech.vercel.app/products/${product.slug}`,
        }}
      />

      <main className="product-detail-page">
        {/* ====================================================================
            1. PRODUCT INTRODUCTION (HERO)
            ==================================================================== */}
        <section className="pd-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="container">
            <nav className="pd-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/products">Products</Link>
              <span>/</span>
              <span>{product.name}</span>
            </nav>

            <span className="pd-badge">{product.badge}</span>
            <h1>{product.name}</h1>
            <p className="pd-tagline">{product.tagline}</p>
            <p className="pd-intro-copy">{product.introduction}</p>

            <div className="pd-hero-actions">
              <a href="#book-demo" className="btn-orange-primary">
                <span>Book a Free Demo</span>
                <span aria-hidden="true">→</span>
              </a>

              {product.liveUrl && (
                <a
                  href={product.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass-secondary"
                >
                  <span>Launch Live Product ↗</span>
                </a>
              )}
            </div>
          </div>
        </section>

        {/* ====================================================================
            2. KEY FEATURES
            ==================================================================== */}
        <section className="pd-section">
          <div className="container">
            <div className="pd-sec-header">
              <span className="pd-eyebrow">02 · KEY FEATURES</span>
              <h2>
                Everything packed inside{" "}
                <span className="text-orange">{product.name}</span>
              </h2>
            </div>

            <div className="pd-grid-3">
              {product.keyFeatures.map((feat, idx) => (
                <article key={feat} className="pd-glass-card">
                  <span className="pd-card-num">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p>{feat}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            3. PROBLEMS IT SOLVES & 4. BENEFITS
            ==================================================================== */}
        <section className="pd-section">
          <div className="container">
            <div className="pd-grid-2">
              {/* 3. Problems It Solves */}
              <div className="pd-panel problem-panel">
                <span className="pd-eyebrow red">03 · PROBLEMS IT SOLVES</span>
                <h2>Bottlenecks Eliminated</h2>
                <ul className="pd-check-list cross">
                  {product.problemsSolved.map((prob) => (
                    <li key={prob}>{prob}</li>
                  ))}
                </ul>
              </div>

              {/* 4. Benefits */}
              <div className="pd-panel benefit-panel">
                <span className="pd-eyebrow green">04 · BUSINESS BENEFITS</span>
                <h2>Measurable Outcomes</h2>
                <ul className="pd-check-list check">
                  {product.benefits.map((ben) => (
                    <li key={ben}>{ben}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            5. DASHBOARD PREVIEW
            ==================================================================== */}
        <section className="pd-section">
          <div className="container">
            <div className="pd-sec-header text-center">
              <span className="pd-eyebrow">05 · DASHBOARD PREVIEW</span>
              <h2>
                Clean, intuitive{" "}
                <span className="text-purple-gradient">control workspace.</span>
              </h2>
            </div>

            <div className="dashboard-mockup">
              <div className="dm-topbar">
                <span className="dm-dot r" />
                <span className="dm-dot y" />
                <span className="dm-dot g" />
                <span className="dm-url">
                  {product.dashboardPreview.windowTitle}
                </span>
              </div>

              <div className="dm-body">
                <div className="dm-head-row">
                  <h3>{product.dashboardPreview.headline}</h3>
                  <span className="dm-live-tag">● REAL-TIME SYNC</span>
                </div>

                <div className="dm-kpis">
                  {product.dashboardPreview.kpis.map((kpi) => (
                    <div key={kpi.label} className="dm-kpi-box">
                      <span>{kpi.label}</span>
                      <strong>{kpi.value}</strong>
                      <small>{kpi.trend}</small>
                    </div>
                  ))}
                </div>

                <div className="dm-modules">
                  {product.dashboardPreview.modules.map((mod) => (
                    <div key={mod} className="dm-module-pill">
                      ✓ {mod}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            6. HOW IT WORKS
            ==================================================================== */}
        <section className="pd-section">
          <div className="container">
            <div className="pd-sec-header text-center">
              <span className="pd-eyebrow">06 · HOW IT WORKS</span>
              <h2>
                Simple 4-step{" "}
                <span className="text-orange">onboarding &amp; launch.</span>
              </h2>
            </div>

            <div className="pd-grid-4">
              {product.howItWorks.map((step) => (
                <article key={step.step} className="pd-glass-card">
                  <span className="pd-step-tag">STEP {step.step}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            7. PRICING / REQUEST PRICING
            ==================================================================== */}
        <section className="pd-section">
          <div className="container">
            <div className="pd-pricing-banner">
              <div>
                <span className="pd-eyebrow">07 · PRICING &amp; LICENSING</span>
                <h2>
                  Starting at{" "}
                  <span className="text-orange">{product.pricing.starting}</span>
                </h2>
                <p>{product.pricing.note}</p>
              </div>

              <div className="pd-pricing-actions">
                <a href="#book-demo" className="btn-orange-primary">
                  <span>Request Custom Pricing</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            8. FAQs
            ==================================================================== */}
        <section className="pd-section">
          <div className="container pd-faq-wrap">
            <div className="pd-sec-header text-center">
              <span className="pd-eyebrow">08 · PRODUCT FAQs</span>
              <h2>Frequently Asked Questions</h2>
            </div>

            <div className="pd-faq-list">
              {product.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`pd-faq-item ${isOpen ? "open" : ""}`}
                  >
                    <button
                      type="button"
                      className="pd-faq-q"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{item.q}</span>
                      <span>{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && (
                      <div className="pd-faq-a">
                        <p>{item.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ====================================================================
            9. BOOK A DEMO
            ==================================================================== */}
        <section id="book-demo" className="pd-section pd-demo-section">
          <div className="container">
            <div className="pd-demo-box">
              <div className="pd-demo-info">
                <span className="pd-eyebrow">09 · BOOK A DEMO</span>
                <h2>
                  See <span className="text-orange">{product.name}</span> in
                  Action.
                </h2>
                <p>
                  Schedule a live 1-on-1 walkthrough with our product specialist.
                  We’ll show you how {product.name} works and discuss custom
                  features for your business.
                </p>
                <ul className="pd-demo-perks">
                  <li>✓ Live screen-share product walkthrough</li>
                  <li>✓ Custom workflow &amp; integration Q&amp;A</li>
                  <li>✓ Transparent pricing &amp; timeline estimate</li>
                </ul>
              </div>

              <div className="pd-demo-form-card">
                {demoSubmitted ? (
                  <div className="pd-demo-success">
                    <div className="success-circle">✓</div>
                    <h3>Demo Request Confirmed!</h3>
                    <p>
                      Thank you, <strong>{demoForm.name}</strong>. Our product
                      team will contact you shortly on{" "}
                      <strong>{demoForm.phone}</strong> to schedule your{" "}
                      <strong>{product.name}</strong> demo.
                    </p>
                    <button
                      type="button"
                      className="btn-glass-secondary"
                      onClick={() => setDemoSubmitted(false)}
                    >
                      Book Another Demo
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleDemoSubmit} className="pd-demo-form">
                    <div className="pd-field">
                      <label htmlFor="demo-name">Your Name *</label>
                      <input
                        id="demo-name"
                        name="name"
                        type="text"
                        required
                        value={demoForm.name}
                        onChange={handleDemoChange}
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div className="pd-field-row">
                      <div className="pd-field">
                        <label htmlFor="demo-phone">Phone / WhatsApp *</label>
                        <input
                          id="demo-phone"
                          name="phone"
                          type="tel"
                          required
                          value={demoForm.phone}
                          onChange={handleDemoChange}
                          placeholder="+91 98765 43210"
                        />
                      </div>

                      <div className="pd-field">
                        <label htmlFor="demo-email">Work Email</label>
                        <input
                          id="demo-email"
                          name="email"
                          type="email"
                          value={demoForm.email}
                          onChange={handleDemoChange}
                          placeholder="you@company.com"
                        />
                      </div>
                    </div>

                    <div className="pd-field">
                      <label htmlFor="demo-company">Business / Company Name</label>
                      <input
                        id="demo-company"
                        name="company"
                        type="text"
                        value={demoForm.company}
                        onChange={handleDemoChange}
                        placeholder="Your company or startup name"
                      />
                    </div>

                    <div className="pd-field">
                      <label htmlFor="demo-notes">Requirements (Optional)</label>
                      <textarea
                        id="demo-notes"
                        name="notes"
                        rows="3"
                        value={demoForm.notes}
                        onChange={handleDemoChange}
                        placeholder={`Tell us what you'd like to see in ${product.name}...`}
                      />
                    </div>

                    <button type="submit" className="btn-orange-primary full">
                      <span>Schedule Free Demo</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default ProductDetail;