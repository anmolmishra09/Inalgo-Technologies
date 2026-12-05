import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import Toast from "../components/Toast";
import SEO from "../components/SEO";
import "./Contact.css";

const SITE_URL = "https://inalgotechnologies.vercel.app";

const CONTACT = {
  email: "inaialgo@gmail.com",
  whatsapp: "918787222966",
  phoneDisplay: "+91 87872 22966",
  phoneHref: "tel:+918787222966",
  linkedin: "https://www.linkedin.com/company/in-algo09/",
  github: "https://github.com/anmolmishra09",
  instagram: "https://www.instagram.com/inaialgo",
  location: "Bengaluru, Karnataka, India",
  hours: "Mon–Sat · 10:00 AM – 8:00 PM IST",
};

const INQUIRY_TYPES = [
  "Website Development",
  "Custom Software / ERP",
  "CRM & Lead Automation",
  "Mobile App Development",
  "AI / ML & RAG Systems",
  "Digital Marketing & SEO",
  "UI/UX & Brand Design",
  "Partnership / General Inquiry",
];

const BUDGET_OPTIONS = [
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1 Lakh – ₹5 Lakh",
  "₹5 Lakh+",
  "Not decided yet",
];

const TIMELINE_OPTIONS = [
  "ASAP / Within 1 Week",
  "2–4 Weeks",
  "1–2 Months",
  "2–3 Months",
  "Flexible",
];

const CONTACT_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Inalgo Technologies Private Limited",
      alternateName: ["Inalgo Technologies", "Inalgo"],
      url: `${SITE_URL}/`,
      email: CONTACT.email,
      telephone: "+91-8787222966",
      sameAs: [CONTACT.linkedin, CONTACT.github, CONTACT.instagram],
    },
    {
      "@type": "ContactPage",
      "@id": `${SITE_URL}/contact#contactpage`,
      url: `${SITE_URL}/contact`,
      name: "Contact & Free Consultation | Inalgo Technologies",
      description:
        "Contact Inalgo Technologies for custom websites, software, CRM systems, mobile apps, AI agents, and digital marketing. Response within 24 hours.",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      mainEntity: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+91-8787222966",
            email: CONTACT.email,
            contactType: "Customer Service & Sales",
            areaServed: ["IN", "Worldwide"],
            availableLanguage: ["English", "Hindi"],
            hoursAvailable: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
              ],
              opens: "10:00",
              closes: "20:00",
            },
          },
        ],
      },
    },
  ],
};

function Contact() {
  const location = useLocation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    inquiryType: "",
    budget: "",
    timeline: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");
  const [showToast, setShowToast] = useState(false);
  const [activeContact, setActiveContact] = useState(null);

  // Pre-populate service or custom planner details when navigated from another page
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const serviceParam = params.get("service");
    const detailsParam = params.get("details");

    if (serviceParam || detailsParam) {
      setFormData((prev) => ({
        ...prev,
        inquiryType: serviceParam
          ? INQUIRY_TYPES.find((item) =>
              item.toLowerCase().includes(serviceParam.toLowerCase().split(" ")[0])
            ) || "Website Development"
          : prev.inquiryType,
        subject: serviceParam ? `Inquiry: ${serviceParam}` : prev.subject,
        message: detailsParam
          ? `${detailsParam}\n\n${prev.message}`.trim()
          : serviceParam
          ? `Hi Inalgo team, I would like to discuss ${serviceParam} for my business.`
          : prev.message,
      }));
    }
  }, [location.search]);

  const completion = useMemo(() => {
    const fields = ["name", "email", "inquiryType", "subject", "message"];
    const completed = fields.filter((field) => formData[field].trim()).length;
    return Math.round((completed / fields.length) * 100);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((current) => ({ ...current, [name]: value }));
    if (status !== "idle") setStatus("idle");
  };

  const openWhatsApp = (message) => {
    const url = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    const whatsappMessage =
      `*New Inalgo Technologies Inquiry*\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Email:* ${formData.email}\n` +
      `*Phone:* ${formData.phone || "Not provided"}\n` +
      `*Company:* ${formData.company || "Not provided"}\n` +
      `*Service / Type:* ${formData.inquiryType || "General Inquiry"}\n` +
      `*Budget:* ${formData.budget || "Not specified"}\n` +
      `*Timeline:* ${formData.timeline || "Not specified"}\n` +
      `*Subject:* ${formData.subject}\n\n` +
      `*Project Details:*\n${formData.message}`;

    openWhatsApp(whatsappMessage);
    setStatus("success");
    setShowToast(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      inquiryType: "",
      budget: "",
      timeline: "",
      subject: "",
      message: "",
    });
  };

  const handleQuickContact = (type) => {
    setActiveContact(type);

    if (type === "email") {
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
        "Project Inquiry - Inalgo Technologies"
      )}`;
      return;
    }

    if (type === "call") {
      window.location.href = CONTACT.phoneHref;
      return;
    }

    if (type === "whatsapp") {
      openWhatsApp(
        "Hi Inalgo Technologies, I would like to get a free consultation and project quote."
      );
      return;
    }

    if (type === "linkedin") {
      window.open(CONTACT.linkedin, "_blank", "noopener,noreferrer");
      return;
    }

    if (type === "github") {
      window.open(CONTACT.github, "_blank", "noopener,noreferrer");
      return;
    }

    if (type === "instagram") {
      window.open(CONTACT.instagram, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <>
      <SEO
        title="Contact & Free Consultation | Inalgo Technologies"
        description="Get in touch with Inalgo Technologies for custom websites, software, CRM systems, mobile apps, AI agents, and digital marketing. Connect via WhatsApp, phone, email, or our project brief form."
        canonicalUrl={`${SITE_URL}/contact`}
        keywords="contact Inalgo Technologies, free software consultation, website development quote India, custom CRM inquiry, WhatsApp consultation"
        openGraph={{
          url: `${SITE_URL}/contact`,
          title: "Contact Inalgo Technologies | Free Consultation & Quotes",
          description:
            "Start a conversation with Inalgo Technologies for web development, custom software, CRM, mobile apps, SEO, and digital marketing.",
          image: `${SITE_URL}/logo.png`,
        }}
        twitter={{
          url: `${SITE_URL}/contact`,
          title: "Contact Inalgo Technologies",
          description:
            "Start a conversation with Inalgo Technologies for web development, custom software, CRM, mobile apps, SEO, and digital marketing.",
          image: `${SITE_URL}/logo.png`,
        }}
        schemaOrg={CONTACT_SCHEMA}
      />

      <main className="contact-page">
        {showToast && (
          <div className="contact-toast">
            <Toast
              message="WhatsApp inquiry prepared"
              description="Your project brief is ready to send on WhatsApp."
              type="success"
              duration={5000}
              onClose={() => setShowToast(false)}
            />
          </div>
        )}

        {/* ====================================================================
            HERO SECTION
            ==================================================================== */}
        <section
          className="contact-hero"
          aria-labelledby="contact-hero-heading"
        >
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="contact-watermark" aria-hidden="true">
            CONTACT
          </div>

          <div className="container contact-hero-inner">
            <span className="contact-badge">
              <span className="badge-dot" aria-hidden="true" />
              <span>FREE CONSULTATION &amp; PROJECT ESTIMATES</span>
            </span>

            <h1 id="contact-hero-heading">
              Let&apos;s Build Something{" "}
              <span className="text-orange">Meaningful Together.</span>
            </h1>

            <p className="lead">
              Share your business idea, website or software requirement, CRM
              workflow, or marketing goal. We&apos;ll help you shape a clear
              scope, realistic timeline, and affordable estimate.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-orange-primary"
                onClick={() =>
                  document
                    .getElementById("contact-form")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
              >
                <span>Fill Project Brief</span>
                <span aria-hidden="true">→</span>
              </button>

              <button
                type="button"
                className="btn-glass-secondary"
                onClick={() => handleQuickContact("whatsapp")}
              >
                <span>Chat on WhatsApp ↗</span>
              </button>
            </div>

            <div className="trust-row">
              <span>
                <strong>Fast Response</strong> · Within 24 Hours
              </span>
              <span>
                <i aria-hidden="true" /> Custom Web, Software, CRM &amp; Apps
              </span>
              <span>
                <i aria-hidden="true" /> {CONTACT.hours}
              </span>
            </div>
          </div>
        </section>

        {/* ====================================================================
            MAIN CONTACT CHANNELS & PROJECT BRIEF FORM
            ==================================================================== */}
        <section
          className="contact-content"
          aria-labelledby="contact-channels-heading"
        >
          <div className="container">
            <div className="contact-intro">
              <div>
                <span className="section-kicker">GET IN TOUCH</span>
                <h2 id="contact-channels-heading">
                  Direct channels &amp;{" "}
                  <span className="text-purple-gradient">project brief.</span>
                </h2>
              </div>
              <p>
                Reach out directly by WhatsApp, phone, or email—or complete
                the structured brief so we can prepare a tailored proposal before
                our call.
              </p>
            </div>

            {/* AEO & GEO Direct Contact Answer Summary */}
            <aside
              className="aeo-contact-summary"
              aria-label="How to contact Inalgo Technologies"
            >
              <strong>How to Reach Inalgo Technologies:</strong> Call or WhatsApp{" "}
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a> or email{" "}
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>{" "}
              ({CONTACT.hours}). Inquiries receive a response within 24 hours
              for custom websites, CRM/ERP software, mobile apps, and AI agents.
            </aside>

            <div className="contact-grid">
              {/* Left Column: Direct Channels */}
              <div className="contact-info">
                <div className="info-header">
                  <div>
                    <span className="eyebrow">DIRECT CONNECTION</span>
                    <h3>Talk to the Team</h3>
                  </div>
                  <span className="availability-pill">
                    <span aria-hidden="true" /> Accepting Projects
                  </span>
                </div>

                <div className="info-items">
                  <button
                    type="button"
                    className={`info-item ${
                      activeContact === "whatsapp" ? "is-active" : ""
                    }`}
                    onClick={() => handleQuickContact("whatsapp")}
                  >
                    <div className="info-icon whatsapp-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M12 2a9.5 9.5 0 0 0-8.1 14.47L2.5 21.5l5.18-1.36A9.5 9.5 0 1 0 12 2Zm5.24 13.56c-.22.62-1.28 1.15-1.76 1.2-.45.05-1.02.07-1.65-.1-.38-.1-.87-.28-1.5-.55-2.64-1.14-4.36-3.8-4.49-3.98-.13-.18-1.07-1.42-1.07-2.71 0-1.29.68-1.92.92-2.18.24-.26.53-.32.71-.32h.51c.16 0 .38-.06.59.45.22.53.74 1.82.8 1.95.07.13.11.29.02.47-.09.18-.13.29-.27.45-.13.16-.28.36-.4.48-.13.13-.27.27-.12.53.15.26.66 1.09 1.42 1.76.98.87 1.81 1.14 2.07 1.27.26.13.41.11.56-.07.15-.18.64-.74.81-1 .17-.26.34-.22.58-.13.24.09 1.52.72 1.78.85.26.13.44.2.51.31.07.11.07.64-.15 1.26Z" />
                      </svg>
                    </div>
                    <div className="info-details">
                      <span className="info-label">WhatsApp &amp; Phone</span>
                      <strong className="info-handle">
                        {CONTACT.phoneDisplay}
                      </strong>
                      <span className="info-link">
                        Message on WhatsApp <b>→</b>
                      </span>
                    </div>
                    <span className="card-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </button>

                  <button
                    type="button"
                    className={`info-item ${
                      activeContact === "email" ? "is-active" : ""
                    }`}
                    onClick={() => handleQuickContact("email")}
                  >
                    <div className="info-icon email-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </div>
                    <div className="info-details">
                      <span className="info-label">Direct Email</span>
                      <strong className="info-handle">{CONTACT.email}</strong>
                      <span className="info-link">
                        Send an email <b>→</b>
                      </span>
                    </div>
                    <span className="card-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </button>

                  <button
                    type="button"
                    className={`info-item ${
                      activeContact === "linkedin" ? "is-active" : ""
                    }`}
                    onClick={() => handleQuickContact("linkedin")}
                  >
                    <div className="info-icon linkedin-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M19 0H5a5 5 0 0 0-5 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5ZM8 19H5V8h3v11ZM6.5 6.5A1.75 1.75 0 1 1 6.5 3a1.75 1.75 0 0 1 0 3.5ZM21 19h-3v-5.6c0-3.37-4-3.12-4 0V19h-3V8h3v1.77c1.4-2.59 7-2.78 7 2.48V19Z" />
                      </svg>
                    </div>
                    <div className="info-details">
                      <span className="info-label">LinkedIn</span>
                      <strong className="info-handle">in-algo09</strong>
                      <span className="info-link">
                        Connect on LinkedIn <b>→</b>
                      </span>
                    </div>
                    <span className="card-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </button>

                  <button
                    type="button"
                    className={`info-item ${
                      activeContact === "github" ? "is-active" : ""
                    }`}
                    onClick={() => handleQuickContact("github")}
                  >
                    <div className="info-icon github-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23.96-.27 1.98-.4 3-.4s2.04.13 3 .4c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.69.83.57A12 12 0 0 0 12 .5Z" />
                      </svg>
                    </div>
                    <div className="info-details">
                      <span className="info-label">GitHub</span>
                      <strong className="info-handle">@anmolmishra09</strong>
                      <span className="info-link">
                        View repositories <b>→</b>
                      </span>
                    </div>
                    <span className="card-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </button>

                  <address className="info-item static-item">
                    <div className="info-icon location-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                    </div>
                    <div className="info-details">
                      <span className="info-label">Location &amp; Hours</span>
                      <strong className="info-handle">{CONTACT.location}</strong>
                      <span className="info-subtext">{CONTACT.hours}</span>
                    </div>
                  </address>
                </div>

                <div className="client-note">
                  <div className="client-note-icon" aria-hidden="true">
                    ✦
                  </div>
                  <div>
                    <strong>Free Initial Discovery Call</strong>
                    <p>
                      Not sure whether you need a custom build or a ready-made
                      solution? Share your goals in simple terms and we&apos;ll
                      guide you through the best options.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Structured Project Brief Form */}
              <div className="contact-form-wrapper" id="contact-form">
                <div className="form-heading">
                  <div>
                    <span className="eyebrow">PROJECT BRIEF &amp; QUOTE</span>
                    <h3>Tell us about your requirement</h3>
                    <p>
                      Complete the brief below to prepare a structured inquiry
                      and open WhatsApp with your details ready.
                    </p>
                  </div>
                  <div className="completion">
                    <strong>{completion}%</strong>
                    <span>complete</span>
                  </div>
                </div>

                <div className="progress-track" aria-hidden="true">
                  <span style={{ width: `${completion}%` }} />
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-grid two">
                    <div className="form-group">
                      <label htmlFor="name">
                        Full Name <em>*</em>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                        placeholder="Your full name"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">
                        Email Address <em>*</em>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>

                  <div className="form-grid two">
                    <div className="form-group">
                      <label htmlFor="phone">Phone / WhatsApp</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="company">Business / Company</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        autoComplete="organization"
                        placeholder="Your business or brand name"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="inquiryType">
                      What can we help you with? <em>*</em>
                    </label>
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a service or solution</option>
                      {INQUIRY_TYPES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-grid two">
                    <div className="form-group">
                      <label htmlFor="budget">Approximate Budget</label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                      >
                        <option value="">Select budget range</option>
                        {BUDGET_OPTIONS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="timeline">Expected Timeline</label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                      >
                        <option value="">Select timeline</option>
                        {TIMELINE_OPTIONS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">
                      Project Title / Subject <em>*</em>
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="e.g., Business Website, Lead CRM, or Mobile App"
                    />
                  </div>

                  <div className="form-group">
                    <div className="label-row">
                      <label htmlFor="message">
                        Project Requirements <em>*</em>
                      </label>
                      <span>{formData.message.length}/1000</span>
                    </div>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      maxLength={1000}
                      rows={5}
                      placeholder="Describe what you want to build, key features needed, target audience, or problems you want to solve."
                    />
                  </div>

                  <div className="form-footer">
                    <div className="form-security">
                      <span aria-hidden="true">✓</span>
                      <p>
                        Your details are used only to prepare your consultation
                        and project proposal.
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="contact-btn-submit"
                      disabled={status === "sending"}
                    >
                      {status === "sending" ? (
                        <>
                          <span className="button-spinner" />
                          <span>Preparing WhatsApp...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Inquiry via WhatsApp</span>
                          <span aria-hidden="true">→</span>
                        </>
                      )}
                    </button>
                  </div>

                  {status === "success" && (
                    <p className="form-message success" role="status">
                      Your inquiry summary is ready. WhatsApp should open with
                      your project details pre-filled.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            LOCATION / MAP SECTION
            ==================================================================== */}
        <section className="map-section" aria-labelledby="map-section-heading">
          <div className="container">
            <div className="map-header">
              <div>
                <span className="section-kicker">REGIONAL &amp; REMOTE DELIVERY</span>
                <h2 id="map-section-heading">
                  Serving Businesses{" "}
                  <span className="text-orange">Across India &amp; Beyond.</span>
                </h2>
              </div>
              <p>
                Remote-first engineering and consultations available nationwide,
                with our listed hub in {CONTACT.location}.
              </p>
            </div>

            <div className="map-container">
              <iframe
                title="Inalgo Engineering Hub - Bengaluru"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d497698.77491188665!2d77.30126421902398!3d12.954294257077642!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka%2C%20India!5e0!3m2!1sen!2sin!4v1709470000000!5m2!1sen!2sin"
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="map-bottom">
              <span>📍 {CONTACT.location}</span>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Bengaluru%2C%20Karnataka%2C%20India"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps ↗
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Contact;