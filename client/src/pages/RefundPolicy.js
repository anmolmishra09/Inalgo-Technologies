import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import "./RefundPolicy.css";

const REFUND_SECTIONS = [
  { id: "overview", label: "1. Overview & Commitment" },
  { id: "milestone-policy", label: "2. Milestone-Based Billing" },
  { id: "eligibility", label: "3. Refund Eligibility" },
  { id: "non-refundable", label: "4. Non-Refundable Items" },
  { id: "subscriptions", label: "5. Monthly Retainers & SEO" },
  { id: "ready-made-products", label: "6. Ready-Made Software & Licenses" },
  { id: "cancellation-process", label: "7. How to Request Cancellation" },
  { id: "processing-timeline", label: "8. Refund Processing Timeline" },
  { id: "disputes-resolution", label: "9. Dispute Resolution" },
  { id: "contact-refund", label: "10. Contact Support" },
];

function RefundPolicy() {
  return (
    <>
      <SEO
        title="Refund & Cancellation Policy | Inalgo Technologies"
        description="Review Inalgo Technologies Private Limited's Refund & Cancellation Policy covering milestone-based web and software development, monthly marketing retainers, third-party charges, and refund timelines."
        canonicalUrl="https://inalgotech.vercel.app/refund-policy"
        openGraph={{
          url: "https://inalgotech.vercel.app/refund-policy",
          title: "Refund & Cancellation Policy | Inalgo Technologies",
          description:
            "Transparent refund and cancellation guidelines for custom development projects, subscriptions, and digital services at Inalgo Technologies.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        twitter={{
          url: "https://inalgotech.vercel.app/refund-policy",
          title: "Refund & Cancellation Policy | Inalgo Technologies",
          description:
            "Transparent refund and cancellation guidelines for custom development projects, subscriptions, and digital services at Inalgo Technologies.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <main className="refund-page">
        {/* ====================================================================
            HERO SECTION
            ==================================================================== */}
        <section className="refund-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="refund-watermark" aria-hidden="true">
            REFUNDS
          </div>

          <div className="refund-container-inner">
            <span className="refund-pill">
              <span className="refund-dot" aria-hidden="true" />
              <span>FAIR BILLING &amp; CANCELLATION TERMS</span>
            </span>

            <h1>
              Refund &amp; <span className="text-orange">Cancellation Policy</span>
            </h1>

            <p className="lead">
              Last updated: December 2026 · Transparent guidelines covering
              project milestones, monthly retainers, and refund eligibility.
            </p>
          </div>
        </section>

        {/* ====================================================================
            CONTENT & QUICK NAVIGATION
            ==================================================================== */}
        <section className="refund-content">
          <div className="refund-container-inner">
            <div className="refund-layout">
              {/* Sticky Quick-Jump Sidebar */}
              <aside className="refund-toc" aria-label="Refund policy sections">
                <span className="toc-eyebrow">ON THIS PAGE</span>
                <nav className="toc-links">
                  {REFUND_SECTIONS.map((sec) => (
                    <a key={sec.id} href={`#${sec.id}`}>
                      {sec.label}
                    </a>
                  ))}
                </nav>
              </aside>

              {/* Main Policy Document */}
              <div className="refund-document">
                <article id="overview" className="refund-section">
                  <h2>1. Overview &amp; Commitment</h2>
                  <p>
                    At{" "}
                    <strong>Inalgo Technologies Private Limited</strong>{" "}
                    (&ldquo;Inalgo,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo;
                    or &ldquo;us&rdquo;), we aim for complete transparency and
                    client satisfaction before, during, and after every
                    project. Because custom software, websites, CRM systems, and
                    digital campaigns involve dedicated engineering and design
                    hours, this policy explains when refunds or cancellations
                    apply.
                  </p>
                  <p>
                    We strongly encourage clients to review live demos, sample
                    designs, and written scope proposals prior to confirming an
                    engagement.
                  </p>
                </article>

                <article id="milestone-policy" className="refund-section">
                  <h2>2. Milestone-Based Billing Protection</h2>
                  <p>
                    To protect both you and our engineering team, custom
                    development projects are structured into clear progress
                    milestones rather than requiring full upfront payment:
                  </p>
                  <ul>
                    <li>
                      <strong>Kickoff Deposit:</strong> Covers initial
                      discovery, architecture planning, and UI/UX wireframing.
                    </li>
                    <li>
                      <strong>Development &amp; Preview Milestones:</strong>{" "}
                      Billed only as verifiable design mockups or working
                      staging builds are delivered for your review.
                    </li>
                    <li>
                      <strong>Final Delivery Milestone:</strong> Paid upon
                      project completion prior to final production transfer and
                      source handover.
                    </li>
                  </ul>
                </article>

                <article id="eligibility" className="refund-section">
                  <h2>3. Refund Eligibility</h2>
                  <p>
                    A full or partial refund may be issued under the following
                    circumstances:
                  </p>
                  <ul>
                    <li>
                      <strong>Cancellation Before Project Kickoff:</strong> If
                      you cancel in writing before design, planning, or
                      development work has commenced, up to 100% of your
                      initial deposit (minus any payment gateway processing fees)
                      will be refunded.
                    </li>
                    <li>
                      <strong>Non-Delivery by Inalgo:</strong> If Inalgo is
                      unable to initiate or deliver the agreed scope within the
                      documented timeline due to internal reasons (excluding
                      delays caused by missing client inputs or force majeure),
                      you are eligible for a refund of unearned milestone fees.
                    </li>
                    <li>
                      <strong>Duplicate Payment:</strong> Any accidental
                      overpayment or duplicate transaction will be refunded in
                      full upon verification.
                    </li>
                  </ul>
                </article>

                <article id="non-refundable" className="refund-section">
                  <h2>4. Non-Refundable Items &amp; Services</h2>
                  <p>
                    Refunds cannot be provided once resources have been
                    committed or external purchases have been made on your
                    behalf:
                  </p>
                  <ul>
                    <li>
                      <strong>Completed &amp; Approved Milestones:</strong>{" "}
                      Payments for design stages, development sprints, or
                      deliverables already completed, demonstrated, or approved
                      by the client.
                    </li>
                    <li>
                      <strong>Third-Party Purchases:</strong> Domain name
                      registrations, SSL certificates, cloud/web hosting fees,
                      paid plugins, stock assets, or WhatsApp/SMS API credits
                      purchased on your behalf.
                    </li>
                    <li>
                      <strong>Ad Spend:</strong> Paid advertising budgets
                      deposited into Google Ads, Meta Ads, or other third-party
                      ad platforms.
                    </li>
                    <li>
                      <strong>Client-Caused Delays:</strong> Projects stalled
                      for more than 30 days due to unresponsiveness or missing
                      content/approvals from the client side.
                    </li>
                  </ul>
                </article>

                <article id="subscriptions" className="refund-section">
                  <h2>5. Monthly Retainers (SEO, Marketing &amp; Maintenance)</h2>
                  <p>
                    For recurring monthly plans including Digital Marketing,
                    SEO packages, and Website Maintenance:
                  </p>
                  <ul>
                    <li>
                      You may cancel your upcoming monthly renewal at any time
                      by notifying us at least <strong>7 days</strong> before
                      the next billing cycle date.
                    </li>
                    <li>
                      Fees already billed for the active service month are
                      non-refundable once campaign planning, creative design, or
                      SEO execution for that month has begun.
                    </li>
                  </ul>
                </article>

                <article id="ready-made-products" className="refund-section">
                  <h2>6. Ready-Made Software &amp; Licenses</h2>
                  <p>
                    For pre-built products (such as Sales CRM, Lead Management
                    System, Billing Software, or Water Delivery App):
                  </p>
                  <ul>
                    <li>
                      We provide a live walkthrough or trial demo before
                      purchase so you can verify features against your needs.
                    </li>
                    <li>
                      Once a license is provisioned, branded, and deployed to
                      your server or domain, setup and license fees are
                      non-refundable unless a critical, documented defect
                      preventing core operation cannot be resolved by our team.
                    </li>
                  </ul>
                </article>

                <article id="cancellation-process" className="refund-section">
                  <h2>7. How to Request a Cancellation or Refund</h2>
                  <p>
                    To request a project cancellation or refund review, please
                    send a written request from your registered email address
                    including:
                  </p>
                  <ul>
                    <li>Your full name, company name, and registered email/phone</li>
                    <li>Invoice number or payment transaction reference</li>
                    <li>Service or project name and reason for cancellation</li>
                  </ul>
                  <p>
                    Submit requests to{" "}
                    <a href="mailto:inaialgo@gmail.com">inaialgo@gmail.com</a>.
                    Our team will acknowledge your request within 2 business
                    days.
                  </p>
                </article>

                <article id="processing-timeline" className="refund-section">
                  <h2>8. Refund Processing Timeline</h2>
                  <p>
                    Once a refund request is reviewed and approved in writing:
                  </p>
                  <ul>
                    <li>
                      Refunds are processed within{" "}
                      <strong>5 to 10 business days</strong> back to the
                      original payment method (bank transfer, UPI, or card).
                    </li>
                    <li>
                      Bank or payment gateway settlement times may add 2–5
                      additional business days depending on your financial
                      institution.
                    </li>
                  </ul>
                </article>

                <article id="disputes-resolution" className="refund-section">
                  <h2>9. Dispute Resolution</h2>
                  <p>
                    If you are dissatisfied with any milestone deliverable,
                    please raise your feedback during the review stage before
                    approving the milestone. Our engineering team will work
                    collaboratively to align the deliverable with the agreed
                    project specification.
                  </p>
                </article>

                <article id="contact-refund" className="refund-section">
                  <h2>10. Contact Billing &amp; Support</h2>
                  <p>
                    Have questions about billing milestones, cancellations, or
                    this policy? Reach out to our team:
                  </p>
                  <div className="refund-contact-card">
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
                      <Link to="/terms">Terms &amp; Conditions</Link> ·{" "}
                      <Link to="/privacy-policy">Privacy Policy</Link>
                    </p>
                  </div>
                </article>

                <div className="refund-acknowledgment">
                  <p>
                    <strong>
                      By engaging Inalgo Technologies for services or
                      subscribing to our plans, you acknowledge that you have
                      read and agreed to this Refund &amp; Cancellation Policy.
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

export default RefundPolicy;