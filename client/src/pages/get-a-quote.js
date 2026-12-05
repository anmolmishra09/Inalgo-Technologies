import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import SEO from "../components/SEO";
import Toast from "../components/Toast";
import "./GetAQuote.css";

const CONTACT_CHANNELS = {
  whatsapp: "919026395833",
  phoneDisplay: "+91 87872 22966",
  email: "inaialgo@gmail.com",
};

const SERVICE_OPTIONS = [
  "Website Development",
  "Custom Software / ERP",
  "CRM & Lead Management",
  "Mobile App (Android / iOS)",
  "AI Assistant / Automation",
  "Digital Marketing & SEO",
  "UI/UX & Brand Identity",
];

const BUSINESS_STAGES = [
  "Startup / New Idea",
  "Small Business",
  "Growing Company",
  "Enterprise",
];

const BUDGET_RANGES = [
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "Above ₹1,00,000",
  "Need Guidance",
];

const TIMELINE_OPTIONS = [
  "Within 1 Week",
  "2–4 Weeks",
  "1–2 Months",
  "2–3 Months",
  "Flexible",
];

const FEATURE_MODULES = [
  "Custom Responsive UI/UX",
  "Admin Dashboard",
  "Lead & Sales CRM",
  "WhatsApp Cloud API",
  "Payment Gateway (Razorpay/UPI)",
  "Technical & On-Page SEO",
  "Analytics & Reports",
  "Third-Party API Sync",
];

function GetAQuote() {
  const location = useLocation();

  const [selectedServices, setSelectedServices] = useState([
    "Website Development",
  ]);
  const [selectedModules, setSelectedModules] = useState([
    "Custom Responsive UI/UX",
    "WhatsApp Cloud API",
  ]);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    businessStage: "Small Business",
    budget: "₹10,000 – ₹25,000",
    timeline: "2–4 Weeks",
    referenceUrl: "",
    projectNotes: "",
  });

  const [status, setStatus] = useState("idle");
  const [showToast, setShowToast] = useState(false);

  // Hydrate pre-filled ?service= and ?details= query parameters from other pages
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const serviceParam = params.get("service");
    const detailsParam = params.get("details");

    if (serviceParam) {
      const matched = SERVICE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(serviceParam.toLowerCase().split(" ")[0])
      );
      setSelectedServices(matched ? [matched] : [serviceParam]);
    }

    if (detailsParam) {
      setFormData((prev) => ({
        ...prev,
        projectNotes: detailsParam,
      }));
    }
  }, [location.search]);

  const toggleService = (service) => {
    setSelectedServices((prev) => {
      if (prev.includes(service)) {
        return prev.length > 1 ? prev.filter((item) => item !== service) : prev;
      }
      return [...prev, service];
    });
  };

  const toggleModule = (mod) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((item) => item !== mod) : [...prev, mod]
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (status !== "idle") setStatus("idle");
  };

  const readinessScore = useMemo(() => {
    const checks = [
      formData.fullName.trim().length > 0,
      formData.phone.trim().length > 0 || formData.email.trim().length > 0,
      selectedServices.length > 0,
      formData.projectNotes.trim().length > 10,
    ];
    const passed = checks.filter(Boolean).length;
    return Math.round((passed / checks.length) * 100);
  }, [formData, selectedServices]);

  const buildProposalSummary = () => {
    return (
      `*New Custom Quote Request — Inalgo Technologies*\n\n` +
      `*Name:* ${formData.fullName}\n` +
      `*Phone / WhatsApp:* ${formData.phone || "Not provided"}\n` +
      `*Email:* ${formData.email || "Not provided"}\n` +
      `*Company:* ${formData.company || "Not provided"}\n` +
      `*Business Stage:* ${formData.businessStage}\n\n` +
      `*Requested Services:* ${selectedServices.join(", ")}\n` +
      `*Desired Modules:* ${selectedModules.join(", ") || "Standard"}\n` +
      `*Estimated Budget:* ${formData.budget}\n` +
      `*Target Timeline:* ${formData.timeline}\n` +
      `${
        formData.referenceUrl
          ? `*Reference Link:* ${formData.referenceUrl}\n`
          : ""
      }\n*Project Requirements:*\n${
        formData.projectNotes || "Requesting consultation call."
      }`
    );
  };

  const handleWhatsAppQuote = (e) => {
    e.preventDefault();
    setStatus("sending");

    const message = buildProposalSummary();
    const url = `https://wa.me/${
      CONTACT_CHANNELS.whatsapp
    }?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
    setStatus("success");
    setShowToast(true);
  };

  const handleEmailQuote = () => {
    const subject = `Custom Quote Request: ${selectedServices.join(", ")}`;
    const body = buildProposalSummary().replace(/\*/g, "");
    window.location.href = `mailto:${
      CONTACT_CHANNELS.email
    }?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <SEO
        title="Get a Free Quote & Consultation | Inalgo Technologies"
        description="Request a tailored project proposal and cost estimate for custom websites, software, CRM systems, mobile apps, AI agents, and digital marketing from Inalgo Technologies."
        canonicalUrl="https://inalgotech.vercel.app/get-a-quote"
        openGraph={{
          url: "https://inalgotech.vercel.app/get-a-quote",
          title: "Get a Custom Quote | Inalgo Technologies",
          description:
            "Configure your project scope, features, budget, and timeline to receive a transparent proposal from Inalgo Technologies.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <main className="quote-page">
        {showToast && (
          <div className="quote-toast">
            <Toast
              message="Proposal Brief Ready"
              description="WhatsApp has been opened with your structured quote request."
              type="success"
              duration={5000}
              onClose={() => setShowToast(false)}
            />
          </div>
        )}

        {/* ====================================================================
            HERO SECTION
            ==================================================================== */}
        <section className="qt-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="qt-watermark" aria-hidden="true">
            ESTIMATE
          </div>

          <div className="container qt-hero-content">
            <span className="qt-pill">
              <span className="qt-dot" aria-hidden="true" />
              <span>FREE PROPOSAL · NO OBLIGATION · TRANSPARENT SCOPE</span>
            </span>

            <h1>
              Request a Custom{" "}
              <span className="text-orange">Project Quote.</span>
            </h1>

            <p className="qt-lead">
              Select the services, modules, timeline, and budget range that fit
              your business. Our engineering team will review your brief and
              share a clear roadmap and estimate.
            </p>
          </div>
        </section>

        {/* ====================================================================
            INTERACTIVE QUOTE BUILDER + LIVE BRIEF SUMMARY
            ==================================================================== */}
        <section className="qt-builder-section">
          <div className="container">
            <div className="qt-layout">
              {/* Left Column: Interactive Scope & Contact Form */}
              <form
                onSubmit={handleWhatsAppQuote}
                className="qt-form-card"
                aria-label="Custom quote request form"
              >
                {/* Step 1: Services */}
                <div className="qt-step-block">
                  <div className="qt-step-head">
                    <span className="qt-step-num">01</span>
                    <h2>What would you like to build?</h2>
                  </div>
                  <p className="qt-step-hint">
                    Select one or more services for your project:
                  </p>

                  <div className="qt-chips-wrap">
                    {SERVICE_OPTIONS.map((srv) => {
                      const active = selectedServices.includes(srv);
                      return (
                        <button
                          key={srv}
                          type="button"
                          className={`qt-chip ${active ? "is-selected" : ""}`}
                          onClick={() => toggleService(srv)}
                        >
                          <span>{active ? "✓" : "+"}</span>
                          <span>{srv}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Modules & Features */}
                <div className="qt-step-block">
                  <div className="qt-step-head">
                    <span className="qt-step-num">02</span>
                    <h2>Key Features &amp; Integrations</h2>
                  </div>
                  <p className="qt-step-hint">
                    Optional modules you want included in your solution:
                  </p>

                  <div className="qt-chips-wrap">
                    {FEATURE_MODULES.map((mod) => {
                      const active = selectedModules.includes(mod);
                      return (
                        <button
                          key={mod}
                          type="button"
                          className={`qt-chip purple ${
                            active ? "is-selected" : ""
                          }`}
                          onClick={() => toggleModule(mod)}
                        >
                          <span>{active ? "✓" : "+"}</span>
                          <span>{mod}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Stage, Budget & Timeline */}
                <div className="qt-step-block">
                  <div className="qt-step-head">
                    <span className="qt-step-num">03</span>
                    <h2>Business Stage, Budget &amp; Timeline</h2>
                  </div>

                  <div className="qt-grid-3">
                    <div className="qt-field">
                      <label htmlFor="qt-stage">Business Stage</label>
                      <select
                        id="qt-stage"
                        name="businessStage"
                        value={formData.businessStage}
                        onChange={handleChange}
                      >
                        {BUSINESS_STAGES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="qt-field">
                      <label htmlFor="qt-budget">Approximate Budget</label>
                      <select
                        id="qt-budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                      >
                        {BUDGET_RANGES.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="qt-field">
                      <label htmlFor="qt-timeline">Target Timeline</label>
                      <select
                        id="qt-timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                      >
                        {TIMELINE_OPTIONS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Step 4: Contact Details & Project Notes */}
                <div className="qt-step-block">
                  <div className="qt-step-head">
                    <span className="qt-step-num">04</span>
                    <h2>Your Contact &amp; Project Details</h2>
                  </div>

                  <div className="qt-grid-2">
                    <div className="qt-field">
                      <label htmlFor="qt-name">
                        Full Name <em>*</em>
                      </label>
                      <input
                        id="qt-name"
                        name="fullName"
                        type="text"
                        required
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="qt-field">
                      <label htmlFor="qt-phone">
                        Phone / WhatsApp Number <em>*</em>
                      </label>
                      <input
                        id="qt-phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="qt-grid-2">
                    <div className="qt-field">
                      <label htmlFor="qt-email">Work Email</label>
                      <input
                        id="qt-email"
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="qt-field">
                      <label htmlFor="qt-company">Business / Brand Name</label>
                      <input
                        id="qt-company"
                        name="company"
                        type="text"
                        placeholder="Your company or startup"
                        value={formData.company}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="qt-field">
                    <label htmlFor="qt-ref">
                      Existing Website or Reference Link (Optional)
                    </label>
                    <input
                      id="qt-ref"
                      name="referenceUrl"
                      type="url"
                      placeholder="https://example.com"
                      value={formData.referenceUrl}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="qt-field">
                    <label htmlFor="qt-notes">
                      Project Requirements &amp; Goals <em>*</em>
                    </label>
                    <textarea
                      id="qt-notes"
                      name="projectNotes"
                      rows="5"
                      required
                      placeholder="Describe your business, key pages or workflows needed, target audience, or problems you want to solve..."
                      value={formData.projectNotes}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Form Actions */}
                <div className="qt-submit-bar">
                  <button
                    type="submit"
                    className="btn-orange-primary"
                    disabled={status === "sending"}
                  >
                    <span>Send Quote Brief on WhatsApp</span>
                    <span aria-hidden="true">→</span>
                  </button>

                  <button
                    type="button"
                    className="btn-glass-secondary"
                    onClick={handleEmailQuote}
                  >
                    <span>Send via Email ↗</span>
                  </button>
                </div>

                {status === "success" && (
                  <p className="qt-success-note" role="status">
                    ✓ Your custom quote request has been formatted and opened in
                    WhatsApp. Our team typically responds within a few hours.
                  </p>
                )}
              </form>

              {/* Right Column: Live Proposal Summary & Trust Box */}
              <aside className="qt-summary-sidebar">
                <div className="qt-summary-card">
                  <div className="sum-header">
                    <span>LIVE BRIEF SUMMARY</span>
                    <strong>{readinessScore}% Ready</strong>
                  </div>

                  <div className="sum-progress">
                    <span style={{ width: `${readinessScore}%` }} />
                  </div>

                  <div className="sum-group">
                    <small>SELECTED SERVICES</small>
                    <div className="sum-tags">
                      {selectedServices.map((srv) => (
                        <span key={srv}>{srv}</span>
                      ))}
                    </div>
                  </div>

                  <div className="sum-group">
                    <small>MODULES &amp; INTEGRATIONS</small>
                    <p>
                      {selectedModules.length > 0
                        ? selectedModules.join(" · ")
                        : "Standard core setup"}
                    </p>
                  </div>

                  <div className="sum-meta-grid">
                    <div>
                      <small>BUDGET RANGE</small>
                      <strong>{formData.budget}</strong>
                    </div>
                    <div>
                      <small>TIMELINE</small>
                      <strong>{formData.timeline}</strong>
                    </div>
                  </div>

                  <div className="sum-guarantees">
                    <h4>What Happens Next?</h4>
                    <ul>
                      <li>
                        <strong>01. Requirement Review:</strong> Our architect
                        reviews your scope within 24 hours.
                      </li>
                      <li>
                        <strong>02. Free 1-on-1 Call:</strong> Clarify
                        features, tech stack, and milestone schedule.
                      </li>
                      <li>
                        <strong>03. Itemized Proposal:</strong> Receive a
                        transparent quote with zero hidden fees.
                      </li>
                    </ul>
                  </div>

                  <div className="sum-direct-help">
                    <span>Need immediate assistance?</span>
                    <a
                      href={`https://wa.me/${CONTACT_CHANNELS.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp: {CONTACT_CHANNELS.phoneDisplay} ↗
                    </a>
                    <Link to="/pricing">Compare Base Packages →</Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default GetAQuote;