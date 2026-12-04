import React from "react";
import { Link, useParams } from "react-router-dom";
import SEO from "../components/SEO";
import { ALL_SERVICE_DETAILS } from "./servicesCatalog";
import "./ServiceDetail.css";

function ServiceDetail() {
  const { slug } = useParams();

  const service =
    ALL_SERVICE_DETAILS[slug] || ALL_SERVICE_DETAILS["website-development"];

  return (
    <>
      <SEO
        title={`${service.title} | ${service.categoryTitle} — Inalgo Technologies`}
        description={service.subtitle}
        canonicalUrl={`https://inalgotech.vercel.app/services/${service.slug}`}
        openGraph={{
          url: `https://inalgotech.vercel.app/services/${service.slug}`,
          title: `${service.title} | Inalgo Technologies`,
          description: service.subtitle,
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        twitter={{
          url: `https://inalgotech.vercel.app/services/${service.slug}`,
          title: `${service.title} | Inalgo Technologies`,
          description: service.subtitle,
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        schemaOrg={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          serviceType: service.categoryTitle,
          description: service.overview,
          url: `https://inalgotech.vercel.app/services/${service.slug}`,
          provider: {
            "@type": "Organization",
            name: "Inalgo Technologies Private Limited",
          },
        }}
      />

      <main className="service-detail-page">
        {/* HERO */}
        <section className="service-hero">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/services">Services</Link>
            <span>/</span>
            <span>{service.title}</span>
          </nav>

          <h1 className="service-title">{service.title}</h1>
          <p className="service-subtitle">{service.subtitle}</p>
        </section>

        {/* OVERVIEW */}
        <section className="service-overview">
          <div className="overview-content">
            <h2>
              Tailored {service.title} Built for{" "}
              <span style={{ color: "#ff7829" }}>Measurable Growth</span>
            </h2>
            <p>{service.overview}</p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "14px",
                marginTop: "28px",
              }}
            >
              <Link
                to={`/get-a-quote?service=${encodeURIComponent(service.title)}`}
                className="btn-primary"
              >
                <span>Get a Free Consultation</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link to="/services" className="btn-secondary">
                <span>All Services</span>
              </Link>
            </div>
          </div>

          <div className="overview-image">
            <div className="image-placeholder" aria-hidden="true">
              <svg
                width="96"
                height="96"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5Z" />
                <path d="m2 17 10 5 10-5" />
                <path d="m2 12 10 5 10-5" />
              </svg>
            </div>
          </div>
        </section>

        {/* KEY DELIVERABLES */}
        <section className="service-features">
          <h2>What You Get With {service.title}</h2>
          <div className="features-grid">
            {service.deliverables.map((item, idx) => (
              <article key={item.title} className="feature-card">
                <div className="feature-icon">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* TECHNOLOGIES & STACK */}
        <section className="service-technologies">
          <h2>Technologies &amp; Tools We Use</h2>
          <div className="tech-grid">
            {service.technologies.map((tech) => (
              <div key={tech} className="tech-item">
                <span className="tech-name">{tech}</span>
              </div>
            ))}
          </div>
        </section>

        {/* WORKING PROCESS */}
        <section className="service-process">
          <h2>Our {service.title} Process</h2>
          <div className="process-steps">
            {service.process.map((step) => (
              <article key={step.step} className="process-step">
                <div className="step-number">{step.step}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* RELATED SERVICES IN THIS CATEGORY (INTERNAL SEO LINKING) */}
        {service.relatedServices?.length > 0 && (
          <section className="service-technologies">
            <h2>More in {service.categoryTitle}</h2>
            <div className="tech-grid">
              {service.relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="tech-item"
                  style={{ textDecoration: "none" }}
                >
                  <span className="tech-name">{rel.name} →</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CTA BANNER */}
        <section className="service-cta">
          <div className="cta-content">
            <h2>Ready to Start Your {service.title} Project?</h2>
            <p>
              Typical Timeline: <strong>{service.timeline}</strong> ·
              Starting Investment: <strong>{service.startingPrice}</strong>.
              Request a free consultation and custom quote today.
            </p>
            <div className="cta-buttons">
              <Link
                to={`/get-a-quote?service=${encodeURIComponent(service.title)}`}
                className="btn-primary"
              >
                <span>Request a Custom Quote</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link to="/contact" className="btn-secondary">
                <span>Contact Our Team</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default ServiceDetail;