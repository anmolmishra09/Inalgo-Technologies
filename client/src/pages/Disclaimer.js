import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import "./Disclaimer.css";

const DISCLAIMER_SECTIONS = [
  { id: "general-info", label: "1. General Information" },
  { id: "no-professional-advice", label: "2. No Legal or Financial Advice" },
  { id: "pricing-estimates", label: "3. Pricing & Timeline Estimates" },
  { id: "marketing-seo-results", label: "4. SEO & Marketing Outcomes" },
  { id: "ai-tools-disclaimer", label: "5. AI Agents & Automated Outputs" },
  { id: "external-links", label: "6. Third-Party Links & Integrations" },
  { id: "accuracy-availability", label: "7. Accuracy & Availability" },
  { id: "limitation-liability", label: "8. Limitation of Liability" },
  { id: "contact-disclaimer", label: "9. Contact Information" },
];

function Disclaimer() {
  return (
    <>
      <SEO
        title="Disclaimer | Inalgo Technologies"
        description="Read the official Disclaimer for Inalgo Technologies Private Limited regarding website information, pricing estimates, SEO/marketing outcomes, AI assistants, and third-party integrations."
        canonicalUrl="https://inalgotech.vercel.app/disclaimer"
        openGraph={{
          url: "https://inalgotech.vercel.app/disclaimer",
          title: "Disclaimer | Inalgo Technologies",
          description:
            "Important legal disclosures covering website content, project estimates, AI outputs, and external links on Inalgo Technologies.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        twitter={{
          url: "https://inalgotech.vercel.app/disclaimer",
          title: "Disclaimer | Inalgo Technologies",
          description:
            "Important legal disclosures covering website content, project estimates, AI outputs, and external links on Inalgo Technologies.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <main className="disclaimer-page">
        {/* ====================================================================
            HERO SECTION
            ==================================================================== */}
        <section className="disclaimer-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="disclaimer-watermark" aria-hidden="true">
            DISCLAIMER
          </div>

          <div className="disclaimer-container-inner">
            <span className="disclaimer-pill">
              <span className="disclaimer-dot" aria-hidden="true" />
              <span>LEGAL NOTICE &amp; TRANSPARENCY</span>
            </span>

            <h1>
              Legal <span className="text-orange">Disclaimer</span>
            </h1>

            <p className="lead">
              Last updated: December 2026 · Important disclosures regarding our
              website content, project estimates, AI tools, and external links.
            </p>
          </div>
        </section>

        {/* ====================================================================
            CONTENT & QUICK NAVIGATION
            ==================================================================== */}
        <section className="disclaimer-content">
          <div className="disclaimer-container-inner">
            <div className="disclaimer-layout">
              {/* Sticky Quick-Jump Sidebar */}
              <aside
                className="disclaimer-toc"
                aria-label="Disclaimer sections"
              >
                <span className="toc-eyebrow">ON THIS PAGE</span>
                <nav className="toc-links">
                  {DISCLAIMER_SECTIONS.map((sec) => (
                    <a key={sec.id} href={`#${sec.id}`}>
                      {sec.label}
                    </a>
                  ))}
                </nav>
              </aside>

              {/* Main Disclaimer Document */}
              <div className="disclaimer-document">
                <article id="general-info" className="disclaimer-section">
                  <h2>1. General Information</h2>
                  <p>
                    The information provided by{" "}
                    <strong>Inalgo Technologies Private Limited</strong>{" "}
                    (&ldquo;Inalgo,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo;
                    or &ldquo;us&rdquo;) on{" "}
                    <strong>inalgotech.vercel.app</strong> and across our
                    associated web portals is published in good faith for
                    general informational and business overview purposes only.
                  </p>
                  <p>
                    While we strive to keep all service descriptions, technical
                    guides, and product previews accurate and up to date, we make
                    no representation or warranty of any kind, express or implied,
                    regarding the completeness, reliability, or suitability of
                    general website content for a specific commercial purpose
                    without a formal project evaluation.
                  </p>
                </article>

                <article
                  id="no-professional-advice"
                  className="disclaimer-section"
                >
                  <h2>2. No Legal, Tax, or Financial Advice</h2>
                  <p>
                    Articles, blog insights, software descriptions (such as
                    billing, accounting, or finance dashboards), and technical
                    recommendations published on this site do not constitute
                    formal legal, tax, accounting, or financial advice. Clients
                    should consult qualified legal or chartered professionals
                    for regulatory and tax compliance matters specific to their
                    jurisdiction.
                  </p>
                </article>

                <article id="pricing-estimates" className="disclaimer-section">
                  <h2>3. Pricing &amp; Timeline Estimates</h2>
                  <p>
                    All package rates, starting prices, and delivery timelines
                    displayed on our <Link to="/pricing">Pricing page</Link> or
                    generated through our requirement planner are indicative
                    starting benchmarks:
                  </p>
                  <ul>
                    <li>
                      Final project pricing and delivery schedules depend on
                      confirmed feature scope, design complexity, data
                      migration needs, and third-party API integrations.
                    </li>
                    <li>
                      Binding commercial terms are established solely through a
                      written project proposal or service agreement issued by
                      Inalgo Technologies.
                    </li>
                  </ul>
                </article>

                <article
                  id="marketing-seo-results"
                  className="disclaimer-section"
                >
                  <h2>4. SEO &amp; Digital Marketing Outcomes</h2>
                  <p>
                    Search engine rankings, organic traffic growth, ad click-through
                    rates, and lead conversion volumes depend on numerous external
                    factors beyond any agency&apos;s direct control—including
                    search engine algorithm updates, market competition, ad
                    budgets, and seasonal demand.
                  </p>
                  <p>
                    Accordingly, Inalgo Technologies follows ethical, white-hat
                    SEO and performance marketing practices but does not
                    guarantee fixed search engine positions (such as a #1 Google
                    ranking) or specific revenue figures.
                  </p>
                </article>

                <article
                  id="ai-tools-disclaimer"
                  className="disclaimer-section"
                >
                  <h2>5. AI Agents &amp; Automated Outputs</h2>
                  <p>
                    Our interactive AI assistant (available via{" "}
                    <Link to="/agent">/agent</Link>) and AI products (such as{" "}
                    <strong>BhaiAI</strong>) use generative AI models to
                    assist visitors with inquiries, product guidance, and
                    workflow automation:
                  </p>
                  <ul>
                    <li>
                      AI-generated responses are provided for convenience and
                      initial guidance and may occasionally contain
                      inaccuracies or outdated details.
                    </li>
                    <li>
                      Always verify final project quotes, technical
                      specifications, and contractual terms directly with an
                      Inalgo representative before making business decisions.
                    </li>
                  </ul>
                </article>

                <article id="external-links" className="disclaimer-section">
                  <h2>6. Third-Party Links &amp; Integrations</h2>
                  <p>
                    Our website contains links to external deployments, social
                    profiles, and third-party tools (including Google, WhatsApp,
                    payment gateways, and live project showcases). We do not
                    control or endorse the content, uptime, or privacy practices
                    of external third-party websites.
                  </p>
                </article>

                <article
                  id="accuracy-availability"
                  className="disclaimer-section"
                >
                  <h2>7. Website Accuracy &amp; Availability</h2>
                  <p>
                    We reserve the right to modify, update, or discontinue any
                    section, product feature, pricing tier, or resource on this
                    website at any time without prior notice. We are not liable
                    if the website or any demo environment is temporarily
                    unavailable due to maintenance or cloud provider outages.
                  </p>
                </article>

                <article
                  id="limitation-liability"
                  className="disclaimer-section"
                >
                  <h2>8. Limitation of Liability</h2>
                  <p>
                    Under no circumstances shall Inalgo Technologies Private
                    Limited, its founders, employees, or partners be liable for
                    any direct, indirect, incidental, or consequential loss or
                    damage incurred as a result of using this website or relying
                    on general information published herein. Your use of the
                    website is strictly at your own discretion.
                  </p>
                </article>

                <article
                  id="contact-disclaimer"
                  className="disclaimer-section"
                >
                  <h2>9. Contact Information</h2>
                  <p>
                    If you require clarification regarding anything in this
                    Disclaimer, please contact us directly:
                  </p>
                  <div className="disclaimer-contact-card">
                    <p>
                      <strong>Company:</strong> Inalgo Technologies Private
                      Limited
                    </p>
                    <p>
                      <strong>Email:</strong>{" "}
                      <a href="mailto:inaialgo@gmail.com">inaialgo@gmail.com</a>
                    </p>
                    <p>
                      <strong>WhatsApp:</strong>{" "}
                      <a
                        href="https://wa.me/918787222966"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        +91 87872 22966
                      </a>
                    </p>
                    <p>
                      <strong>Related Policies:</strong>{" "}
                      <Link to="/privacy-policy">Privacy Policy</Link> ·{" "}
                      <Link to="/terms">Terms &amp; Conditions</Link> ·{" "}
                      <Link to="/refund-policy">Refund Policy</Link>
                    </p>
                  </div>
                </article>

                <div className="disclaimer-acknowledgment">
                  <p>
                    <strong>
                      By continuing to browse and use this website, you
                      acknowledge and accept the terms of this Disclaimer.
                    </strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Disclaimer;