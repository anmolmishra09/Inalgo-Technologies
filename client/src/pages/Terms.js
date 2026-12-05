import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import "./Terms.css";

const TERMS_SECTIONS = [
  { id: "acceptance", label: "1. Acceptance of Terms" },
  { id: "services-scope", label: "2. Scope of Services" },
  { id: "proposals-payments", label: "3. Proposals, Billing & Payments" },
  { id: "client-responsibilities", label: "4. Client Responsibilities" },
  { id: "intellectual-property", label: "5. Intellectual Property Rights" },
  { id: "revisions-delivery", label: "6. Revisions & Project Delivery" },
  { id: "third-party-costs", label: "7. Third-Party Services & Hosting" },
  { id: "confidentiality", label: "8. Confidentiality" },
  { id: "support-warranty", label: "9. Support & Maintenance" },
  { id: "limitation-liability", label: "10. Limitation of Liability" },
  { id: "termination", label: "11. Termination & Cancellation" },
  { id: "governing-law", label: "12. Governing Law & Disputes" },
  { id: "contact-terms", label: "13. Contact Information" },
];

function Terms() {
  return (
    <>
      <SEO
        title="Terms & Conditions | Inalgo Technologies"
        description="Read the Terms & Conditions governing the use of Inalgo Technologies Private Limited's website, software products, custom development, CRM systems, and digital marketing services."
        canonicalUrl="https://inalgotech.vercel.app/terms"
        openGraph={{
          url: "https://inalgotech.vercel.app/terms",
          title: "Terms & Conditions | Inalgo Technologies",
          description:
            "Terms of service, project milestones, intellectual property ownership, and client policies for Inalgo Technologies.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        twitter={{
          url: "https://inalgotech.vercel.app/terms",
          title: "Terms & Conditions | Inalgo Technologies",
          description:
            "Terms of service, project milestones, intellectual property ownership, and client policies for Inalgo Technologies.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <main className="terms-page">
        {/* ====================================================================
            HERO SECTION
            ==================================================================== */}
        <section className="terms-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="terms-watermark" aria-hidden="true">
            TERMS
          </div>

          <div className="terms-container-inner">
            <span className="terms-pill">
              <span className="terms-dot" aria-hidden="true" />
              <span>SERVICE AGREEMENT &amp; USAGE POLICIES</span>
            </span>

            <h1>
              Terms &amp; <span className="text-orange">Conditions</span>
            </h1>

            <p className="lead">
              Last updated: December 2026 · Clear terms governing our website,
              software platforms, and client project engagements.
            </p>
          </div>
        </section>

        {/* ====================================================================
            CONTENT & QUICK NAVIGATION
            ==================================================================== */}
        <section className="terms-content">
          <div className="terms-container-inner">
            <div className="terms-layout">
              {/* Sticky Quick-Jump Sidebar */}
              <aside className="terms-toc" aria-label="Terms sections">
                <span className="toc-eyebrow">ON THIS PAGE</span>
                <nav className="toc-links">
                  {TERMS_SECTIONS.map((sec) => (
                    <a key={sec.id} href={`#${sec.id}`}>
                      {sec.label}
                    </a>
                  ))}
                </nav>
              </aside>

              {/* Main Terms Document */}
              <div className="terms-document">
                <article id="acceptance" className="terms-section">
                  <h2>1. Acceptance of Terms</h2>
                  <p>
                    Welcome to{" "}
                    <strong>Inalgo Technologies Private Limited</strong>{" "}
                    (&ldquo;Inalgo,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo;
                    or &ldquo;us&rdquo;). By accessing{" "}
                    <strong>inalgotech.vercel.app</strong>, using our software
                    products (including BhaiAI, MILOZA, and SaaS/CRM tools), or
                    engaging us for development and marketing services, you agree
                    to be bound by these Terms &amp; Conditions.
                  </p>
                  <p>
                    If you are entering into these terms on behalf of a
                    company or legal entity, you represent that you have the
                    authority to bind that organization.
                  </p>
                </article>

                <article id="services-scope" className="terms-section">
                  <h2>2. Scope of Services</h2>
                  <p>
                    Inalgo Technologies provides custom website development,
                    enterprise and business software, CRM systems, mobile
                    applications, AI agent integrations, UI/UX design, and
                    digital marketing services.
                  </p>
                  <ul>
                    <li>
                      Exact deliverables, milestones, timelines, and technical
                      specifications for each client project are defined in the
                      approved written proposal or quotation.
                    </li>
                    <li>
                      Any feature requests or scope changes added after project
                      sign-off may require a revised timeline and supplemental
                      estimate.
                    </li>
                    <li>
                      Suggested prices listed on our{" "}
                      <Link to="/pricing">Pricing page</Link> serve as starting
                      benchmarks and are finalized based on project scope.
                    </li>
                  </ul>
                </article>

                <article id="proposals-payments" className="terms-section">
                  <h2>3. Proposals, Billing &amp; Payments</h2>
                  <p>
                    We follow transparent, milestone-based billing so clients
                    retain full visibility throughout development:
                  </p>
                  <ul>
                    <li>
                      <strong>Project Kickoff:</strong> Work begins upon written
                      confirmation of scope and receipt of the agreed initial
                      milestone deposit.
                    </li>
                    <li>
                      <strong>Milestone Installments:</strong> Remaining payments
                      are scheduled against clear progress stages (such as UI/UX
                      approval, staging preview, and final deployment).
                    </li>
                    <li>
                      <strong>Monthly Subscriptions:</strong> Digital marketing,
                      SEO, and ongoing maintenance retainers are billed monthly
                      in advance unless otherwise agreed in writing.
                    </li>
                    <li>
                      <strong>Taxes:</strong> Applicable statutory taxes (such
                      as GST, where applicable) are itemized clearly on invoices.
                    </li>
                  </ul>
                </article>

                <article id="client-responsibilities" className="terms-section">
                  <h2>4. Client Responsibilities</h2>
                  <p>
                    Timely delivery relies on smooth collaboration. The client
                    agrees to:
                  </p>
                  <ul>
                    <li>
                      Provide accurate business information, brand assets
                      (logos, text, product details), and feedback within
                      agreed review windows.
                    </li>
                    <li>
                      Ensure that all text, images, trademarks, and data
                      supplied to Inalgo do not infringe third-party copyrights
                      or applicable laws.
                    </li>
                    <li>
                      Designate a primary point of contact for milestone
                      approvals and communication.
                    </li>
                  </ul>
                </article>

                <article id="intellectual-property" className="terms-section">
                  <h2>5. Intellectual Property Rights</h2>
                  <ul>
                    <li>
                      <strong>Client Deliverables:</strong> Upon receipt of full
                      and final payment for a custom project, the client receives
                      full ownership rights to the custom-built website,
                      application source code, and project-specific deliverables.
                    </li>
                    <li>
                      <strong>Inalgo Proprietary Tools:</strong> Pre-existing
                      frameworks, internal libraries, boilerplate modules, and
                      ready-made SaaS platforms (such as BhaiAI or MILOZA core
                      engines) remain the intellectual property of Inalgo
                      Technologies, licensed to the client per the agreed plan.
                    </li>
                    <li>
                      <strong>Portfolio Showcase:</strong> Unless restricted by a
                      signed Non-Disclosure Agreement (NDA), Inalgo reserves the
                      right to display completed public projects in our
                      portfolio.
                    </li>
                  </ul>
                </article>

                <article id="revisions-delivery" className="terms-section">
                  <h2>6. Revisions &amp; Project Delivery</h2>
                  <p>
                    We share live staging previews during UI/UX design and
                    development sprints so adjustments can be made early:
                  </p>
                  <ul>
                    <li>
                      Each package includes reasonable design and functional
                      revisions within the approved scope prior to final
                      production launch.
                    </li>
                    <li>
                      Delays in client feedback or content submission may shift
                      the final delivery date proportionally.
                    </li>
                    <li>
                      Final deployment includes handover of admin credentials,
                      deployment configuration, and an onboarding walkthrough.
                    </li>
                  </ul>
                </article>

                <article id="third-party-costs" className="terms-section">
                  <h2>7. Third-Party Services &amp; Hosting</h2>
                  <p>
                    Unless explicitly bundled in a written agreement, external
                    third-party expenses are paid directly by the client so you
                    retain direct ownership of your accounts:
                  </p>
                  <ul>
                    <li>
                      Domain name registration, SSL certificates, and cloud/web
                      hosting subscriptions (e.g., Vercel, AWS, Google Cloud).
                    </li>
                    <li>
                      Paid third-party plugins, SMS/WhatsApp Cloud API
                      conversation fees, and payment gateway transaction fees.
                    </li>
                    <li>
                      Paid advertising budgets (Google Ads, Meta Ads) and
                      external influencer or media fees.
                    </li>
                  </ul>
                </article>

                <article id="confidentiality" className="terms-section">
                  <h2>8. Confidentiality</h2>
                  <p>
                    Both parties agree to keep confidential all proprietary
                    business data, API credentials, customer databases, and
                    unpublished product concepts shared during the engagement.
                    We are happy to sign a formal Non-Disclosure Agreement
                    (NDA) upon request prior to discovery discussions.
                  </p>
                </article>

                <article id="support-warranty" className="terms-section">
                  <h2>9. Support &amp; Maintenance</h2>
                  <ul>
                    <li>
                      Every delivered website and custom software build includes
                      a complimentary post-launch support window (typically 1 to 3
                      months depending on your package) covering bug fixes and
                      minor technical assistance.
                    </li>
                    <li>
                      Extended maintenance, server monitoring, content updates,
                      and feature additions are available under our flexible
                      monthly maintenance plans.
                    </li>
                    <li>
                      Inalgo is not responsible for issues caused by unauthorized
                      code modifications made by third parties after handover.
                    </li>
                  </ul>
                </article>

                <article id="limitation-liability" className="terms-section">
                  <h2>10. Limitation of Liability</h2>
                  <p>
                    To the maximum extent permitted by law, Inalgo Technologies
                    shall not be liable for indirect, incidental, or
                    consequential damages, including loss of revenue, data, or
                    business interruption arising from third-party hosting
                    outages, external API changes, or force majeure events. Our
                    total aggregate liability for any claim shall not exceed the
                    fees actually paid by the client for the specific service
                    giving rise to the claim.
                  </p>
                </article>

                <article id="termination" className="terms-section">
                  <h2>11. Termination &amp; Cancellation</h2>
                  <p>
                    Either party may terminate an engagement with written notice
                    if the other party materially breaches these terms and fails
                    to remedy the breach within 14 days. In the event of early
                    cancellation by the client, fees paid for completed
                    milestones and work already executed are non-refundable, and
                    all completed work up to that date will be handed over upon
                    settlement of dues.
                  </p>
                </article>

                <article id="governing-law" className="terms-section">
                  <h2>12. Governing Law &amp; Disputes</h2>
                  <p>
                    These Terms &amp; Conditions are governed by and construed
                    in accordance with the laws of India. Both parties agree to
                    first attempt to resolve any dispute amicably through good-faith
                    discussion before pursuing formal legal remedies.
                  </p>
                </article>

                <article id="contact-terms" className="terms-section">
                  <h2>13. Contact Information</h2>
                  <p>
                    For questions regarding these Terms &amp; Conditions or to
                    request a custom service agreement, please contact us:
                  </p>
                  <div className="terms-contact-card">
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
                      <strong>Related Policy:</strong>{" "}
                      <Link to="/privacy-policy">Read Privacy Policy →</Link>
                    </p>
                  </div>
                </article>

                <div className="terms-acknowledgment">
                  <p>
                    <strong>
                      By accessing our website, requesting a quote, or engaging
                      Inalgo Technologies for services, you confirm that you
                      have read, understood, and agreed to these Terms &amp;
                      Conditions.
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

export default Terms;