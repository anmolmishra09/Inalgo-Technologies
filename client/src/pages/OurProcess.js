import React, { useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import CTASection from "../components/CTASection";
import "./OurProcess.css";

const PROCESS_PHASES = [
  {
    step: "01",
    badge: "DISCOVERY",
    title: "Requirement Discussion",
    summary:
      "Understanding your exact business requirements, operational model, target customers, and measurable goals.",
    details:
      "We begin with a focused 1-on-1 discovery conversation to listen to your challenges, study how your business currently operates, and clarify what success looks like—ensuring we solve the right problem from day one.",
    deliverables: [
      "Business workflow & pain-point mapping",
      "Target audience & user role identification",
      "Core objective & success criteria brief",
    ],
    clientInvolvement: "1–2 Discovery Calls",
  },
  {
    step: "02",
    badge: "ROADMAP",
    title: "Planning & Strategy",
    summary:
      "Defining the exact feature scope, budget breakdown, milestone timeline, and optimal technology stack.",
    details:
      "Once requirements are clear, our architects translate them into an actionable blueprint—prioritizing high-impact features, selecting proven technologies, and locking in transparent milestones and pricing.",
    deliverables: [
      "Feature list & functional scope document",
      "Milestone-wise timeline & transparent cost proposal",
      "System architecture & tech stack selection",
    ],
    clientInvolvement: "Scope & Proposal Sign-off",
  },
  {
    step: "03",
    badge: "EXPERIENCE",
    title: "UI/UX Design",
    summary:
      "Crafting intuitive wireframes, visual brand systems, and interactive prototypes for your website, software, or app.",
    details:
      "Before writing production code, we design clean, modern, mobile-first interfaces in Figma so you can preview user journeys, approve layouts, and refine visual details early.",
    deliverables: [
      "User flow wireframes & screen architecture",
      "High-fidelity responsive UI mockups (Desktop & Mobile)",
      "Interactive clickable prototype for approval",
    ],
    clientInvolvement: "Design Walkthrough & Approval",
  },
  {
    step: "04",
    badge: "ENGINEERING",
    title: "Development",
    summary:
      "Building your product cleanly according to the finalized features, architecture, and design specifications.",
    details:
      "Our full-stack engineers develop your frontend, backend APIs, databases, and third-party integrations in structured weekly sprints—sharing regular live staging links so you see continuous progress.",
    deliverables: [
      "Clean, modular frontend & backend codebase",
      "Database setup, APIs & WhatsApp/Payment integrations",
      "Weekly sprint progress demos on staging URL",
    ],
    clientInvolvement: "Weekly Sprint Reviews",
  },
  {
    step: "05",
    badge: "VERIFICATION",
    title: "Testing & Quality Assurance",
    summary:
      "Rigorous verification of bugs, load speed performance, security hardening, and cross-device functionality.",
    details:
      "Every screen, form, API endpoint, and user role undergoes thorough QA testing across mobile and desktop browsers to catch edge-case bugs, optimize speed, and verify data security.",
    deliverables: [
      "End-to-end functional & edge-case bug resolution",
      "Mobile, tablet & cross-browser responsiveness audit",
      "Speed optimization, SSL/auth security & SEO checks",
    ],
    clientInvolvement: "User Acceptance Testing (UAT)",
  },
  {
    step: "06",
    badge: "LAUNCH",
    title: "Delivery & Deployment",
    summary:
      "Taking your product live on production servers, configuring domains, and handing over complete control.",
    details:
      "We handle cloud deployment, domain/SSL setup, analytics configuration, and conduct a hands-on walkthrough so your team can operate the system smoothly from launch day.",
    deliverables: [
      "Live production deployment & domain/SSL setup",
      "Admin credentials, documentation & source handover",
      "Team onboarding & operational training session",
    ],
    clientInvolvement: "Final Launch & Handover",
  },
  {
    step: "07",
    badge: "CONTINUITY",
    title: "Support & Maintenance",
    summary:
      "Reliable post-launch technical support, security monitoring, and feature updates as your business scales.",
    details:
      "Launch is just the beginning. We stay beside you with ongoing maintenance, proactive monitoring, bug fixes, and modular feature additions whenever your business expands.",
    deliverables: [
      "Dedicated post-launch technical support window",
      "Server uptime, backups & security patch updates",
      "Future feature expansions & performance upgrades",
    ],
    clientInvolvement: "Ongoing Partnership",
  },
];

const COLLABORATION_HIGHLIGHTS = [
  {
    value: "Weekly",
    label: "Live Progress Demos",
    desc: "Preview working builds every week instead of waiting months in the dark.",
  },
  {
    value: "Fixed",
    label: "Milestone Transparency",
    desc: "Clear deliverables, timelines, and stage-wise approvals from start to finish.",
  },
  {
    value: "Direct",
    label: "Builder Communication",
    desc: "Collaborate directly with the engineers and designers building your product.",
  },
  {
    value: "100%",
    label: "Ownership & Handover",
    desc: "Complete access to your domains, cloud accounts, documentation, and codebase.",
  },
];

function OurProcess() {
  const [activePhase, setActivePhase] = useState(0);
  const currentPhase = PROCESS_PHASES[activePhase];

  return (
    <>
      <SEO
        title="Our Process | How We Build & Deliver Projects — Inalgo Technologies"
        description="Discover Inalgo Technologies' transparent 7-step project delivery workflow: Requirement Discussion, Planning & Strategy, UI/UX Design, Development, Testing & QA, Delivery & Deployment, and Support & Maintenance."
        canonicalUrl="https://inalgotech.vercel.app/process"
        openGraph={{
          url: "https://inalgotech.vercel.app/process",
          title: "Our 7-Step Development Process | Inalgo Technologies",
          description:
            "From initial requirement discussion to live deployment and ongoing support—see how Inalgo turns ideas into production-ready digital products.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <main className="process-page">
        {/* ====================================================================
            HERO SECTION
            ==================================================================== */}
        <section className="proc-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="proc-watermark" aria-hidden="true">
            PROCESS
          </div>

          <div className="container proc-hero-content">
            <span className="proc-pill">
              <span className="proc-dot" aria-hidden="true" />
              <span>TRANSPARENT 7-PHASE EXECUTION WORKFLOW</span>
            </span>

            <h1>
              How Your Project Moves From{" "}
              <span className="text-orange">Idea to Live Launch.</span>
            </h1>

            <p className="proc-lead">
              Working with Inalgo Technologies means zero guesswork. Follow our
              structured 7-step process—designed to keep you informed, on
              budget, and on schedule at every milestone.
            </p>

            <div className="proc-hero-actions">
              <Link to="/get-a-quote" className="btn-orange-primary">
                <span>Start Step 01: Free Discussion</span>
                <span aria-hidden="true">→</span>
              </Link>
              <a href="#seven-steps" className="btn-glass-secondary">
                <span>Explore All 7 Steps</span>
              </a>
            </div>
          </div>
        </section>

        {/* ====================================================================
            INTERACTIVE PHASE EXPLORER
            ==================================================================== */}
        <section className="proc-explorer-section">
          <div className="container">
            <div className="proc-sec-header text-center">
              <span className="proc-eyebrow">INTERACTIVE STAGE VIEW</span>
              <h2>
                Inspect Every{" "}
                <span className="text-purple-gradient">Delivery Milestone</span>
              </h2>
              <p>
                Click any stage below to view what happens behind the scenes
                and what deliverables you receive.
              </p>
            </div>

            <div className="explorer-wrapper">
              {/* Step Selector Buttons */}
              <div
                className="explorer-steps-nav"
                role="tablist"
                aria-label="Project phases"
              >
                {PROCESS_PHASES.map((phase, idx) => {
                  const isActive = idx === activePhase;
                  return (
                    <button
                      key={phase.step}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`exp-step-btn ${isActive ? "active" : ""}`}
                      onClick={() => setActivePhase(idx)}
                    >
                      <span className="exp-num">{phase.step}</span>
                      <span className="exp-name">{phase.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Phase Detail Card */}
              <div className="explorer-detail-panel" role="tabpanel">
                <div className="edp-top">
                  <span className="edp-badge">
                    STAGE {currentPhase.step} · {currentPhase.badge}
                  </span>
                  <span className="edp-touchpoint">
                    Client Touchpoint: {currentPhase.clientInvolvement}
                  </span>
                </div>

                <h3>{currentPhase.title}</h3>
                <p className="edp-summary">{currentPhase.summary}</p>
                <p className="edp-details">{currentPhase.details}</p>

                <div className="edp-deliverables">
                  <h4>KEY DELIVERABLES IN THIS STAGE</h4>
                  <ul>
                    {currentPhase.deliverables.map((item) => (
                      <li key={item}>✓ {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            COMPLETE 7-STEP TIMELINE LIST
            ==================================================================== */}
        <section id="seven-steps" className="proc-timeline-section">
          <div className="container">
            <div className="proc-sec-header text-center">
              <span className="proc-eyebrow">END-TO-END WORKFLOW</span>
              <h2>
                Our 7-Step{" "}
                <span className="text-orange">Project Execution Process</span>
              </h2>
              <p>
                Every website, custom software platform, CRM system, and mobile
                app follows this proven delivery framework.
              </p>
            </div>

            <div className="proc-timeline-stack">
              {PROCESS_PHASES.map((phase) => (
                <article key={phase.step} className="proc-phase-card">
                  <div className="phase-step-col">
                    <span className="phase-big-num">{phase.step}</span>
                    <span className="phase-badge">{phase.badge}</span>
                  </div>

                  <div className="phase-main-col">
                    <h3>{phase.title}</h3>
                    <p className="phase-summary">{phase.summary}</p>
                    <p className="phase-desc">{phase.details}</p>
                  </div>

                  <div className="phase-output-col">
                    <span className="output-label">STAGE OUTPUTS</span>
                    <ul>
                      {phase.deliverables.map((del) => (
                        <li key={del}>✓ {del}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            COLLABORATION GUARANTEES
            ==================================================================== */}
        <section className="proc-collab-section">
          <div className="container">
            <div className="proc-sec-header text-center">
              <span className="proc-eyebrow">CLIENT EXPERIENCE</span>
              <h2>
                Built for Clarity,{" "}
                <span className="text-purple-gradient">Speed &amp; Trust</span>
              </h2>
            </div>

            <div className="collab-grid">
              {COLLABORATION_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="collab-card">
                  <strong>{item.value}</strong>
                  <h3>{item.label}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            CONSULTATION CTA
            ==================================================================== */}
        <CTASection
          badge="STEP 01 · REQUIREMENT DISCUSSION"
          title="Ready to Kick Off"
          titleHighlight="Your Project?"
          description="Book a free 1-on-1 requirement discussion with our team. Share your goals and receive a clear feature plan, timeline, and budget estimate."
          buttonText="Schedule Requirement Discussion"
          buttonLink="/get-a-quote"
          secondaryText="Explore Our Services"
          secondaryLink="/services"
        />
      </main>
    </>
  );
}

export default OurProcess;