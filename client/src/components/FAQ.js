import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./FAQ.css";

const SITE_URL = "https://inalgotechnologies.vercel.app";

const FAQS = [
  {
    question: "Do you build custom software tailored to specific business needs?",
    answer:
      "Yes. At Inalgo Technologies, we engineer custom web platforms, CRM and ERP systems, internal dashboards, and AI automation tools built specifically around your operational workflows rather than rigid off-the-shelf templates.",
  },
  {
    question: "Will our website be SEO-friendly out of the box?",
    answer:
      "Yes. Every website we build follows technical SEO best practices—including semantic HTML5, fast Core Web Vitals performance, mobile-first responsiveness, clean URL structures, Open Graph metadata, and structured JSON-LD schema markup.",
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "Timelines depend on project scope and complexity. A standard business website typically takes 2–4 weeks, while custom web applications, mobile apps, or CRM platforms generally take 4–12 weeks. We share a clear milestone schedule before development begins.",
  },
  {
    question: "Can you work within our budget?",
    answer:
      "Yes. We offer flexible, milestone-based pricing designed for startups, SMEs, and growing enterprises. During our initial consultation, we help prioritize core MVP features so you get maximum value within your target budget.",
  },
  {
    question: "Can we add new features later after the initial launch?",
    answer:
      "Yes. We build every application with modular, scalable architecture and clean documentation so new modules, integrations, payment gateways, or AI capabilities can be added smoothly as your business grows.",
  },
  {
    question: "Do you provide ongoing maintenance and technical support?",
    answer:
      "Yes. We provide dedicated post-launch maintenance and support packages covering security updates, bug fixes, server monitoring, backups, and performance optimization.",
  },
  {
    question: "Do you also offer digital marketing services?",
    answer:
      "Yes. Alongside software and web development, we provide Search Engine Optimization (SEO), social media branding, performance ad campaigns, and conversion-focused lead generation funnels.",
  },
  {
    question: "Do you provide services across all of India?",
    answer:
      "Yes. We serve clients across all of India—including startups, local businesses, and enterprises—as well as international teams through seamless remote collaboration, live demos, and regular progress reviews.",
  },
  {
    question: "Can you upgrade, redesign, or modernize our existing software?",
    answer:
      "Yes. Our team regularly audits legacy websites, slow applications, and outdated software to modernize the UI/UX, refactor backend performance, fix security gaps, and integrate modern APIs without disrupting your operations.",
  },
];

function buildFaqSchema(items) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Inalgo Technologies Private Limited",
        alternateName: ["Inalgo Technologies", "Inalgo"],
        url: `${SITE_URL}/`,
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        url: `${SITE_URL}/#faq`,
        name: "Inalgo Technologies Frequently Asked Questions",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        mainEntity: items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqSchemaJson = useMemo(() => JSON.stringify(buildFaqSchema(FAQS)), []);

  const toggleFAQ = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="faq-section"
      aria-labelledby="faq-heading"
      itemScope
      itemType="https://schema.org/FAQPage"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqSchemaJson }}
      />

      <div className="faq-radial-glow" aria-hidden="true" />
      <div className="faq-watermark" aria-hidden="true">
        FAQ
      </div>

      <div className="faq-container">
        <div className="faq-header">
          <span className="faq-pill">
            <span className="faq-dot" aria-hidden="true" />
            <span>ANSWERS &amp; CLARITY</span>
          </span>

          <h2 id="faq-heading" className="faq-title">
            Frequently Asked{" "}
            <span className="faq-accent-orange">Questions</span>
          </h2>

          <p className="faq-subtitle">
            Everything you need to know about our custom software development,
            timelines, pricing, SEO, and ongoing support.
          </p>
        </div>

        <dl className="faq-grid">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <div
                key={faq.question}
                className={`faq-item ${isOpen ? "faq-item-open" : ""}`}
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                <dt className="faq-question-term">
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => toggleFAQ(index)}
                  >
                    <span className="faq-question-left">
                      <span className="faq-num">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="faq-question-text" itemProp="name">
                        {faq.question}
                      </span>
                    </span>

                    <span
                      className={`faq-icon ${isOpen ? "faq-icon-open" : ""}`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14" />
                        </svg>
                      ) : (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14" />
                          <path d="M12 5v14" />
                        </svg>
                      )}
                    </span>
                  </button>
                </dt>

                <dd
                  id={answerId}
                  className={`faq-answer ${isOpen ? "faq-answer-open" : ""}`}
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  <div className="faq-answer-content">
                    <p itemProp="text">{faq.answer}</p>
                  </div>
                </dd>
              </div>
            );
          })}
        </dl>

        <div className="faq-bottom-note">
          <p>
            Still have a specific question about your project?{" "}
            <Link to="/get-a-quote" className="faq-contact-link">
              Talk directly with our team →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default FAQ;