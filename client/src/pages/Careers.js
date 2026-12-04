import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import CTASection from "../components/CTASection";
import "./Careers.css";

const OPEN_POSITIONS = [
  {
    id: 1,
    title: "Full Stack Developer",
    department: "Engineering",
    location: "Remote / Hybrid",
    type: "Full-time",
    experience: "0–2 years",
    isFresher: true,
    description:
      "Build scalable web applications, SaaS platforms, and REST APIs using React, Next.js, Node.js, and PostgreSQL.",
    requirements: [
      "Strong proficiency in React, JavaScript (ES6+), and Node.js",
      "Experience with PostgreSQL or MongoDB database design",
      "Knowledge of RESTful APIs, authentication, and Git workflows",
      "Familiarity with cloud deployment (AWS, Vercel, or Docker)",
      "Strong analytical and problem-solving mindset",
    ],
  },
  {
    id: 2,
    title: "React Native Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    experience: "0–2 years",
    isFresher: true,
    description:
      "Create smooth cross-platform mobile applications for Android and iOS using React Native and Expo.",
    requirements: [
      "Hands-on experience with React Native and Expo Router",
      "Understanding of mobile UI/UX patterns and responsive layouts",
      "Integration of REST APIs, push notifications, and offline storage",
      "Familiarity with Google Play Store & App Store build pipelines",
      "Clean, modular component architecture",
    ],
  },
  {
    id: 3,
    title: "UI/UX Designer",
    department: "Design",
    location: "Remote / Hybrid",
    type: "Full-time",
    experience: "0–2 years",
    isFresher: true,
    description:
      "Design modern web interfaces, mobile app flows, brand identities, and reusable Figma design systems.",
    requirements: [
      "Proficiency in Figma, wireframing, and interactive prototyping",
      "Portfolio showcasing web, mobile, or branding projects",
      "Strong grasp of typography, color hierarchy, and accessibility",
      "Ability to collaborate closely with frontend developers",
      "Attention to micro-interactions and visual polish",
    ],
  },
  {
    id: 4,
    title: "DevOps & Cloud Engineer",
    department: "Operations",
    location: "Remote",
    type: "Full-time",
    experience: "0–2 years",
    isFresher: false,
    description:
      "Automate CI/CD pipelines, manage containerized workloads, and maintain high-availability cloud infrastructure.",
    requirements: [
      "Experience with Docker, Linux administration, and Nginx",
      "Proficiency in CI/CD automation (GitHub Actions)",
      "Working knowledge of AWS or Google Cloud services",
      "Understanding of monitoring, logging, and SSL/security hardening",
      "Scripting ability in Bash or Python",
    ],
  },
  {
    id: 5,
    title: "AI / ML & Data Engineer",
    department: "Analytics",
    location: "Remote / Hybrid",
    type: "Full-time",
    experience: "0–2 years",
    isFresher: true,
    description:
      "Build RAG pipelines, AI customer support agents, and data analytics workflows using Python and modern LLM frameworks.",
    requirements: [
      "Strong Python programming and FastAPI backend fundamentals",
      "Familiarity with LLM orchestration (LangChain / LangGraph) and vector databases",
      "Knowledge of SQL, Pandas, and data preprocessing pipelines",
      "Understanding of model evaluation and prompt engineering",
      "Eagerness to ship production AI features",
    ],
  },
  {
    id: 6,
    title: "Digital Marketing & SEO Specialist",
    department: "Marketing",
    location: "Remote",
    type: "Full-time",
    experience: "0–2 years",
    isFresher: true,
    description:
      "Plan and execute technical SEO, Google/Meta ad campaigns, and lead-generation funnels for client brands.",
    requirements: [
      "Practical understanding of On-Page, Off-Page, and Technical SEO",
      "Experience with Google Search Console, GA4, and keyword research",
      "Familiarity with Meta Ads Manager and Google Ads campaigns",
      "Strong copywriting and campaign reporting skills",
      "Data-driven focus on conversion rate optimization",
    ],
  },
  {
    id: 7,
    title: "Junior Frontend Developer",
    department: "Engineering",
    location: "Remote / Hybrid",
    type: "Full-time",
    experience: "0 years (Fresher)",
    isFresher: true,
    description:
      "Kickstart your frontend engineering career building responsive interfaces with mentorship from senior engineers.",
    requirements: [
      "Solid foundation in semantic HTML5, modern CSS3, and JavaScript",
      "Basic familiarity with React components, hooks, and routing",
      "Understanding of responsive mobile-first design",
      "Clean code habits and willingness to learn quickly",
      "Good communication and teamwork skills",
    ],
  },
  {
    id: 8,
    title: "Junior Python Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    experience: "0 years (Fresher)",
    isFresher: true,
    description:
      "Develop backend APIs, automation scripts, and data integrations with hands-on guidance on real client projects.",
    requirements: [
      "Strong foundation in Python and object-oriented programming",
      "Basic understanding of FastAPI, Flask, or Django",
      "Knowledge of relational databases (PostgreSQL / MySQL)",
      "Familiarity with Git and REST API testing",
      "Proactive problem-solving attitude",
    ],
  },
  {
    id: 9,
    title: "Trainee Software Engineer",
    department: "Engineering",
    location: "Noida / Hybrid",
    type: "Full-time",
    experience: "0 years (Fresher)",
    isFresher: true,
    description:
      "Join our structured engineering onboarding program and contribute to full-stack web, CRM, and AI products.",
    requirements: [
      "B.Tech / BCA / B.Sc in Computer Science or equivalent technical background",
      "Proficiency in at least one programming language (JS, Python, or Java)",
      "Understanding of data structures, algorithms, and OOP",
      "Strong analytical and debugging skills",
      "Enthusiasm for building real-world software products",
    ],
  },
  {
    id: 10,
    title: "Content Writer Intern",
    department: "Marketing",
    location: "Remote",
    type: "Internship",
    experience: "0 years (Fresher)",
    isFresher: true,
    description:
      "Write clear, engaging technical blogs, website copy, case studies, and social media content.",
    requirements: [
      "Strong English writing, editing, and research skills",
      "Basic understanding of SEO-friendly content structure",
      "Ability to explain software and business concepts simply",
      "Attention to detail and deadline consistency",
      "Writing samples or blog links (preferred)",
    ],
  },
  {
    id: 11,
    title: "UI/UX Design Intern",
    department: "Design",
    location: "Remote",
    type: "Internship",
    experience: "0 years (Fresher)",
    isFresher: true,
    description:
      "Learn end-to-end product design by crafting wireframes, landing pages, and brand creatives alongside our design lead.",
    requirements: [
      "Basic working knowledge of Figma or Adobe Creative tools",
      "Understanding of visual hierarchy, spacing, and color contrast",
      "Sample UI screens, redesign concepts, or college design work",
      "Curiosity and openness to iterative design feedback",
      "Strong eye for modern web aesthetics",
    ],
  },
];

const BENEFITS = [
  {
    code: "01",
    title: "Competitive Compensation",
    description:
      "Fair, transparent salary packages and performance incentives aligned with your skills and impact.",
  },
  {
    code: "02",
    title: "Remote & Hybrid Flexibility",
    description:
      "Work remotely or in hybrid mode with outcome-driven schedules and async collaboration.",
  },
  {
    code: "03",
    title: "Hands-On Mentorship",
    description:
      "Direct code reviews, architecture walkthroughs, and guidance from experienced builders.",
  },
  {
    code: "04",
    title: "Modern Tech Stack",
    description:
      "Ship real products using React, Next.js, Node.js, Python, FastAPI, PostgreSQL, and AI agents.",
  },
  {
    code: "05",
    title: "Fast Career Progression",
    description:
      "Merit-based growth path where ownership and delivery speed translate directly into leadership roles.",
  },
  {
    code: "06",
    title: "Learning & Certification Support",
    description:
      "Access to curated courses, developer tools, and continuous skill-upgradation resources.",
  },
];

const DEPARTMENTS = [
  "All",
  "Engineering",
  "Design",
  "Analytics",
  "Marketing",
  "Operations",
];

function Careers() {
  const [selectedDept, setSelectedDept] = useState("All");
  const [freshersOnly, setFreshersOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    experience: "",
    portfolio: "",
    resume: null,
    coverLetter: "",
  });

  const filteredPositions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return OPEN_POSITIONS.filter((pos) => {
      const matchesDept =
        selectedDept === "All" || pos.department === selectedDept;
      const matchesFresher = !freshersOnly || Boolean(pos.isFresher);
      const matchesSearch =
        !query ||
        [pos.title, pos.department, pos.location, pos.type, pos.description]
          .join(" ")
          .toLowerCase()
          .includes(query);

      return matchesDept && matchesFresher && matchesSearch;
    });
  }, [selectedDept, freshersOnly, searchQuery]);

  const openApplyForm = (position) => {
    setSelectedPosition(position);
    setSubmitted(false);
    setShowModal(true);
  };

  const closeApplyForm = () => {
    setShowModal(false);
    setSelectedPosition(null);
    setSubmitted(false);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      experience: "",
      portfolio: "",
      resume: null,
      coverLetter: "",
    });
  };

  // Lock body scroll & support Escape key when modal is open
  useEffect(() => {
    if (!showModal) return undefined;

    document.body.style.overflow = "hidden";
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeApplyForm();
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showModal]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      resume: e.target.files?.[0] || null,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <SEO
        title="Careers | Join Inalgo Technologies — Engineering, Design & AI Roles"
        description="Explore open positions at Inalgo Technologies Private Limited. We're hiring Full Stack Developers, React Native Developers, UI/UX Designers, AI Engineers, and Freshers."
        canonicalUrl="https://inalgotech.vercel.app/careers"
        openGraph={{
          url: "https://inalgotech.vercel.app/careers",
          title: "Careers | Inalgo Technologies",
          description:
            "Build modern software, websites, CRM platforms, and AI systems with Inalgo Technologies. Freshers and experienced builders welcome.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        twitter={{
          url: "https://inalgotech.vercel.app/careers",
          title: "Careers | Inalgo Technologies",
          description:
            "Build modern software, websites, CRM platforms, and AI systems with Inalgo Technologies.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <main className="careers-page">
        {/* ====================================================================
            HERO SECTION
            ==================================================================== */}
        <section className="careers-hero">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="careers-watermark" aria-hidden="true">
            CAREERS
          </div>

          <div className="container careers-hero-content">
            <span className="careers-pill">
              <span className="careers-dot" aria-hidden="true" />
              <span>WE&apos;RE HIRING · FRESHERS &amp; EXPERIENCED</span>
            </span>

            <h1>
              Build the Future of{" "}
              <span className="text-orange">Digital Engineering.</span>
            </h1>

            <p className="lead">
              Join a fast-moving team of developers, designers, and AI builders
              creating production-ready websites, custom software, and
              intelligent automation for growing businesses.
            </p>

            <div className="careers-hero-actions">
              <a href="#open-positions" className="btn-orange-primary">
                <span>View Open Positions ({OPEN_POSITIONS.length})</span>
                <span aria-hidden="true">↓</span>
              </a>
              <Link to="/about" className="btn-glass-secondary">
                <span>Learn About Our Culture</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ====================================================================
            WHY WORK WITH US (BENEFITS)
            ==================================================================== */}
        <section className="why-join-section">
          <div className="container">
            <div className="section-header-center">
              <span className="section-eyebrow">LIFE AT INALGO</span>
              <h2>
                Why builders choose{" "}
                <span className="text-purple-gradient">Inalgo Technologies.</span>
              </h2>
              <p className="section-subtitle">
                We foster an environment focused on real ownership, clean
                engineering, and continuous growth.
              </p>
            </div>

            <div className="benefits-grid">
              {BENEFITS.map((benefit) => (
                <article key={benefit.code} className="benefit-card">
                  <span className="benefit-code">{benefit.code}</span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            OPEN POSITIONS DIRECTORY
            ==================================================================== */}
        <section id="open-positions" className="positions-section">
          <div className="container">
            <div className="section-header-center">
              <span className="section-eyebrow">OPEN ROLES</span>
              <h2>
                Find your next{" "}
                <span className="text-orange">career opportunity.</span>
              </h2>
              <p className="section-subtitle">
                Explore current openings across engineering, design, AI, and
                marketing—including dedicated fresher &amp; internship tracks.
              </p>
            </div>

            {/* Filter & Search Bar */}
            <div className="positions-controls">
              <div className="positions-search">
                <input
                  type="search"
                  placeholder="Search roles, skills, or locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search open positions"
                />
              </div>

              <label className="fresher-toggle">
                <input
                  type="checkbox"
                  checked={freshersOnly}
                  onChange={(e) => setFreshersOnly(e.target.checked)}
                />
                <span>Freshers &amp; Internships Only</span>
              </label>
            </div>

            <div
              className="dept-tabs"
              role="tablist"
              aria-label="Filter positions by department"
            >
              {DEPARTMENTS.map((dept) => {
                const isActive = selectedDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`dept-tab ${isActive ? "active" : ""}`}
                    onClick={() => setSelectedDept(dept)}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>

            {/* Positions List */}
            {filteredPositions.length > 0 ? (
              <div className="positions-list">
                {filteredPositions.map((position) => (
                  <article key={position.id} className="position-card">
                    <div className="position-header">
                      <div className="title-with-badge">
                        <h3>{position.title}</h3>
                        {position.isFresher && (
                          <span className="fresher-badge">
                            Freshers Welcome
                          </span>
                        )}
                      </div>

                      <div className="position-meta">
                        <span className="meta-pill">{position.department}</span>
                        <span className="meta-pill">{position.location}</span>
                        <span className="meta-pill">{position.type}</span>
                        <span className="meta-pill">
                          Exp: {position.experience}
                        </span>
                      </div>
                    </div>

                    <p className="position-description">
                      {position.description}
                    </p>

                    <div className="position-requirements">
                      <h4>Key Requirements</h4>
                      <ul>
                        {position.requirements.map((req, index) => (
                          <li key={index}>{req}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="position-footer">
                      <button
                        type="button"
                        onClick={() => openApplyForm(position)}
                        className="apply-btn-custom"
                      >
                        <span>Apply for this Role</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="positions-empty">
                <h3>No matching roles found</h3>
                <p>
                  Try clearing your search or switching to another department
                  tab.
                </p>
                <button
                  type="button"
                  className="btn-orange-primary"
                  onClick={() => {
                    setSelectedDept("All");
                    setFreshersOnly(false);
                    setSearchQuery("");
                  }}
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ====================================================================
            BOTTOM CTA
            ==================================================================== */}
        <CTASection
          badge="TALENT NETWORK"
          title="Don't See a"
          titleHighlight="Perfect Role Yet?"
          description="We're always excited to meet passionate engineers, designers, and problem-solvers. Send us your resume and portfolio for upcoming openings."
          buttonText="Send Your Resume"
          buttonLink="/contact"
          secondaryText="Explore Our Work"
          secondaryLink="/portfolio"
        />

        {/* ====================================================================
            APPLICATION MODAL
            ==================================================================== */}
        {showModal && selectedPosition && (
          <div
            className="modal-overlay"
            onClick={closeApplyForm}
            role="dialog"
            aria-modal="true"
            aria-labelledby="apply-modal-title"
          >
            <div
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                onClick={closeApplyForm}
                aria-label="Close application modal"
              >
                ×
              </button>

              {submitted ? (
                <div className="application-success">
                  <div className="success-check" aria-hidden="true">
                    ✓
                  </div>
                  <h3>Application Received!</h3>
                  <p>
                    Thank you, <strong>{formData.fullName}</strong>. Your
                    application for <strong>{selectedPosition.title}</strong>{" "}
                    has been recorded. Our hiring team will review your profile
                    and reach out via email or phone.
                  </p>
                  <button
                    type="button"
                    onClick={closeApplyForm}
                    className="btn-orange-primary"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <span className="modal-eyebrow">CAREER APPLICATION</span>
                  <h2 id="apply-modal-title">
                    Apply for {selectedPosition.title}
                  </h2>
                  <p className="modal-subtitle">
                    {selectedPosition.department} · {selectedPosition.location} ·{" "}
                    {selectedPosition.type}
                  </p>

                  <form onSubmit={handleSubmit} className="apply-form">
                    <div className="form-group">
                      <label htmlFor="fullName">Full Name *</label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="email">Email Address *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="you@example.com"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="phone">Phone / WhatsApp *</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="experience">Total Experience *</label>
                        <input
                          type="text"
                          id="experience"
                          name="experience"
                          value={formData.experience}
                          onChange={handleInputChange}
                          required
                          placeholder="e.g., Fresher / 1.5 years"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="portfolio">
                          GitHub / Portfolio / LinkedIn URL
                        </label>
                        <input
                          type="url"
                          id="portfolio"
                          name="portfolio"
                          value={formData.portfolio}
                          onChange={handleInputChange}
                          placeholder="https://github.com/username"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="resume">Resume / CV *</label>
                      <input
                        type="file"
                        id="resume"
                        name="resume"
                        onChange={handleFileChange}
                        required
                        accept=".pdf,.doc,.docx"
                        className="file-input"
                      />
                      <small>Accepted formats: PDF, DOC, DOCX (Max 5MB)</small>
                    </div>

                    <div className="form-group">
                      <label htmlFor="coverLetter">
                        Why would you like to join Inalgo?
                      </label>
                      <textarea
                        id="coverLetter"
                        name="coverLetter"
                        value={formData.coverLetter}
                        onChange={handleInputChange}
                        rows="4"
                        placeholder="Share your projects, skills, or availability..."
                      />
                    </div>

                    <div className="form-actions">
                      <button
                        type="button"
                        onClick={closeApplyForm}
                        className="btn-glass-secondary"
                      >
                        Cancel
                      </button>
                      <button type="submit" className="btn-orange-primary">
                        Submit Application
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        )}
      </main>
    </>
  );
}

export default Careers;