import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import "./Blog.css";

const BLOG_POSTS = [
  {
    id: 1,
    slug: "future-of-web-development-2026",
    title: "The Future of Web Development in 2026",
    author: "Inalgo Team",
    date: "March 1, 2026",
    category: "Technology",
    readTime: "5 min read",
    code: "01",
    tag: "Trending",
    excerpt:
      "Explore the technologies, architectures, and development practices shaping the next generation of fast, intelligent digital products.",
    tags: ["Web Development", "Technology", "Frontend"],
    content: [
      {
        heading: "Web applications are becoming intelligent workflows",
        text: "Modern web applications are moving beyond static brochures. AI-assisted customer support, instant search, real-time notifications, and automated lead routing are now essential parts of production business platforms.",
      },
      {
        heading: "Performance and Core Web Vitals remain critical",
        text: "Users expect pages to load immediately across mobile and desktop connections. Engineering teams focus on optimized assets, clean rendering, edge caching, and lean client-side bundles.",
      },
      {
        heading: "Faster iteration from concept to production",
        text: "Modular component systems and automated testing allow businesses to launch validated web platforms in weeks rather than months while keeping codebases maintainable.",
      },
    ],
  },
  {
    id: 2,
    slug: "building-scalable-saas-applications",
    title: "Building Scalable SaaS Applications",
    author: "Inalgo Engineering",
    date: "February 28, 2026",
    category: "Development",
    readTime: "8 min read",
    code: "02",
    tag: "Guide",
    excerpt:
      "A practical overview of multi-tenant architecture, relational databases, APIs, caching, and deployment strategies for SaaS products.",
    tags: ["SaaS", "Architecture", "Backend"],
    content: [
      {
        heading: "Establish clear architectural boundaries",
        text: "A scalable SaaS platform separates business logic, database access, role-based authentication, background job queues, and third-party integrations so each layer can evolve cleanly.",
      },
      {
        heading: "Model your database for growth",
        text: "Proper indexing, tenant isolation, query optimization, and connection pooling ensure consistent speed as customers, orders, and records scale.",
      },
      {
        heading: "Build observability from day one",
        text: "Structured logs, uptime checks, and error tracking give engineering teams the visibility needed to resolve issues before they impact customers.",
      },
    ],
  },
  {
    id: 3,
    slug: "mobile-first-design-strategies",
    title: "Mobile-First Design Strategies for Modern Businesses",
    author: "Inalgo Design Team",
    date: "February 25, 2026",
    category: "Design",
    readTime: "6 min read",
    code: "03",
    tag: "Design",
    excerpt:
      "Learn how a mobile-first UI/UX process creates cleaner, faster, and higher-converting digital experiences across every screen size.",
    tags: ["UI/UX", "Mobile", "Design"],
    content: [
      {
        heading: "Prioritize clarity on smaller screens first",
        text: "Designing for handheld viewports forces teams to highlight the primary message, core actions, and key navigation without visual clutter.",
      },
      {
        heading: "Design ergonomic touch interactions",
        text: "Buttons, forms, drawers, and cards need generous touch targets, readable contrast, and predictable feedback on mobile devices.",
      },
      {
        heading: "Adapt layout and density progressively",
        text: "True responsive design goes beyond shrinking columns—it tailors typography, spacing, and navigation flows to match how users browse on phones versus desktops.",
      },
    ],
  },
  {
    id: 4,
    slug: "ai-machine-learning-business",
    title: "Practical AI & Automation for Growing Businesses",
    author: "Inalgo AI Team",
    date: "February 20, 2026",
    category: "AI/ML",
    readTime: "10 min read",
    code: "04",
    tag: "Trending",
    excerpt:
      "Discover how businesses use AI assistants, RAG knowledge bases, and workflow automation to save hours and respond faster.",
    tags: ["Artificial Intelligence", "Automation", "Business"],
    content: [
      {
        heading: "AI is moving into everyday business operations",
        text: "Companies are deploying AI assistants for 24/7 customer inquiry handling, document search, automated follow-ups, and internal reporting.",
      },
      {
        heading: "Clean knowledge and data quality matter",
        text: "Reliable AI responses depend on well-structured product catalogs, FAQs, and databases connected through retrieval pipelines.",
      },
      {
        heading: "Keep human oversight in key workflows",
        text: "The best business AI systems combine automated speed with clear escalation paths to human sales or support teams.",
      },
    ],
  },
  {
    id: 5,
    slug: "cybersecurity-best-practices",
    title: "Application Security Best Practices Every Business Should Know",
    author: "Inalgo Security Team",
    date: "February 15, 2026",
    category: "Security",
    readTime: "7 min read",
    code: "05",
    tag: "Important",
    excerpt:
      "Essential security principles covering authentication, role-based access control, API protection, backups, and data privacy.",
    tags: ["Cybersecurity", "Security", "Enterprise"],
    content: [
      {
        heading: "Enforce strong identity and role controls",
        text: "Token-based authentication, OTP verification, and role-based access control (RBAC) ensure staff and customers only access authorized data.",
      },
      {
        heading: "Harden API and form boundaries",
        text: "Every public endpoint should validate inputs, sanitize payloads, enforce HTTPS/SSL encryption, and apply rate limiting.",
      },
      {
        heading: "Maintain automated backups and recovery",
        text: "Scheduled database backups and environment separation protect business continuity against accidental data loss.",
      },
    ],
  },
  {
    id: 6,
    slug: "cloud-deployment-guide",
    title: "A Practical Cloud Deployment & Scaling Guide",
    author: "Inalgo Cloud Team",
    date: "February 10, 2026",
    category: "Cloud",
    readTime: "12 min read",
    code: "06",
    tag: "Guide",
    excerpt:
      "Understand how modern cloud hosting, containers, and automated CI/CD pipelines keep web and mobile backends fast and reliable.",
    tags: ["Cloud", "DevOps", "Infrastructure"],
    content: [
      {
        heading: "Match infrastructure to workload needs",
        text: "Combining global edge CDNs for frontends with managed cloud compute and databases keeps costs predictable while maintaining speed.",
      },
      {
        heading: "Standardize environments with containers",
        text: "Containerized deployments eliminate 'works on my machine' surprises and simplify staging-to-production releases.",
      },
      {
        heading: "Review performance and costs regularly",
        text: "Caching frequent queries with Redis and optimizing media delivery keeps cloud bills lean as traffic grows.",
      },
    ],
  },
  {
    id: 7,
    slug: "generative-ai-enterprise-applications",
    title: "Connecting AI Agents with Enterprise Knowledge (RAG)",
    author: "Inalgo AI Lab",
    date: "February 5, 2026",
    category: "AI/ML",
    readTime: "9 min read",
    code: "07",
    tag: "AI",
    excerpt:
      "How organizations combine language models, vector search, and business APIs to build grounded, accurate AI assistants.",
    tags: ["GenAI", "LLM", "RAG"],
    content: [
      {
        heading: "Move beyond generic chatbots",
        text: "An AI assistant becomes genuinely valuable when connected to your actual service catalog, pricing rules, and CRM webhooks.",
      },
      {
        heading: "Grounded retrieval improves accuracy",
        text: "Retrieval-Augmented Generation (RAG) fetches verified company documents at query time so answers reflect your current offerings.",
      },
      {
        heading: "Measure latency and user satisfaction",
        text: "Streaming responses and clear fallback prompts create a responsive, trustworthy experience for visitors.",
      },
    ],
  },
  {
    id: 8,
    slug: "modern-react-architecture",
    title: "Modern React Architecture: From Components to Systems",
    author: "Inalgo Frontend Team",
    date: "January 30, 2026",
    category: "Development",
    readTime: "8 min read",
    code: "08",
    tag: "Engineering",
    excerpt:
      "A practical look at modular component design, routing, SEO metadata, and maintainable React applications.",
    tags: ["React", "Frontend", "JavaScript"],
    content: [
      {
        heading: "Separate data catalogs from UI presentation",
        text: "Keeping structured content in dedicated modules makes pages easier to update, search, and scale without duplicating markup.",
      },
      {
        heading: "Keep state predictable and lightweight",
        text: "Using clean React hooks and URL query parameters for filters and articles keeps navigation shareable and fast.",
      },
      {
        heading: "Maintain visual consistency with design tokens",
        text: "Shared CSS custom properties for colors, typography, spacing, and borders unify the entire user interface.",
      },
    ],
  },
  {
    id: 9,
    slug: "designing-high-converting-digital-products",
    title: "Designing High-Converting Business Websites & Landing Pages",
    author: "Inalgo Product Team",
    date: "January 25, 2026",
    category: "Design",
    readTime: "6 min read",
    code: "09",
    tag: "Product",
    excerpt:
      "Practical UI/UX principles for communicating value clearly, building trust, and converting visitors into qualified leads.",
    tags: ["Product Design", "UX", "Conversion"],
    content: [
      {
        heading: "Communicate value in the first five seconds",
        text: "Visitors should immediately understand what you offer, who it helps, and how to request a quote or consultation.",
      },
      {
        heading: "Reduce friction in inquiry forms",
        text: "Short forms, clear service selectors, and direct WhatsApp options significantly increase visitor follow-through.",
      },
      {
        heading: "Back claims with real proof",
        text: "Live project portfolios, transparent pricing tiers, and clear FAQs remove hesitation before a buyer reaches out.",
      },
    ],
  },
  {
    id: 10,
    slug: "whatsapp-crm-lead-automation",
    title: "How WhatsApp & CRM Automation Transforms Lead Conversion",
    author: "Inalgo Growth Team",
    date: "January 20, 2026",
    category: "Technology",
    readTime: "7 min read",
    code: "10",
    tag: "CRM",
    excerpt:
      "Why connecting website forms and ads directly to a Lead CRM and WhatsApp API prevents lead leakage and speeds up sales.",
    tags: ["CRM", "WhatsApp API", "Lead Generation"],
    content: [
      {
        heading: "Speed to lead determines conversion",
        text: "Responding to an inquiry within minutes instead of hours dramatically increases the chance of booking a consultation or sale.",
      },
      {
        heading: "Centralize every channel in one pipeline",
        text: "Bringing website inquiries, Meta/Google ads, and WhatsApp chats into one dashboard prevents prospects from slipping through spreadsheets.",
      },
      {
        heading: "Automate follow-up reminders",
        text: "Scheduled reminders and status stages keep sales teams accountable until every deal is closed.",
      },
    ],
  },
];

const CATEGORIES = [
  "All",
  "Technology",
  "Development",
  "Design",
  "AI/ML",
  "Security",
  "Cloud",
];

function Blog() {
  const location = useLocation();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [savedOnly, setSavedOnly] = useState(false);
  const [visible, setVisible] = useState(6);
  const [liked, setLiked] = useState({});
  const [bookmarked, setBookmarked] = useState({});
  const [copiedSlug, setCopiedSlug] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");

  const articleSlug = new URLSearchParams(location.search).get("article");

  const activeArticle = useMemo(
    () => BLOG_POSTS.find((post) => post.slug === articleSlug),
    [articleSlug]
  );

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        category === "All" || post.category === category;
      const matchesSaved = !savedOnly || Boolean(bookmarked[post.id]);

      const searchableText = [
        post.title,
        post.excerpt,
        post.category,
        post.author,
        ...post.tags,
      ]
        .join(" ")
        .toLowerCase();

      return (
        matchesCategory && matchesSaved && searchableText.includes(query)
      );
    });
  }, [search, category, savedOnly, bookmarked]);

  useEffect(() => {
    setVisible(6);
  }, [search, category, savedOnly]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [articleSlug]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        documentHeight > 0
          ? Math.min((scrollTop / documentHeight) * 100, 100)
          : 0;

      document.documentElement.style.setProperty(
        "--reading-progress",
        `${progress}%`
      );
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLike = (id) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleBookmark = (id) => {
    setBookmarked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openArticle = (slug) => {
    navigate(`/blog?article=${slug}`);
  };

  const closeArticle = () => {
    navigate("/blog");
  };

  const shareArticle = async (post) => {
    const url = `${window.location.origin}/blog?article=${post.slug}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopiedSlug(post.slug);
      window.setTimeout(() => setCopiedSlug(""), 2500);
    } catch {
      // Clipboard blocked silently
    }
  };

  const subscribe = (event) => {
    event.preventDefault();
    const email = newsletterEmail.trim();

    if (!email) {
      setNewsletterMessage("Please enter your email address.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setNewsletterMessage("Please enter a valid email address.");
      return;
    }

    setNewsletterMessage(
      "Subscribed! Practical engineering and growth insights will arrive in your inbox."
    );
    setNewsletterEmail("");
  };

  const relatedPosts = activeArticle
    ? BLOG_POSTS.filter(
        (post) =>
          post.id !== activeArticle.id &&
          post.category === activeArticle.category
      ).slice(0, 3)
    : [];

  /* ========================================================================
     SINGLE ARTICLE READER VIEW
     ======================================================================== */
  if (activeArticle) {
    return (
      <>
        <SEO
          title={`${activeArticle.title} | Inalgo Technologies Blog`}
          description={activeArticle.excerpt}
          canonicalUrl={`https://inalgotech.vercel.app/blog?article=${activeArticle.slug}`}
          openGraph={{
            url: `https://inalgotech.vercel.app/blog?article=${activeArticle.slug}`,
            title: activeArticle.title,
            description: activeArticle.excerpt,
            image: "https://inalgotech.vercel.app/logo.png",
          }}
        />

        <div className="blog-page article-view">
          <div className="reading-bar" aria-hidden="true" />

          <main className="article-page">
            <div className="blog-container article-container">
              <button
                type="button"
                className="back-button"
                onClick={closeArticle}
              >
                ← Back to All Articles
              </button>

              <div className="article-category-badge">
                {activeArticle.category}
              </div>

              <h1>{activeArticle.title}</h1>

              <p className="article-excerpt">{activeArticle.excerpt}</p>

              <div className="article-meta">
                <span>By {activeArticle.author}</span>
                <span>•</span>
                <span>{activeArticle.date}</span>
                <span>•</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <div className="article-toolbar">
                <button
                  type="button"
                  className={liked[activeArticle.id] ? "active" : ""}
                  onClick={() => toggleLike(activeArticle.id)}
                >
                  {liked[activeArticle.id] ? "♥ Liked" : "♡ Like"}
                </button>

                <button
                  type="button"
                  className={bookmarked[activeArticle.id] ? "active" : ""}
                  onClick={() => toggleBookmark(activeArticle.id)}
                >
                  {bookmarked[activeArticle.id] ? "★ Saved" : "☆ Save"}
                </button>

                <button
                  type="button"
                  onClick={() => shareArticle(activeArticle)}
                >
                  {copiedSlug === activeArticle.slug
                    ? "✓ Link Copied"
                    : "↗ Share Article"}
                </button>
              </div>

              <article className="article-content">
                {activeArticle.content.map((section, index) => (
                  <section key={index}>
                    <h2>{section.heading}</h2>
                    <p>{section.text}</p>
                  </section>
                ))}

                <div className="article-tags">
                  {activeArticle.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </div>
              </article>

              {/* Inline Article CTA */}
              <div className="article-cta-box">
                <div>
                  <h3>Need help implementing this for your business?</h3>
                  <p>
                    Talk with Inalgo Technologies about custom websites, CRM
                    automation, or AI systems.
                  </p>
                </div>
                <Link to="/get-a-quote" className="btn-orange-primary">
                  Get a Free Consultation →
                </Link>
              </div>

              {relatedPosts.length > 0 && (
                <section className="related-section">
                  <div className="section-heading">
                    <span>EXPLORE MORE</span>
                    <h2>Related Articles</h2>
                  </div>

                  <div className="related-grid">
                    {relatedPosts.map((post) => (
                      <article className="related-card" key={post.id}>
                        <span className="rel-cat">{post.category}</span>
                        <h3>{post.title}</h3>
                        <p>{post.excerpt}</p>
                        <button
                          type="button"
                          onClick={() => openArticle(post.slug)}
                        >
                          Read article →
                        </button>
                      </article>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </main>

          <NewsletterBlock
            email={newsletterEmail}
            setEmail={setNewsletterEmail}
            message={newsletterMessage}
            subscribe={subscribe}
          />
        </div>
      </>
    );
  }

  /* ========================================================================
     MAIN BLOG DIRECTORY VIEW
     ======================================================================== */
  return (
    <div className="blog-page">
      <SEO
        title="Blog & Resources | Engineering, AI, CRM & SEO Insights — Inalgo Technologies"
        description="Practical guides, engineering insights, CRM automation tips, and SEO strategies from the Inalgo Technologies team."
        canonicalUrl="https://inalgotech.vercel.app/blog"
        openGraph={{
          url: "https://inalgotech.vercel.app/blog",
          title: "Blog & Resources | Inalgo Technologies",
          description:
            "Practical guides, engineering insights, CRM automation tips, and SEO strategies from Inalgo Technologies.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <div className="reading-bar" aria-hidden="true" />

      {/* HERO */}
      <section className="blog-hero">
        <div className="hero-radial-orange" aria-hidden="true" />
        <div className="hero-radial-purple" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="blog-watermark" aria-hidden="true">
          INSIGHTS
        </div>

        <div className="blog-container blog-hero-inner">
          <span className="blog-pill">
            <span className="blog-dot" aria-hidden="true" />
            <span>INALGO BLOG &amp; KNOWLEDGE HUB</span>
          </span>

          <h1>
            Ideas &amp; Guides That Move{" "}
            <span className="text-orange">Businesses Forward.</span>
          </h1>

          <p className="blog-lead">
            Practical engineering guides, AI &amp; CRM automation strategies,
            UI/UX principles, and digital growth insights from the Inalgo team.
          </p>
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      <section className="featured-blog">
        <div className="blog-container">
          <div className="featured-content">
            <div className="featured-copy">
              <span className="featured-label">FEATURED ARTICLE</span>

              <div className="featured-category">
                {BLOG_POSTS[0].category} · {BLOG_POSTS[0].readTime}
              </div>

              <h2>{BLOG_POSTS[0].title}</h2>

              <p>{BLOG_POSTS[0].excerpt}</p>

              <div className="featured-meta">
                <span>By {BLOG_POSTS[0].author}</span>
                <span>•</span>
                <span>{BLOG_POSTS[0].date}</span>
              </div>

              <button
                type="button"
                className="btn-orange-primary"
                onClick={() => openArticle(BLOG_POSTS[0].slug)}
              >
                Read Full Article →
              </button>
            </div>

            <div className="featured-visual" aria-hidden="true">
              <div className="featured-code-card">
                <span>ARTICLE 01</span>
                <strong>2026 Web &amp; AI Architecture</strong>
                <small>Performance · Automation · Scale</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH & CATEGORY FILTERS */}
      <section className="blog-controls-section">
        <div className="blog-container">
          <div className="blog-controls">
            <div className="search-wrapper">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Search articles, topics, or keywords..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search articles"
              />

              {search && (
                <button
                  type="button"
                  className="clear-search"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="controls-right">
              <button
                type="button"
                className={`saved-filter-btn ${savedOnly ? "active" : ""}`}
                onClick={() => setSavedOnly((prev) => !prev)}
              >
                ★ Saved ({Object.values(bookmarked).filter(Boolean).length})
              </button>

              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                aria-label="Filter by category"
              >
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            className="category-pills"
            role="tablist"
            aria-label="Article categories"
          >
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={category === item}
                className={category === item ? "selected" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ARTICLES GRID */}
      <section className="blog-content">
        <div className="blog-container">
          <div className="results-header">
            <div>
              <span className="section-kicker">LATEST INSIGHTS</span>
              <h2>Explore Our Articles</h2>
            </div>

            <span className="result-count">
              {filteredPosts.length}{" "}
              {filteredPosts.length === 1 ? "article" : "articles"}
            </span>
          </div>

          {filteredPosts.length > 0 ? (
            <div className="blog-grid">
              {filteredPosts.slice(0, visible).map((post) => (
                <article key={post.id} className="blog-card">
                  <div className="card-top">
                    <span className="blog-code">{post.code}</span>

                    <button
                      type="button"
                      className={`bookmark-button ${
                        bookmarked[post.id] ? "saved" : ""
                      }`}
                      onClick={() => toggleBookmark(post.id)}
                      aria-label={`Save ${post.title}`}
                    >
                      {bookmarked[post.id] ? "★" : "☆"}
                    </button>
                  </div>

                  <div className="card-labels">
                    <span className="blog-category">{post.category}</span>
                    <span className="blog-tag">{post.tag}</span>
                  </div>

                  <h3>
                    <button
                      type="button"
                      className="card-title-btn"
                      onClick={() => openArticle(post.slug)}
                    >
                      {post.title}
                    </button>
                  </h3>

                  <div className="blog-meta">
                    <span>{post.author}</span>
                    <span>{post.date}</span>
                  </div>

                  <p className="excerpt">{post.excerpt}</p>

                  <div className="article-tags-small">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="blog-footer">
                    <span className="read-time">{post.readTime}</span>

                    <div className="blog-actions">
                      <button
                        type="button"
                        onClick={() => toggleLike(post.id)}
                        className={`like-btn ${liked[post.id] ? "liked" : ""}`}
                        aria-label={`Like ${post.title}`}
                      >
                        {liked[post.id] ? "♥" : "♡"}
                      </button>

                      <button
                        type="button"
                        className="read-more"
                        onClick={() => openArticle(post.slug)}
                      >
                        Read More →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No articles found</h3>
              <p>
                Try another search term, clear your Saved filter, or choose a
                different category.
              </p>
              <button
                type="button"
                className="btn-orange-primary"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                  setSavedOnly(false);
                }}
              >
                View All Articles
              </button>
            </div>
          )}

          {visible < filteredPosts.length && (
            <div className="load-more">
              <button
                type="button"
                onClick={() => setVisible((prev) => prev + 3)}
              >
                <span>Load More Articles</span>
                <span className="plus-badge">+3</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* EXPLORE TOPICS */}
      <section className="topics-section">
        <div className="blog-container">
          <div className="section-heading centered">
            <span>EXPLORE TOPICS</span>
            <h2>Browse by Subject Area</h2>
          </div>

          <div className="topics-grid">
            {CATEGORIES.slice(1).map((item, idx) => {
              const count = BLOG_POSTS.filter(
                (post) => post.category === item
              ).length;

              return (
                <button
                  key={item}
                  type="button"
                  className="topic-card"
                  onClick={() => {
                    setCategory(item);
                    setSavedOnly(false);
                    window.scrollTo({ top: 520, behavior: "smooth" });
                  }}
                >
                  <span className="topic-num">0{idx + 1}</span>
                  <strong>{item}</strong>
                  <small>
                    {count} {count === 1 ? "article" : "articles"}
                  </small>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <NewsletterBlock
        email={newsletterEmail}
        setEmail={setNewsletterEmail}
        message={newsletterMessage}
        subscribe={subscribe}
      />
    </div>
  );
}

function NewsletterBlock({ email, setEmail, message, subscribe }) {
  return (
    <section className="newsletter">
      <div className="blog-container newsletter-container">
        <div className="newsletter-content">
          <span className="blog-pill">
            <span className="blog-dot" aria-hidden="true" />
            <span>STAY IN THE LOOP</span>
          </span>
          <h2>
            Technology &amp; Growth Insights,{" "}
            <span className="text-orange">Without the Noise.</span>
          </h2>
          <p>
            Get practical articles, software guides, and digital marketing tips
            delivered directly to your inbox.
          </p>
        </div>

        <form className="newsletter-box" onSubmit={subscribe}>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email address"
            aria-label="Email address"
          />

          <button type="submit">Subscribe →</button>
        </form>

        {message && (
          <p
            className={`newsletter-message ${
              message.startsWith("Subscribed") ? "success" : "error"
            }`}
          >
            {message}
          </p>
        )}

        <small>No spam. Unsubscribe anytime.</small>
      </div>
    </section>
  );
}

export default Blog;