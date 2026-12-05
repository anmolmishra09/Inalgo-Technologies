import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import "./Footer.css";

const SITE_URL = "https://inalgotechnologies.vercel.app";

const SERVICE_LINKS = [
  { label: "Our Services", path: "/services" },
  { label: "Industry Solutions", path: "/solutions" },
  { label: "Products & Tools", path: "/products" },
  { label: "Technologies", path: "/technologies" },
  { label: "Get a Quote", path: "/get-a-quote" },
];

const QUICK_LINKS = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Pricing", path: "/pricing" },
  { label: "Our Process", path: "/process" },
  { label: "Industries", path: "/industries" },
  { label: "Blog & Resources", path: "/blog" },
  { label: "FAQ", path: "/faq" },
  { label: "Careers", path: "/careers", badge: "HIRING" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", path: "/privacy-policy" },
  { label: "Terms & Conditions", path: "/terms" },
  { label: "Refund Policy", path: "/refund-policy" },
  { label: "Disclaimer", path: "/disclaimer" },
];

const SOCIAL_LINKS = [
  {
    name: "Telegram",
    href: "https://t.me/inaialgo",
  },
  {
    name: "GitHub",
    href: "https://github.com/inalgo",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/in-algo09/",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@inaialgo",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/inaialgo",
  },
];

function buildFooterSchema(year) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WPFooter",
        "@id": `${SITE_URL}/#footer`,
        url: `${SITE_URL}/`,
        name: "Inalgo Technologies Footer",
        copyrightYear: year,
        copyrightHolder: {
          "@id": `${SITE_URL}/#organization`,
        },
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Inalgo Technologies Private Limited",
        alternateName: ["Inalgo Technologies", "Inalgo"],
        url: `${SITE_URL}/`,
        email: "anmolmishra86229@gmail.com",
        telephone: "+91-8787222966",
        address: {
          "@type": "PostalAddress",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        areaServed: [
          {
            "@type": "Country",
            name: "India",
          },
          {
            "@type": "Place",
            name: "Worldwide",
          },
        ],
        sameAs: SOCIAL_LINKS.map((s) => s.href),
        contactPoint: {
          "@type": "ContactPoint",
          email: "anmolmishra86229@gmail.com",
          telephone: "+91-8787222966",
          contactType: "Customer Support & Sales",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
          url: `${SITE_URL}/contact`,
        },
        knowsAbout: [
          "Custom Website Development",
          "Custom Business Software & ERP",
          "Sales CRM Systems",
          "Mobile Application Development",
          "AI Agents & Workflow Automation",
          "SEO, AEO & GEO Optimization",
        ],
      },
    ],
  };
}

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSchemaJson = useMemo(
    () => JSON.stringify(buildFooterSchema(currentYear)),
    [currentYear]
  );

  return (
    <div className="footer-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: footerSchemaJson }}
      />

      <footer
        className="footer"
        role="contentinfo"
        itemScope
        itemType="https://schema.org/WPFooter"
      >
        {/* Ambient Radial Glows */}
        <div className="footer-glow-orange" aria-hidden="true" />
        <div className="footer-glow-purple" aria-hidden="true" />

        <div className="footer-container">
          {/* Top Grid */}
          <div className="footer-grid">
            {/* Column 1: Brand & Contact Info */}
            <div
              className="footer-brand"
              itemScope
              itemType="https://schema.org/Organization"
            >
              <Link
                to="/"
                className="footer-logo-link"
                aria-label="Inalgo Home"
                itemProp="url"
              >
                <Logo variant="dark" className="footer-logo-component" />
              </Link>

              <p className="footer-description" itemProp="description">
                <strong itemProp="name">Inalgo Technologies</strong> builds
                custom websites, software, CRM systems, mobile applications, and
                digital growth solutions engineered around your business goals.
              </p>

              {/* Direct Contact Details */}
              <address className="footer-contact-list">
                <a
                  href="mailto:anmolmishra86229@gmail.com"
                  className="footer-contact-item"
                  itemProp="email"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>anmolmishra86229@gmail.com</span>
                </a>

                <a
                  href="tel:+918787222966"
                  className="footer-contact-item"
                  itemProp="telephone"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>+91 87872 22966</span>
                </a>

                <div
                  className="footer-contact-item"
                  itemProp="address"
                  itemScope
                  itemType="https://schema.org/PostalAddress"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>
                    <span itemProp="addressRegion">Uttar Pradesh</span>,{" "}
                    <span itemProp="addressCountry">India</span> · Serving
                    Worldwide
                  </span>
                </div>
              </address>

              {/* Social Media Links */}
              <div
                className="footer-social"
                role="group"
                aria-label="Social media profiles"
              >
                <a
                  href="https://t.me/inaialgo"
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label="Telegram"
                  className="social-icon"
                  itemProp="sameAs"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z" />
                  </svg>
                </a>

                <a
                  href="https://github.com/inalgo"
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label="GitHub"
                  className="social-icon"
                  itemProp="sameAs"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </a>

                <a
                  href="https://www.linkedin.com/company/in-algo09/"
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label="LinkedIn"
                  className="social-icon"
                  itemProp="sameAs"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>

                <a
                  href="https://www.youtube.com/@inaialgo"
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label="YouTube"
                  className="social-icon"
                  itemProp="sameAs"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                    <path d="m10 15 5-3-5-3z" />
                  </svg>
                </a>

                <a
                  href="https://www.instagram.com/inaialgo"
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label="Instagram"
                  className="social-icon"
                  itemProp="sameAs"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2: Services */}
            <nav
              className="footer-column"
              aria-label="Services and solutions navigation"
            >
              <h3 className="footer-heading">Services &amp; Solutions</h3>
              <ul className="footer-list">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Column 3: Quick Links */}
            <nav className="footer-column" aria-label="Quick links navigation">
              <h3 className="footer-heading">Quick Links</h3>
              <ul className="footer-list">
                {QUICK_LINKS.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path}>{item.label}</Link>
                    {item.badge && (
                      <span className="hiring-badge">{item.badge}</span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            {/* Column 4: Legal & Support */}
            <nav
              className="footer-column"
              aria-label="Legal and support navigation"
            >
              <h3 className="footer-heading">Legal &amp; Support</h3>
              <ul className="footer-list">
                <li>
                  <Link to="/contact">Contact Us</Link>
                </li>
                {LEGAL_LINKS.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path}>{item.label}</Link>
                  </li>
                ))}
              </ul>

              <div className="footer-cta-box">
                <p>Have an idea in mind?</p>
                <Link to="/get-a-quote" className="footer-quote-link">
                  <span>Start Your Project</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </nav>
          </div>

          {/* Oversized Brand Display */}
          <div className="footer-bottom-brand" aria-hidden="true">
            <h2 className="footer-brand-large">INALGO</h2>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="footer-copyright">
            <p>
              &copy; {currentYear} Inalgo Technologies Private Limited. All rights
              reserved.
            </p>
            <nav
              className="footer-bottom-legal"
              aria-label="Legal policies"
            >
              {LEGAL_LINKS.map((item) => (
                <Link key={item.path} to={item.path}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Footer;