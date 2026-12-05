import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import "./PrivacyPolicy.css";

const POLICY_SECTIONS = [
  { id: "introduction", label: "1. Introduction" },
  { id: "information-collected", label: "2. Information We Collect" },
  { id: "how-we-use", label: "3. How We Use Information" },
  { id: "sharing", label: "4. Sharing Information" },
  { id: "cookies", label: "5. Cookies & Tracking" },
  { id: "security", label: "6. Data Security" },
  { id: "retention", label: "7. Data Retention" },
  { id: "rights", label: "8. Your Privacy Rights" },
  { id: "third-party", label: "9. Third-Party Services" },
  { id: "children", label: "10. Children's Privacy" },
  { id: "transfers", label: "11. International Transfers" },
  { id: "updates", label: "12. Policy Updates" },
  { id: "contact", label: "13. Contact Us" },
];

function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy Policy | Inalgo Technologies"
        description="Inalgo Technologies' Privacy Policy outlines how we collect, use, disclose, and safeguard your personal information when you visit our website or use our digital services."
        canonicalUrl="https://inalgotech.vercel.app/privacy-policy"
        openGraph={{
          url: "https://inalgotech.vercel.app/privacy-policy",
          title: "Privacy Policy | Inalgo Technologies",
          description:
            "Learn how Inalgo Technologies collects, uses, and protects your personal information and project data.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        twitter={{
          url: "https://inalgotech.vercel.app/privacy-policy",
          title: "Privacy Policy | Inalgo Technologies",
          description:
            "Learn how Inalgo Technologies collects, uses, and protects your personal information and project data.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <main className="privacy-policy">
        {/* ====================================================================
            HERO SECTION
            ==================================================================== */}
        <section className="privacy-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="privacy-watermark" aria-hidden="true">
            PRIVACY
          </div>

          <div className="privacy-container-inner">
            <span className="privacy-pill">
              <span className="privacy-dot" aria-hidden="true" />
              <span>LEGAL &amp; DATA PROTECTION</span>
            </span>

            <h1>
              Privacy <span className="text-orange">Policy</span>
            </h1>

            <p className="lead">
              Last updated: December 2026 · How Inalgo Technologies collects,
              uses, and safeguards your information.
            </p>
          </div>
        </section>

        {/* ====================================================================
            CONTENT & QUICK NAVIGATION
            ==================================================================== */}
        <section className="privacy-content">
          <div className="privacy-container-inner">
            <div className="privacy-layout">
              {/* Quick Jump Navigation */}
              <aside className="privacy-toc" aria-label="Policy sections">
                <span className="toc-eyebrow">ON THIS PAGE</span>
                <nav className="toc-links">
                  {POLICY_SECTIONS.map((sec) => (
                    <a key={sec.id} href={`#${sec.id}`}>
                      {sec.label}
                    </a>
                  ))}
                </nav>
              </aside>

              {/* Main Policy Document */}
              <div className="privacy-document">
                <article id="introduction" className="privacy-section">
                  <h2>1. Introduction</h2>
                  <p>
                    Welcome to <strong>Inalgo Technologies Private Limited</strong>{" "}
                    (&ldquo;Inalgo,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo;
                    or &ldquo;us&rdquo;). We are committed to protecting your
                    personal information and your right to privacy. This Privacy
                    Policy explains how we collect, use, disclose, and safeguard
                    your information when you visit{" "}
                    <strong>inalgotech.vercel.app</strong> or use our software,
                    websites, CRM platforms, and digital services.
                  </p>
                  <p>
                    Please read this privacy policy carefully. If you do not
                    agree with the terms of this policy, please discontinue use
                    of our website and services.
                  </p>
                </article>

                <article id="information-collected" className="privacy-section">
                  <h2>2. Information We Collect</h2>
                  <h3>2.1 Personal Information You Provide</h3>
                  <p>
                    We collect personal information that you voluntarily provide
                    when you:
                  </p>
                  <ul>
                    <li>Register an account or sign in via Google OAuth</li>
                    <li>
                      Request a quote, demo, or consultation through our forms
                    </li>
                    <li>
                      Submit a job or internship application on our Careers page
                    </li>
                    <li>
                      Contact us via email, WhatsApp, phone, or our AI
                      assistant
                    </li>
                  </ul>
                  <p>The personal information collected may include:</p>
                  <ul>
                    <li>
                      Name and contact details (email address, phone / WhatsApp
                      number)
                    </li>
                    <li>
                      Business details (company name, website URL, industry)
                    </li>
                    <li>
                      Project requirements, budgets, and technical
                      specifications
                    </li>
                    <li>
                      Billing and transaction references (processed securely via
                      authorized payment gateways)
                    </li>
                  </ul>

                  <h3>2.2 Automatically Collected Information</h3>
                  <p>
                    When you browse our website, certain technical data is
                    collected automatically for analytics and security:
                  </p>
                  <ul>
                    <li>IP address, browser type, and version</li>
                    <li>Device type, screen resolution, and operating system</li>
                    <li>Referring URLs, pages visited, and session duration</li>
                    <li>Cookies and local storage preferences</li>
                  </ul>
                </article>

                <article id="how-we-use" className="privacy-section">
                  <h2>3. How We Use Your Information</h2>
                  <p>We use the information we collect to:</p>
                  <ul>
                    <li>
                      Deliver, operate, and maintain our websites, software,
                      CRM, and AI services
                    </li>
                    <li>
                      Prepare accurate project proposals, quotations, and
                      consultations
                    </li>
                    <li>
                      Improve user experience, interface speed, and platform
                      reliability
                    </li>
                    <li>
                      Send project updates, technical notices, security alerts,
                      and support responses
                    </li>
                    <li>
                      Process payments, invoices, and contractual milestones
                    </li>
                    <li>
                      Detect and prevent fraudulent, unauthorized, or abusive
                      activity
                    </li>
                  </ul>
                </article>

                <article id="sharing" className="privacy-section">
                  <h2>4. Sharing Your Information</h2>
                  <p>
                    We do not sell your personal information. We may share data
                    only in the following circumstances:
                  </p>
                  <ul>
                    <li>
                      <strong>With Trusted Service Providers:</strong> Cloud
                      hosting, analytics, payment processors, and communication
                      APIs operating under strict confidentiality obligations
                    </li>
                    <li>
                      <strong>For Business Transfers:</strong> In connection
                      with a merger, restructuring, or asset transfer
                    </li>
                    <li>
                      <strong>With Your Explicit Consent:</strong> Whenever you
                      authorize us to integrate third-party tools on your behalf
                    </li>
                    <li>
                      <strong>Legal Compliance:</strong> Where required by
                      applicable Indian law, court order, or regulatory
                      authority
                    </li>
                  </ul>
                </article>

                <article id="cookies" className="privacy-section">
                  <h2>5. Cookies and Tracking Technologies</h2>
                  <p>
                    We use cookies and browser storage to maintain session
                    state, remember preferences, and analyze site performance.
                    You can configure your browser settings to refuse or clear
                    cookies at any time, though some interactive features may
                    be affected.
                  </p>
                  <ul>
                    <li>
                      <strong>Essential Storage:</strong> Required for core
                      navigation, authentication sessions, and security
                    </li>
                    <li>
                      <strong>Analytics Cookies:</strong> Help us understand
                      page performance and visitor navigation patterns
                    </li>
                    <li>
                      <strong>Preference Storage:</strong> Remembers saved blog
                      bookmarks and UI preferences
                    </li>
                  </ul>
                </article>

                <article id="security" className="privacy-section">
                  <h2>6. Data Security</h2>
                  <p>
                    We implement industry-standard technical and organizational
                    safeguards to protect your personal and project data. While
                    no internet transmission or electronic storage system can
                    guarantee absolute security, we actively maintain:
                  </p>
                  <ul>
                    <li>HTTPS / TLS encryption for data in transit</li>
                    <li>Role-based access controls and token authentication</li>
                    <li>Input validation and API rate-limiting protections</li>
                    <li>Regular backups and recovery procedures</li>
                  </ul>
                </article>

                <article id="retention" className="privacy-section">
                  <h2>7. Data Retention</h2>
                  <p>
                    We retain personal and project information only for as long
                    as necessary to fulfill the purposes outlined in this policy,
                    deliver contracted services, or comply with legal and
                    accounting obligations. Once no longer required, data is
                    securely deleted or anonymized.
                  </p>
                </article>

                <article id="rights" className="privacy-section">
                  <h2>8. Your Privacy Rights</h2>
                  <p>
                    Depending on applicable laws, you have the right to request:
                  </p>
                  <ul>
                    <li>
                      <strong>Access:</strong> A copy of the personal data we
                      hold about you
                    </li>
                    <li>
                      <strong>Correction:</strong> Updates to inaccurate or
                      incomplete information
                    </li>
                    <li>
                      <strong>Deletion:</strong> Removal of your personal data
                      where no legal retention applies
                    </li>
                    <li>
                      <strong>Withdraw Consent:</strong> Opt out of optional
                      communications at any time
                    </li>
                  </ul>
                  <p>
                    To exercise any of these rights, email us at{" "}
                    <a href="mailto:inaialgo@gmail.com">inaialgo@gmail.com</a>.
                  </p>
                </article>

                <article id="third-party" className="privacy-section">
                  <h2>9. Third-Party Services</h2>
                  <p>
                    Our website and products may link to or integrate with
                    third-party platforms (such as Google OAuth, WhatsApp,
                    payment gateways, or external live project demos). We are
                    not responsible for the privacy practices of external sites
                    and encourage you to review their respective policies.
                  </p>
                </article>

                <article id="children" className="privacy-section">
                  <h2>10. Children&apos;s Privacy</h2>
                  <p>
                    Our services are intended for businesses and individuals
                    aged 18 and older (or at least 13 with parental consent). We
                    do not knowingly collect personal information from children
                    under 13.
                  </p>
                </article>

                <article id="transfers" className="privacy-section">
                  <h2>11. International Data Transfers</h2>
                  <p>
                    Because we utilize global cloud hosting and edge CDN
                    infrastructure, your information may be processed on
                    servers located outside your immediate state or country,
                    subject to appropriate data protection safeguards.
                  </p>
                </article>

                <article id="updates" className="privacy-section">
                  <h2>12. Updates to This Policy</h2>
                  <p>
                    We may update this Privacy Policy periodically to reflect
                    new features, services, or legal requirements. Any revisions
                    will be posted on this page with an updated revision date.
                  </p>
                </article>

                <article id="contact" className="privacy-section">
                  <h2>13. Contact Us</h2>
                  <p>
                    If you have questions, data requests, or concerns regarding
                    this Privacy Policy, please reach out to us:
                  </p>
                  <div className="privacy-contact-card">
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
                      <strong>Location:</strong> Bengaluru, Karnataka, India
                    </p>
                    <p>
                      <strong>Quick Link:</strong>{" "}
                      <Link to="/contact">Open Contact Page →</Link>
                    </p>
                  </div>
                </article>

                <div className="privacy-acknowledgment">
                  <p>
                    <strong>
                      By using our website and services, you acknowledge that
                      you have read and understood this Privacy Policy and agree
                      to its terms.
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

export default PrivacyPolicy;