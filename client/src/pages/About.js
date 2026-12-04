import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import CTASection from "../components/CTASection";
import "./About.css";

import Adarsh from "../images/Adarsh.jpg";
import Anmol from "../images/anmol.jpg";
import inalgoVideo from "../images/login.mp4";

const CORE_VALUES = [
  {
    code: "01",
    title: "Quality",
    description:
      "Production-grade engineering, clean architecture, responsive UI/UX, and multi-device QA testing on every deliverable.",
  },
  {
    code: "02",
    title: "Transparency",
    description:
      "Clear milestone roadmaps, honest timelines, upfront estimates, and direct communication with zero hidden costs.",
  },
  {
    code: "03",
    title: "Innovation",
    description:
      "Combining modern full-stack frameworks, cloud automation, and practical AI agents to solve real operational challenges.",
  },
  {
    code: "04",
    title: "Affordability",
    description:
      "Flexible, value-driven pricing models tailored for startups, SMEs, and growing enterprises without bloated agency overhead.",
  },
];

const EXPERTISE_AREAS = [
  {
    tag: "SOFTWARE",
    title: "Custom Software",
    description:
      "Tailored cloud platforms, ERP systems, internal dashboards, and workflow automation built around your exact operations.",
    route: "/services",
  },
  {
    tag: "CRM",
    title: "CRM Systems",
    description:
      "Centralized lead pipelines, automated WhatsApp & email follow-ups, role-based access, and real-time sales analytics.",
    route: "/services",
  },
  {
    tag: "WEB",
    title: "Web Development",
    description:
      "High-converting corporate websites, D2C e-commerce storefronts, and SEO-ready web applications engineered for speed.",
    route: "/services",
  },
  {
    tag: "GROWTH",
    title: "Digital Marketing",
    description:
      "Technical SEO, search rankings, performance ad campaigns, and conversion funnels that turn visitors into customers.",
    route: "/services",
  },
];

const PHILOSOPHY_PILLARS = [
  {
    step: "01",
    title: "Tailored to Your Business, Never One-Size-Fits-All",
    description:
      "We study your workflows, customers, and growth targets before writing a single line of code—delivering a customized solution rather than a rigid template.",
  },
  {
    step: "02",
    title: "Collaborative Weekly Milestones",
    description:
      "You stay in control with regular live previews, clear sprint demos, and rapid feedback loops from initial wireframe to production launch.",
  },
  {
    step: "03",
    title: "Built for Long-Term Ownership & Scale",
    description:
      "Clean, modular codebases with full IP ownership and dedicated post-launch support so your platform evolves effortlessly as you scale.",
  },
];

function About() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const previewVideoRef = useRef(null);
  const modalVideoRef = useRef(null);

  const handleMouseEnter = () => {
    if (!previewVideoRef.current) return;
    previewVideoRef.current.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    if (!previewVideoRef.current) return;
    previewVideoRef.current.pause();
    previewVideoRef.current.currentTime = 0;
  };

  const openVideo = () => {
    if (previewVideoRef.current) {
      previewVideoRef.current.pause();
      previewVideoRef.current.currentTime = 0;
    }
    setIsVideoOpen(true);
  };

  const closeVideo = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
    setIsVideoOpen(false);
  };

  useEffect(() => {
    if (!isVideoOpen) return undefined;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeVideo();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isVideoOpen]);

  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <SEO
        title="About Us | Inalgo Technologies — Digital Solutions & Software Engineering"
        description="Learn about Inalgo Technologies Private Limited—our story, vision, mission, core values, expertise in custom software, CRM, web development, digital marketing, and leadership team."
        canonicalUrl="https://inalgotech.vercel.app/about"
        openGraph={{
          url: "https://inalgotech.vercel.app/about",
          title: "About Us | Inalgo Technologies",
          description:
            "Building reliable, affordable, and fast-delivered custom software, CRM systems, websites, and digital growth solutions.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        twitter={{
          url: "https://inalgotech.vercel.app/about",
          title: "About Us | Inalgo Technologies",
          description:
            "Building reliable, affordable, and fast-delivered custom software, CRM systems, websites, and digital growth solutions.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        schemaOrg={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About Inalgo Technologies Private Limited",
          description:
            "Inalgo Technologies empowers businesses with custom software, CRM platforms, websites, mobile applications, and digital marketing.",
          url: "https://inalgotech.vercel.app/about",
          mainEntity: {
            "@type": "Organization",
            name: "Inalgo Technologies Private Limited",
            founder: {
              "@type": "Person",
              name: "Anmol Mishra",
              jobTitle: "Founder & CEO",
            },
          },
        }}
      />

      <main className="about-page">
        {/* ====================================================================
            1. COMPANY INTRODUCTION (HERO + OVERVIEW)
            ==================================================================== */}
        <section className="about-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="about-watermark" aria-hidden="true">
            INALGO
          </div>

          <div className="container hero-container">
            <div className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              <span>ABOUT INALGO TECHNOLOGIES</span>
            </div>

            <h1>
              Trusted Digital Partner for{" "}
              <span className="text-orange">Modern Business Growth.</span>
            </h1>

            <p className="lead">
              <strong>Inalgo Technologies Private Limited</strong> is a full-service
              technology and digital solutions company dedicated to turning ambitious
              business ideas into reliable websites, custom software, CRM
              platforms, mobile apps, and measurable marketing growth.
            </p>

            <div className="hero-actions">
              <Link to="/get-a-quote" className="hero-primary-btn">
                <span>Let&apos;s Build Together</span>
                <span aria-hidden="true">↗</span>
              </Link>

              <button
                type="button"
                className="hero-secondary-btn"
                onClick={openVideo}
              >
                <span className="hero-play-icon" aria-hidden="true">
                  ▶
                </span>
                <span>Watch Company Intro</span>
              </button>
            </div>

            {/* Trust Metrics Strip */}
            <div className="about-trust-strip" data-reveal>
              <div className="trust-metric">
                <strong>120+</strong>
                <span>Projects Delivered</span>
              </div>
              <div className="trust-metric">
                <strong>18+</strong>
                <span>Industries Served</span>
              </div>
              <div className="trust-metric">
                <strong>Fast</strong>
                <span>Agile Delivery</span>
              </div>
              <div className="trust-metric">
                <strong>24/7</strong>
                <span>Dedicated Support</span>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            2. OUR STORY & 6. WHY WE STARTED
            ==================================================================== */}
        <section className="about-section story-why-section">
          <div className="container">
            <div className="story-why-grid">
              {/* 2. Our Story */}
              <div className="glass-panel story-panel" data-reveal>
                <span className="section-eyebrow">02 · OUR STORY</span>
                <h2>
                  Innovation in Algorithms,{" "}
                  <span className="text-purple-gradient">
                    built for real businesses.
                  </span>
                </h2>
                <p>
                  Inalgo—short for <em>Innovation in Algorithms</em>—was
                  founded with a clear purpose: to make high-grade digital
                  engineering accessible to every business, from emerging
                  startups to established enterprises.
                </p>
                <p>
                  What began as a focused engineering initiative has grown into a
                  trusted technology partner helping companies across India and
                  beyond digitize operations, automate workflows, and scale
                  their online presence with confidence.
                </p>

                {/* Interactive Intro Video Card */}
                <div
                  className="video-card"
                  onClick={openVideo}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openVideo();
                    }
                  }}
                  aria-label="Play Inalgo introduction video"
                >
                  <video
                    ref={previewVideoRef}
                    className="video-image"
                    src={inalgoVideo}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                  <div className="video-overlay" />
                  <div className="play-button" aria-hidden="true">
                    <span className="play-button-inner">▶</span>
                  </div>
                  <div className="video-bottom-label">
                    <span>Inside Inalgo Technologies</span>
                    <span>Watch Reel</span>
                  </div>
                </div>
              </div>

              {/* 6. Why We Started */}
              <div className="glass-panel why-started-panel" data-reveal>
                <span className="section-eyebrow">06 · WHY WE STARTED</span>
                <h2>
                  Solving the problem of{" "}
                  <span className="text-orange">
                    slow &amp; overpriced development.
                  </span>
                </h2>
                <p>
                  Before starting Inalgo, we saw countless business owners
                  struggle with the same frustrating pattern in the software
                  market:
                </p>

                <div className="problem-solution-list">
                  <div className="ps-card problem">
                    <span className="ps-tag">THE MARKET GAP</span>
                    <h4>Inflated Agency Costs &amp; Endless Delays</h4>
                    <p>
                      Traditional agencies often quote prohibitive budgets, lock
                      clients into months-long development cycles, and deliver
                      rigid systems that fail to match daily operations.
                    </p>
                  </div>

                  <div className="ps-card solution">
                    <span className="ps-tag">THE INALGO SOLUTION</span>
                    <h4>Lean Sprints, Fair Pricing &amp; Rapid Launch</h4>
                    <p>
                      We streamlined the entire lifecycle—combining modular
                      architecture, modern full-stack frameworks, and transparent
                      milestone pricing so businesses launch production-ready
                      software in weeks instead of months.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            3. OUR VISION & 4. OUR MISSION
            ==================================================================== */}
        <section className="about-section vision-mission-section">
          <div className="container">
            <div className="vm-grid">
              <article className="glass-panel vm-card" data-reveal>
                <div className="vm-header">
                  <span className="vm-index">03</span>
                  <span className="section-eyebrow">OUR VISION</span>
                </div>
                <h2>
                  Where we are taking{" "}
                  <span className="text-purple-gradient">the future.</span>
                </h2>
                <p>
                  To become a globally trusted technology and AI innovation
                  partner—empowering organizations of every size to operate
                  smarter, automate intelligently, and compete at the highest
                  digital standard.
                </p>
              </article>

              <article className="glass-panel vm-card" data-reveal>
                <div className="vm-header">
                  <span className="vm-index">04</span>
                  <span className="section-eyebrow">OUR MISSION</span>
                </div>
                <h2>
                  Advancing businesses{" "}
                  <span className="text-orange">digitally.</span>
                </h2>
                <p>
                  To accelerate digital transformation by building custom,
                  high-performing websites, software, CRM platforms, and
                  data-driven marketing engines that deliver measurable revenue
                  and lasting operational efficiency.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ====================================================================
            5. OUR CORE VALUES
            ==================================================================== */}
        <section className="about-section values-section">
          <div className="section-watermark" aria-hidden="true">
            VALUES
          </div>
          <div className="container">
            <div className="section-heading-centered" data-reveal>
              <span className="section-eyebrow">05 · OUR CORE VALUES</span>
              <h2>
                Built on trust,{" "}
                <span className="text-orange">driven by standards.</span>
              </h2>
              <p>
                Four foundational principles guide every architecture decision,
                design review, and client partnership at Inalgo.
              </p>
            </div>

            <div className="values-grid">
              {CORE_VALUES.map((val) => (
                <article
                  key={val.code}
                  className="glass-panel value-card"
                  data-reveal
                >
                  <span className="value-code">{val.code}</span>
                  <h3>{val.title}</h3>
                  <p>{val.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            7. OUR EXPERTISE
            ==================================================================== */}
        <section className="about-section expertise-about-section">
          <div className="container">
            <div className="section-heading-centered" data-reveal>
              <span className="section-eyebrow">07 · OUR EXPERTISE</span>
              <h2>
                Core capabilities that{" "}
                <span className="text-purple-gradient">power growth.</span>
              </h2>
              <p>
                From custom software engineering and CRM automation to high-speed
                web development and digital marketing.
              </p>
            </div>

            <div className="expertise-about-grid">
              {EXPERTISE_AREAS.map((item) => (
                <article
                  key={item.title}
                  className="glass-panel exp-card"
                  data-reveal
                >
                  <span className="exp-tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <Link to={item.route} className="exp-link">
                    <span>Explore {item.title}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            8. OUR WORKING PHILOSOPHY
            ==================================================================== */}
        <section className="about-section philosophy-section">
          <div className="container">
            <div className="philosophy-box" data-reveal>
              <div className="philosophy-intro">
                <span className="section-eyebrow">
                  08 · OUR WORKING PHILOSOPHY
                </span>
                <h2>
                  A customized approach for{" "}
                  <span className="text-orange">every single client.</span>
                </h2>
                <p>
                  No two businesses share the exact same customers, team size,
                  or operational bottlenecks. We reject cookie-cutter shortcuts
                  in favor of tailored architecture and close collaboration.
                </p>
              </div>

              <div className="philosophy-steps">
                {PHILOSOPHY_PILLARS.map((pillar) => (
                  <div key={pillar.step} className="philosophy-item">
                    <span className="phil-num">{pillar.step}</span>
                    <div>
                      <h3>{pillar.title}</h3>
                      <p>{pillar.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            9. OUR TEAM
            ==================================================================== */}
        <section className="about-section team-section">
          <div className="section-watermark" aria-hidden="true">
            TEAM
          </div>
          <div className="container">
            <div className="section-heading-centered" data-reveal>
              <span className="section-eyebrow">09 · OUR TEAM</span>
              <h2>
                Led by builders who{" "}
                <span className="text-purple-gradient">ship real products.</span>
              </h2>
              <p>
                Meet the leadership and engineering minds turning client ideas
                into scalable software systems.
              </p>
            </div>

            <div className="team-grid">
              {/* Founder & CEO */}
              <article className="glass-panel team-card" data-reveal>
                <div className="team-avatar-col">
                  <div className="founder-avatar">
                    <img
                      src={Anmol}
                      alt="Anmol Mishra - Founder & CEO at Inalgo Technologies"
                      className="founder-img"
                    />
                  </div>
                  <span className="team-badge-pill">FOUNDER &amp; CEO</span>
                </div>

                <div className="team-info-col">
                  <h3>Anmol Mishra</h3>
                  <p className="team-focus">
                    Product Strategy · Full-Stack Engineering · AI Solutions
                  </p>
                  <p className="team-bio">
                    Anmol founded Inalgo Technologies to bridge the gap between
                    ambitious business ideas and practical, affordable software
                    execution. With hands-on expertise across full-stack web
                    development, AI agents, and product design, he leads client
                    strategy and end-to-end delivery.
                  </p>

                  <div className="founder-social">
                    <a
                      href="https://www.linkedin.com/in/anmolmishra09/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      aria-label="Anmol Mishra on LinkedIn"
                    >
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
                      </svg>
                    </a>

                    <a
                      href="https://github.com/anmolmishra09"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      aria-label="Anmol Mishra on GitHub"
                    >
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
                      </svg>
                    </a>

                    <a
                      href="https://instagram.com/anmolmishra09"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      aria-label="Anmol Mishra on Instagram"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm5.25-2.25a1.125 1.125 0 1 1 0 2.25 1.125 1.125 0 0 1 0-2.25Z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>

              {/* Chief Technology Officer */}
              <article className="glass-panel team-card" data-reveal>
                <div className="team-avatar-col">
                  <div className="founder-avatar cto-ring">
                    <img
                      src={Adarsh}
                      alt="Adarsh Mishra - Chief Technology Officer at Inalgo Technologies"
                      className="founder-img"
                    />
                  </div>
                  <span className="team-badge-pill purple">
                    CHIEF TECHNOLOGY OFFICER
                  </span>
                </div>

                <div className="team-info-col">
                  <h3>Adarsh Mishra</h3>
                  <p className="team-focus">
                    System Architecture · Cloud Infrastructure · Scalability
                  </p>
                  <p className="team-bio">
                    Adarsh leads backend engineering, cloud deployment, and
                    security architecture at Inalgo. He ensures every CRM, web
                    platform, and custom enterprise system is engineered for
                    reliability, data security, and high-traffic performance.
                  </p>

                  <div className="founder-social">
                    <a
                      href="https://www.linkedin.com/in/adarshmishra09/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      aria-label="Adarsh Mishra on LinkedIn"
                    >
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
                      </svg>
                    </a>

                    <a
                      href="https://github.com/adarshmishra09"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      aria-label="Adarsh Mishra on GitHub"
                    >
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
                      </svg>
                    </a>

                    <a
                      href="https://instagram.com/_aadarsh_mishra_90"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      aria-label="Adarsh Mishra on Instagram"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm5.25-2.25a1.125 1.125 0 1 1 0 2.25 1.125 1.125 0 0 1 0-2.25Z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ====================================================================
            10. CTA — LET'S BUILD SOMETHING TOGETHER
            ==================================================================== */}
        <CTASection
          badge="10 · START YOUR JOURNEY"
          title="Let's Build Something"
          titleHighlight="Together."
          description="Have a website, custom software, CRM, or digital marketing project in mind? Schedule a free consultation with our team and get a clear roadmap."
          buttonText="Get a Free Consultation"
          buttonLink="/get-a-quote"
          secondaryText="Explore Our Services"
          secondaryLink="/services"
        />

        {/* ====================================================================
            VIDEO MODAL
            ==================================================================== */}
        {isVideoOpen && (
          <div
            className="video-modal"
            onClick={closeVideo}
            role="dialog"
            aria-modal="true"
            aria-label="Inalgo introduction video"
          >
            <div
              className="video-modal-content"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="video-close-btn"
                onClick={closeVideo}
                aria-label="Close video"
              >
                ×
              </button>

              <div className="video-wrapper">
                <video
                  ref={modalVideoRef}
                  src={inalgoVideo}
                  controls
                  autoPlay
                  playsInline
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}

export default About;