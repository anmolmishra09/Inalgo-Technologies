import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import "./Pricing.css";

const SITE_URL = "https://inalgotechnologies.vercel.app";

const QUICK_LOOKING_FOR = [
  { label: "Website Development", targetId: "website-pricing" },
  { label: "Software Development", targetId: "software-pricing" },
  { label: "CRM Development", targetId: "crm-pricing" },
  { label: "Mobile Apps", targetId: "mobile-pricing" },
  { label: "Digital Marketing", targetId: "marketing-pricing" },
  { label: "SEO Services", targetId: "seo-pricing" },
];

const PRICING_CATEGORIES = [
  {
    id: "website-pricing",
    title: "Website Development Pricing",
    starting: "From ₹4,999",
    tag: "ONE-TIME",
  },
  {
    id: "software-pricing",
    title: "Software Development Pricing",
    starting: "From ₹14,999",
    tag: "CUSTOM / ERP",
  },
  {
    id: "crm-pricing",
    title: "CRM Development Pricing",
    starting: "From ₹9,999",
    tag: "SALES & LEADS",
  },
  {
    id: "mobile-pricing",
    title: "Mobile App Development Pricing",
    starting: "From ₹24,999",
    tag: "ANDROID & iOS",
  },
  {
    id: "marketing-pricing",
    title: "Digital Marketing Pricing",
    starting: "From ₹4,999 / mo",
    tag: "MONTHLY",
  },
  {
    id: "seo-pricing",
    title: "SEO Packages",
    starting: "From ₹4,999 / mo",
    tag: "ORGANIC GROWTH",
  },
  {
    id: "design-pricing",
    title: "Graphic & UI/UX Design Pricing",
    starting: "From ₹999",
    tag: "BRAND & UI",
  },
  {
    id: "automation-pricing",
    title: "Business Automation Pricing",
    starting: "From ₹1,499",
    tag: "APIs & WORKFLOWS",
  },
];

const WEBSITE_PACKAGES = [
  {
    name: "Starter Website",
    price: "₹4,999",
    billing: "One-time starting price",
    subtitle: "Best for small businesses & personal brands launching online",
    popular: false,
    features: [
      "For Small Businesses — Up to 5 Pages",
      "Responsive Mobile-First Design",
      "Basic SEO Setup",
      "Contact & Inquiry Form",
      "WhatsApp Integration",
      "Basic Speed Optimization",
      "1 Month Basic Support",
    ],
  },
  {
    name: "Business Website",
    price: "₹9,999",
    billing: "One-time starting price",
    subtitle: "Ideal for growing businesses focused on lead generation",
    popular: true,
    features: [
      "Up to 10 Pages",
      "Premium UI/UX Design",
      "On-Page SEO Setup",
      "Lead Generation Forms",
      "WhatsApp Integration",
      "Analytics Integration (GA4 / Search Console)",
      "Speed Optimization",
      "2 Months Basic Support",
    ],
  },
  {
    name: "Premium Website",
    price: "₹19,999+",
    billing: "One-time starting price",
    subtitle: "Custom functionality, CMS & API integrations for scaling brands",
    popular: false,
    features: [
      "Advanced Custom Design",
      "Advanced Custom Functionality",
      "CMS Integration",
      "Advanced SEO Setup & Schema",
      "API Integrations",
      "Performance Optimization",
      "3 Months Basic Support",
    ],
  },
];

const SOFTWARE_TIERS = [
  {
    name: "Basic Business Software",
    price: "₹14,999",
    note: "Suggested starting price",
    desc: "Core internal management portal for small teams replacing manual registers.",
  },
  {
    name: "Professional Software",
    price: "₹29,999",
    note: "Suggested starting price",
    desc: "Multi-user operational software with role permissions, billing, and reports.",
    featured: true,
  },
  {
    name: "Advanced Custom Software",
    price: "₹59,999+",
    note: "Suggested starting price",
    desc: "Full-featured ERP, inventory, or automated workflow software with APIs.",
  },
  {
    name: "Enterprise Software",
    price: "Custom Quote",
    note: "Tailored to enterprise scope",
    desc: "Multi-branch architecture, custom integrations, and dedicated SLA support.",
  },
];

const SOFTWARE_FEATURES = [
  "Custom Dashboard",
  "User Management",
  "Database Management",
  "Reports & Analytics",
  "Role-Based Access",
  "Business Workflow",
  "API Integration",
  "Security & Testing",
];

const CRM_TIERS = [
  {
    name: "Basic CRM",
    price: "₹9,999",
    note: "Suggested starting price",
    desc: "Essential lead & customer tracking for small sales teams.",
  },
  {
    name: "Business CRM",
    price: "₹19,999",
    note: "Suggested starting price",
    desc: "Visual sales pipeline, follow-up reminders, and WhatsApp integration.",
    featured: true,
  },
  {
    name: "Advanced CRM",
    price: "₹39,999+",
    note: "Suggested starting price",
    desc: "Multi-team permissions, automated workflows, and deep analytics.",
  },
  {
    name: "Enterprise CRM",
    price: "Custom Quote",
    note: "Tailored to enterprise scale",
    desc: "Custom ERP/API sync, multi-branch hierarchy, and dedicated support.",
  },
];

const CRM_FEATURES = [
  "Lead Management",
  "Customer Management",
  "Sales Pipeline",
  "Follow-up Reminders",
  "Task Management",
  "Reports & Analytics",
  "Team Management",
  "WhatsApp Integration",
  "Custom Automation",
];

const MOBILE_TIERS = [
  {
    name: "Basic App",
    price: "₹24,999",
    note: "Suggested starting price",
    desc: "Clean, functional mobile app for catalogs, bookings, or customer portals.",
  },
  {
    name: "Business App",
    price: "₹49,999",
    note: "Suggested starting price",
    desc: "Full user auth, backend database sync, push alerts, and admin panel.",
    featured: true,
  },
  {
    name: "Advanced App",
    price: "₹99,999+",
    note: "Suggested starting price",
    desc: "E-commerce, delivery tracking, real-time notifications, and payment gateways.",
  },
  {
    name: "Enterprise App",
    price: "Custom Quote",
    note: "Android & iOS custom scope",
    desc: "Complex multi-role apps with custom APIs, offline sync, and store deployment.",
  },
];

const MOBILE_FEATURES = [
  "Custom App UI/UX",
  "User Authentication",
  "Backend Integration",
  "Database",
  "Push Notifications",
  "API Integration",
  "Testing & Deployment",
];

const MARKETING_PACKAGES = [
  {
    name: "Starter Marketing",
    price: "₹4,999",
    billing: "/ month",
    popular: false,
    features: [
      "Basic Social Media Management",
      "8 Social Media Creatives",
      "Basic Content Planning",
      "Monthly Performance Report",
    ],
  },
  {
    name: "Growth Marketing",
    price: "₹9,999",
    billing: "/ month",
    popular: true,
    features: [
      "Social Media Management",
      "12–15 Social Media Creatives",
      "Content Strategy",
      "Basic SEO Activities",
      "Campaign Management",
      "Monthly Reporting",
    ],
  },
  {
    name: "Premium Marketing",
    price: "₹19,999",
    billing: "/ month",
    popular: false,
    features: [
      "Advanced Marketing Strategy",
      "Full Social Media Management",
      "Ongoing SEO Activities",
      "Paid Campaign Management",
      "Lead Generation Strategy",
      "Detailed Performance Reporting",
    ],
  },
];

const SEO_TIERS = [
  { name: "Basic SEO", price: "₹4,999", period: "/ month" },
  { name: "Growth SEO", price: "₹9,999", period: "/ month", featured: true },
  { name: "Advanced SEO", price: "₹19,999", period: "/ month" },
  { name: "Enterprise SEO", price: "Custom", period: "tailored scope" },
];

const SEO_ACTIVITIES = [
  "Technical SEO",
  "On-Page SEO",
  "Keyword Research",
  "Content Optimization",
  "Local SEO",
  "SEO Reporting",
  "Competitor Analysis",
];

const EXTRA_CATEGORY_PACKAGES = [
  {
    id: "design-pricing",
    badge: "CATEGORY 07",
    title: "Graphic & UI/UX Design Pricing",
    subtitle:
      "Clean brand identities, social creatives, and developer-ready Figma interfaces.",
    items: [
      { label: "Logo Design", price: "₹999", note: "Starting price" },
      {
        label: "Social Media Creative Pack",
        price: "₹2,499",
        note: "8 custom creatives",
      },
      {
        label: "Website UI/UX Design (Figma)",
        price: "₹5,999+",
        note: "Responsive screens",
      },
      {
        label: "Mobile App UI/UX Design",
        price: "₹9,999+",
        note: "Interactive prototype",
      },
    ],
  },
  {
    id: "automation-pricing",
    badge: "CATEGORY 08",
    title: "Business Automation Pricing",
    subtitle:
      "Connect WhatsApp, payment gateways, and workflows to save hours every week.",
    items: [
      {
        label: "WhatsApp API Integration",
        price: "₹1,499+",
        note: "Starting price",
      },
      {
        label: "Payment Gateway Setup",
        price: "₹1,999+",
        note: "Razorpay / Stripe",
      },
      {
        label: "Lead & CRM Webhook Sync",
        price: "₹3,999+",
        note: "Automated routing",
      },
      {
        label: "Custom Workflow Automation",
        price: "₹9,999+",
        note: "Tailored pipeline",
      },
    ],
  },
];

const ADDON_SERVICES = [
  { name: "Extra Website Page", price: "₹500" },
  { name: "Logo Design", price: "₹999" },
  { name: "Landing Page", price: "₹1,499" },
  { name: "Basic SEO Setup", price: "₹1,999" },
  { name: "Website Maintenance", price: "₹999 / month" },
  { name: "WhatsApp Integration", price: "₹1,499" },
  { name: "Payment Gateway Integration", price: "₹1,999" },
  { name: "Extra Dashboard Module", price: "Custom Quote" },
];

const COMPARISON_ROWS = [
  { feature: "Basic Features", starter: "✓", growth: "✓", premium: "✓" },
  { feature: "Customization", starter: "Basic", growth: "Advanced", premium: "Full" },
  { feature: "Integrations", starter: "Limited", growth: "Multiple", premium: "Custom" },
  { feature: "SEO Setup", starter: "Basic", growth: "Advanced", premium: "Advanced" },
  { feature: "Priority Support", starter: "–", growth: "✓", premium: "✓" },
  { feature: "Dedicated Manager", starter: "–", growth: "–", premium: "✓" },
];

const WHY_PRICING_DIFFERENT = [
  "Affordable & Transparent Pricing",
  "Customized Business Solutions",
  "Faster Development Process",
  "Quality-Focused Development",
  "No Unnecessary Features",
  "Scalable Technology",
  "Post-Launch Support",
  "Business-Oriented Approach",
];

const PRICING_FAQS = [
  {
    q: "Is your pricing negotiable?",
    a: "Our starting prices are already kept lean and competitive for startups and SMEs. However, if you need a custom scope or want to adjust features to fit a specific budget, we happily tailor the proposal.",
  },
  {
    q: "Do you work on custom requirements?",
    a: "Yes. Every business has unique workflows. You can pick a base package and add custom modules, or use our Build Your Custom Solution planner to get a proposal tailored to your exact needs.",
  },
  {
    q: "Are there any hidden charges?",
    a: "No. Before starting any project, we provide a clear itemized breakdown of what is included. Third-party costs such as domain registration, cloud hosting, paid plugins, or ad spend are always stated separately upfront.",
  },
  {
    q: "Do you provide maintenance after development?",
    a: "Yes. Every website package includes 1 to 3 months of complimentary basic support, and you can continue with affordable monthly maintenance plans starting at ₹999/month.",
  },
  {
    q: "Can we pay for the project in installments?",
    a: "Yes. For custom websites, software, CRM, and mobile app projects, we follow milestone-based installments (typically an initial kickoff milestone, mid-project preview milestone, and final delivery milestone).",
  },
  {
    q: "Are domain and hosting included in the package price?",
    a: "Domain name registration, cloud/web hosting, premium third-party plugins, and paid API usage charges are separate so that you retain 100% direct ownership of your accounts and renewals.",
  },
  {
    q: "Will we receive the source code?",
    a: "Yes. Upon full project completion and final payment, you receive full ownership and access to your custom project source code and deployment assets.",
  },
  {
    q: "Can we add new features later in the future?",
    a: "Yes. We build using modular, scalable architecture so you can start with an essential MVP today and add new pages, dashboards, or integrations whenever your business grows.",
  },
  {
    q: "Do you take on urgent or fast-track projects?",
    a: "Yes. Depending on current sprint availability, we offer expedited delivery for urgent landing pages, business websites, and campaign launches.",
  },
  {
    q: "Can we see a demo before starting?",
    a: "Yes. You can book a free live walkthrough of our existing platforms (such as BhaiAI, MILOZA, CRM, or Water Delivery App) or schedule a consultation to review sample designs.",
  },
];

const PLANNER_SERVICES = [
  "Website Development",
  "Software Development",
  "CRM Development",
  "Mobile App Development",
  "Digital Marketing",
  "SEO Services",
  "Multiple Services",
];

const PLANNER_BUSINESS_TYPES = [
  "Startup",
  "Small Business",
  "Growing Business",
  "Enterprise",
];

const PLANNER_BUDGETS = [
  "Below ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "Above ₹1,00,000",
  "Not Decided",
];

const PLANNER_TIMELINES = [
  "Within 1 Week",
  "2–4 Weeks",
  "1–2 Months",
  "Flexible",
];

const PLANNER_FEATURES = [
  "Custom Design",
  "SEO Setup",
  "Admin Dashboard",
  "CRM Integration",
  "Payment Gateway",
  "WhatsApp Integration",
  "Automation",
  "Analytics & Reports",
];

function extractNumericPrice(priceText) {
  if (!priceText) return null;
  const match = String(priceText).replace(/,/g, "").match(/\d+(\.\d+)?/);
  return match ? match[0] : null;
}

function buildPricingSchema() {
  const offerItems = [
    ...WEBSITE_PACKAGES.map((pkg) => ({
      "@type": "Offer",
      name: `${pkg.name} (${pkg.billing})`,
      description: pkg.subtitle,
      priceCurrency: "INR",
      ...(extractNumericPrice(pkg.price)
        ? { price: extractNumericPrice(pkg.price) }
        : {}),
      url: `${SITE_URL}/pricing#website-pricing`,
    })),
    ...SOFTWARE_TIERS.filter((t) => extractNumericPrice(t.price)).map((t) => ({
      "@type": "Offer",
      name: t.name,
      description: t.desc,
      priceCurrency: "INR",
      price: extractNumericPrice(t.price),
      url: `${SITE_URL}/pricing#software-pricing`,
    })),
    ...CRM_TIERS.filter((t) => extractNumericPrice(t.price)).map((t) => ({
      "@type": "Offer",
      name: t.name,
      description: t.desc,
      priceCurrency: "INR",
      price: extractNumericPrice(t.price),
      url: `${SITE_URL}/pricing#crm-pricing`,
    })),
    ...MOBILE_TIERS.filter((t) => extractNumericPrice(t.price)).map((t) => ({
      "@type": "Offer",
      name: t.name,
      description: t.desc,
      priceCurrency: "INR",
      price: extractNumericPrice(t.price),
      url: `${SITE_URL}/pricing#mobile-pricing`,
    })),
    ...MARKETING_PACKAGES.map((pkg) => ({
      "@type": "Offer",
      name: `${pkg.name} ${pkg.billing}`,
      description: pkg.features.join(", "),
      priceCurrency: "INR",
      ...(extractNumericPrice(pkg.price)
        ? { price: extractNumericPrice(pkg.price) }
        : {}),
      url: `${SITE_URL}/pricing#marketing-pricing`,
    })),
    ...SEO_TIERS.filter((t) => extractNumericPrice(t.price)).map((t) => ({
      "@type": "Offer",
      name: `${t.name} ${t.period}`,
      priceCurrency: "INR",
      price: extractNumericPrice(t.price),
      url: `${SITE_URL}/pricing#seo-pricing`,
    })),
  ];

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
        "@type": "OfferCatalog",
        "@id": `${SITE_URL}/pricing#offercatalog`,
        name: "Inalgo Technologies Pricing Catalog",
        url: `${SITE_URL}/pricing`,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        itemListElement: offerItems,
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/pricing#faq`,
        url: `${SITE_URL}/pricing#pricing-faq`,
        name: "Inalgo Technologies Pricing FAQs",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        mainEntity: PRICING_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}

function Pricing() {
  const navigate = useNavigate();
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const pricingSchemaJson = useMemo(() => JSON.stringify(buildPricingSchema()), []);

  // Section 8: Build Your Custom Solution Requirement Planner State
  const [planner, setPlanner] = useState({
    service: "Website Development",
    businessType: "Small Business",
    budget: "₹10,000 – ₹25,000",
    timeline: "2–4 Weeks",
    features: ["Custom Design", "WhatsApp Integration"],
    projectDetails: "",
  });

  const togglePlannerFeature = (feature) => {
    setPlanner((prev) => {
      const exists = prev.features.includes(feature);
      return {
        ...prev,
        features: exists
          ? prev.features.filter((f) => f !== feature)
          : [...prev.features, feature],
      };
    });
  };

  const handlePlannerSubmit = (e) => {
    e.preventDefault();
    const summaryText = `Service: ${planner.service} | Business: ${
      planner.businessType
    } | Budget: ${planner.budget} | Timeline: ${
      planner.timeline
    } | Features: ${planner.features.join(", ") || "Standard"}${
      planner.projectDetails ? ` | Notes: ${planner.projectDetails}` : ""
    }`;

    navigate(
      `/get-a-quote?service=${encodeURIComponent(
        planner.service
      )}&details=${encodeURIComponent(summaryText)}`
    );
  };

  return (
    <>
      <SEO
        title="Affordable Website, Software & Digital Marketing Pricing | Inalgo Technologies"
        description="Explore transparent starting prices for website development (from ₹4,999), custom software (from ₹14,999), CRM (from ₹9,999), mobile apps (from ₹24,999), SEO, and digital marketing."
        canonicalUrl={`${SITE_URL}/pricing`}
        keywords="Inalgo Technologies pricing, website development cost India, custom software pricing, CRM pricing, mobile app pricing, SEO packages India"
        openGraph={{
          url: `${SITE_URL}/pricing`,
          title:
            "Affordable Website, Software & Digital Marketing Pricing | Inalgo Technologies",
          description:
            "Explore transparent starting prices for website development, custom software, CRM, mobile apps, SEO and digital marketing services.",
          image: `${SITE_URL}/logo.png`,
        }}
        twitter={{
          url: `${SITE_URL}/pricing`,
          title:
            "Affordable Website, Software & Digital Marketing Pricing | Inalgo Technologies",
          description:
            "Explore transparent starting prices for website development, custom software, CRM, mobile apps, SEO and digital marketing services.",
          image: `${SITE_URL}/logo.png`,
        }}
        schemaOrg={buildPricingSchema()}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: pricingSchemaJson }}
      />

      <main className="pricing-page">
        {/* ====================================================================
            HERO SECTION
            ==================================================================== */}
        <section className="pr-hero" aria-labelledby="pricing-hero-heading">
          <div className="hero-radial-orange" aria-hidden="true" />
          <div className="hero-radial-purple" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="pr-watermark" aria-hidden="true">
            PRICING
          </div>

          <div className="container pr-hero-content">
            <span className="pr-pill">
              <span className="pr-dot" aria-hidden="true" />
              <span>INALGO TECHNOLOGIES · AFFORDABLE SOLUTIONS</span>
            </span>

            <h1 id="pricing-hero-heading">
              Affordable Pricing for Digital Solutions
            </h1>

            <p className="pr-subheadline">
              Transparent Pricing.{" "}
              <span className="text-orange">Powerful Digital Solutions.</span>
            </p>

            <p className="pr-lead">
              Get premium-quality digital solutions at affordable prices. Choose
              a starting plan below or build a custom quote based on your exact
              business requirements.
            </p>

            {/* AEO & GEO Direct Pricing Summary */}
            <aside
              className="aeo-pricing-summary"
              aria-label="Inalgo Technologies starting pricing overview"
            >
              <strong>Starting Prices at Inalgo Technologies:</strong> Websites
              from <strong>₹4,999</strong>, CRM systems from{" "}
              <strong>₹9,999</strong>, custom software/ERP from{" "}
              <strong>₹14,999</strong>, mobile apps from{" "}
              <strong>₹24,999</strong>, and monthly digital marketing or SEO
              plans from <strong>₹4,999/month</strong>.
            </aside>

            {/* Value Badges */}
            <div className="pr-value-badges">
              <span>✓ Affordable Pricing</span>
              <span>✓ Custom Solutions</span>
              <span>✓ Quality First</span>
            </div>

            <div className="pr-hero-actions">
              <a href="#build-custom-solution" className="btn-orange-primary">
                <span>Get a Custom Quote →</span>
              </a>
              <a href="#pricing-categories" className="btn-glass-secondary">
                <span>Explore All Categories</span>
              </a>
            </div>

            {/* Quick Selector: What are you looking for? */}
            <div className="pr-quick-lookup">
              <span className="lookup-label">What are you looking for?</span>
              <div className="lookup-pills">
                {QUICK_LOOKING_FOR.map((item) => (
                  <a
                    key={item.targetId}
                    href={`#${item.targetId}`}
                    className="lookup-pill"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 1. PRICING CATEGORIES OVERVIEW
            ==================================================================== */}
        <section
          id="pricing-categories"
          className="pr-section"
          aria-labelledby="cat-overview-heading"
        >
          <div className="container">
            <div className="pr-sec-header text-center">
              <span className="pr-eyebrow">SECTION 01 · PRICING CATEGORIES</span>
              <h2 id="cat-overview-heading">
                Explore Pricing by{" "}
                <span className="text-purple-gradient">Service Category</span>
              </h2>
              <p>
                Jump directly to the pricing structure for websites, custom
                software, CRM, mobile apps, digital marketing, SEO, UI/UX, or
                automation.
              </p>
            </div>

            <div className="pr-cat-grid">
              {PRICING_CATEGORIES.map((cat) => (
                <a key={cat.id} href={`#${cat.id}`} className="pr-cat-card">
                  <div className="pr-cat-top">
                    <span className="pr-cat-tag">{cat.tag}</span>
                    <span className="pr-cat-arrow" aria-hidden="true">
                      ↓
                    </span>
                  </div>
                  <h3>{cat.title}</h3>
                  <strong className="pr-cat-price">{cat.starting}</strong>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 2. WEBSITE DEVELOPMENT PRICING
            ==================================================================== */}
        <section
          id="website-pricing"
          className="pr-section"
          aria-labelledby="website-pricing-heading"
        >
          <div className="container">
            <div className="pr-sec-header text-center">
              <span className="pr-eyebrow">
                SECTION 02 · WEBSITE DEVELOPMENT PRICING
              </span>
              <h2 id="website-pricing-heading">
                Website Development{" "}
                <span className="text-orange">Packages</span>
              </h2>
              <p>
                Suggested starting prices tailored for small businesses,
                growing brands, and custom web platforms.
              </p>
            </div>

            <div className="pr-grid-3">
              {WEBSITE_PACKAGES.map((pkg) => (
                <article
                  key={pkg.name}
                  className={`pr-pkg-card ${pkg.popular ? "is-popular" : ""}`}
                >
                  {pkg.popular && <span className="popular-tag">POPULAR</span>}
                  <h3>{pkg.name}</h3>
                  <p className="pkg-sub">{pkg.subtitle}</p>

                  <div className="pkg-price-row">
                    <strong>{pkg.price}</strong>
                    <span>{pkg.billing}</span>
                  </div>

                  <ul className="pkg-features">
                    {pkg.features.map((feat) => (
                      <li key={feat}>✓ {feat}</li>
                    ))}
                  </ul>

                  <Link
                    to={`/get-a-quote?service=${encodeURIComponent(pkg.name)}`}
                    className={
                      pkg.popular
                        ? "btn-orange-primary full"
                        : "btn-glass-secondary full"
                    }
                  >
                    Choose {pkg.name}
                  </Link>
                </article>
              ))}
            </div>

            <p className="pr-footnote">
              - Note: Domain registration, web hosting, premium third-party
              plugins, and external API charges may apply separately based on
              your chosen provider.
            </p>
          </div>
        </section>

        {/* ====================================================================
            SECTION 3. SOFTWARE DEVELOPMENT PRICING
            ==================================================================== */}
        <section
          id="software-pricing"
          className="pr-section"
          aria-labelledby="software-pricing-heading"
        >
          <div className="container">
            <div className="pr-sec-header text-center">
              <span className="pr-eyebrow">
                SECTION 03 · SOFTWARE DEVELOPMENT PRICING
              </span>
              <h2 id="software-pricing-heading">
                Custom Software &amp;{" "}
                <span className="text-purple-gradient">ERP Pricing</span>
              </h2>
              <p>
                Suggested starting packages for business management software,
                ERP systems, and custom web applications.
              </p>
            </div>

            <div className="pr-grid-4">
              {SOFTWARE_TIERS.map((tier) => (
                <article
                  key={tier.name}
                  className={`pr-tier-card ${tier.featured ? "is-popular" : ""}`}
                >
                  <span className="tier-note">{tier.note}</span>
                  <h3>{tier.name}</h3>
                  <strong className="tier-price">{tier.price}</strong>
                  <p>{tier.desc}</p>
                  <Link
                    to={`/get-a-quote?service=${encodeURIComponent(tier.name)}`}
                    className="tier-link"
                  >
                    Request Estimate →
                  </Link>
                </article>
              ))}
            </div>

            <div className="pr-included-box">
              <h4>CORE SOFTWARE CAPABILITIES INCLUDED</h4>
              <div className="included-chips">
                {SOFTWARE_FEATURES.map((feat) => (
                  <span key={feat}>✓ {feat}</span>
                ))}
              </div>
              <p className="pr-footnote-inline">
                Final project pricing depends on feature scope, workflow
                complexity, and third-party integrations.
              </p>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 4. CRM DEVELOPMENT PRICING
            ==================================================================== */}
        <section
          id="crm-pricing"
          className="pr-section"
          aria-labelledby="crm-pricing-heading"
        >
          <div className="container">
            <div className="pr-sec-header text-center">
              <span className="pr-eyebrow">
                SECTION 04 · CRM DEVELOPMENT PRICING
              </span>
              <h2 id="crm-pricing-heading">
                Custom CRM &amp;{" "}
                <span className="text-orange">Lead Pipeline Pricing</span>
              </h2>
              <p>
                Centralize leads, automate follow-ups, and track your sales
                team with tailored CRM packages.
              </p>
            </div>

            <div className="pr-grid-4">
              {CRM_TIERS.map((tier) => (
                <article
                  key={tier.name}
                  className={`pr-tier-card ${tier.featured ? "is-popular" : ""}`}
                >
                  <span className="tier-note">{tier.note}</span>
                  <h3>{tier.name}</h3>
                  <strong className="tier-price">{tier.price}</strong>
                  <p>{tier.desc}</p>
                  <Link
                    to={`/get-a-quote?service=${encodeURIComponent(tier.name)}`}
                    className="tier-link"
                  >
                    Get CRM Quote →
                  </Link>
                </article>
              ))}
            </div>

            <div className="pr-included-box">
              <h4>CRM MODULES &amp; AUTOMATION FEATURES</h4>
              <div className="included-chips">
                {CRM_FEATURES.map((feat) => (
                  <span key={feat}>✓ {feat}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 5. MOBILE APP DEVELOPMENT PRICING
            ==================================================================== */}
        <section
          id="mobile-pricing"
          className="pr-section"
          aria-labelledby="mobile-pricing-heading"
        >
          <div className="container">
            <div className="pr-sec-header text-center">
              <span className="pr-eyebrow">
                SECTION 05 · MOBILE APP DEVELOPMENT PRICING
              </span>
              <h2 id="mobile-pricing-heading">
                Android &amp; iOS{" "}
                <span className="text-purple-gradient">App Pricing</span>
              </h2>
              <p>
                Cross-platform and native-feel mobile applications engineered
                for performance and store readiness.
              </p>
            </div>

            <div className="pr-grid-4">
              {MOBILE_TIERS.map((tier) => (
                <article
                  key={tier.name}
                  className={`pr-tier-card ${tier.featured ? "is-popular" : ""}`}
                >
                  <span className="tier-note">{tier.note}</span>
                  <h3>{tier.name}</h3>
                  <strong className="tier-price">{tier.price}</strong>
                  <p>{tier.desc}</p>
                  <Link
                    to={`/get-a-quote?service=${encodeURIComponent(tier.name)}`}
                    className="tier-link"
                  >
                    Plan Your App →
                  </Link>
                </article>
              ))}
            </div>

            <div className="pr-included-box">
              <h4>INCLUDED MOBILE APP FEATURES</h4>
              <div className="included-chips">
                {MOBILE_FEATURES.map((feat) => (
                  <span key={feat}>✓ {feat}</span>
                ))}
              </div>
              <p className="pr-footnote-inline">
                - Separate quotations are provided based on Android-only vs.
                dual Android + iOS platform requirements and feature scope.
              </p>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 6. DIGITAL MARKETING PRICING (MONTHLY SUBSCRIPTIONS)
            ==================================================================== */}
        <section
          id="marketing-pricing"
          className="pr-section"
          aria-labelledby="marketing-pricing-heading"
        >
          <div className="container">
            <div className="pr-sec-header text-center">
              <span className="pr-eyebrow">
                SECTION 06 · DIGITAL MARKETING PRICING
              </span>
              <h2 id="marketing-pricing-heading">
                Monthly Digital{" "}
                <span className="text-orange">Marketing Plans</span>
              </h2>
              <p>
                Predictable monthly retainers with clear creative deliverables,
                campaign management, and performance reporting.
              </p>
            </div>

            <div className="pr-grid-3">
              {MARKETING_PACKAGES.map((pkg) => (
                <article
                  key={pkg.name}
                  className={`pr-pkg-card ${pkg.popular ? "is-popular" : ""}`}
                >
                  {pkg.popular && <span className="popular-tag">POPULAR</span>}
                  <h3>{pkg.name}</h3>

                  <div className="pkg-price-row">
                    <strong>{pkg.price}</strong>
                    <span>{pkg.billing}</span>
                  </div>

                  <ul className="pkg-features">
                    {pkg.features.map((feat) => (
                      <li key={feat}>✓ {feat}</li>
                    ))}
                  </ul>

                  <Link
                    to={`/get-a-quote?service=${encodeURIComponent(pkg.name)}`}
                    className={
                      pkg.popular
                        ? "btn-orange-primary full"
                        : "btn-glass-secondary full"
                    }
                  >
                    Select {pkg.name}
                  </Link>
                </article>
              ))}
            </div>

            <p className="pr-footnote">
              - Note: Paid ad spend (Google/Meta), influencer fees, and external
              third-party tool charges are billed separately. Exact monthly
              deliverables and campaign scope are documented before kickoff.
            </p>
          </div>
        </section>

        {/* ====================================================================
            SECTION 7. SEO PRICING
            ==================================================================== */}
        <section
          id="seo-pricing"
          className="pr-section"
          aria-labelledby="seo-pricing-heading"
        >
          <div className="container">
            <div className="pr-sec-header text-center">
              <span className="pr-eyebrow">SECTION 07 · SEO PACKAGES</span>
              <h2 id="seo-pricing-heading">
                Search Engine{" "}
                <span className="text-purple-gradient">
                  Optimization Pricing
                </span>
              </h2>
              <p>
                Sustainable organic search growth built on technical health,
                on-page optimization, and ethical content strategy.
              </p>
            </div>

            <div className="pr-grid-4">
              {SEO_TIERS.map((tier) => (
                <article
                  key={tier.name}
                  className={`pr-tier-card ${tier.featured ? "is-popular" : ""}`}
                >
                  <h3>{tier.name}</h3>
                  <strong className="tier-price">
                    {tier.price} <small>{tier.period}</small>
                  </strong>
                  <Link
                    to={`/get-a-quote?service=${encodeURIComponent(tier.name)}`}
                    className="tier-link"
                  >
                    Start SEO Plan →
                  </Link>
                </article>
              ))}
            </div>

            <div className="pr-included-box">
              <h4>WHAT SEO PACKAGES CAN INCLUDE</h4>
              <div className="included-chips">
                {SEO_ACTIVITIES.map((act) => (
                  <span key={act}>✓ {act}</span>
                ))}
              </div>
              <p className="pr-footnote-inline">
                - We follow transparent, white-hat SEO practices and do not
                make unrealistic promises of fixed #1 Google rankings.
              </p>
            </div>
          </div>
        </section>

        {/* ====================================================================
            CATEGORIES 7 & 8: GRAPHIC / UI-UX & BUSINESS AUTOMATION PRICING
            ==================================================================== */}
        <section className="pr-section" aria-label="Design and automation pricing">
          <div className="container">
            <div className="pr-grid-2">
              {EXTRA_CATEGORY_PACKAGES.map((group) => (
                <div
                  key={group.id}
                  id={group.id}
                  className="pr-extra-cat-panel"
                >
                  <span className="pr-eyebrow">{group.badge}</span>
                  <h3>{group.title}</h3>
                  <p>{group.subtitle}</p>

                  <div className="extra-price-list">
                    {group.items.map((item) => (
                      <div key={item.label} className="extra-price-row">
                        <div>
                          <strong>{item.label}</strong>
                          <span>{item.note}</span>
                        </div>
                        <span className="extra-amt">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 8. BUILD YOUR CUSTOM SOLUTION (INTERACTIVE PLANNER)
            ==================================================================== */}
        <section
          id="build-custom-solution"
          className="pr-section"
          aria-labelledby="planner-heading"
        >
          <div className="container">
            <div className="planner-container">
              <div className="pr-sec-header text-center">
                <span className="pr-eyebrow">
                  SECTION 08 · INTERACTIVE REQUIREMENT PLANNER
                </span>
                <h2 id="planner-heading">
                  Build Your{" "}
                  <span className="text-orange">Custom Solution</span>
                </h2>
                <p>
                  Tell us what you need. Select your service, business stage,
                  approximate budget, and desired features—our team will prepare
                  a tailored proposal.
                </p>
              </div>

              <form onSubmit={handlePlannerSubmit} className="planner-form">
                {/* 1. Select Your Service */}
                <div className="planner-group">
                  <span className="planner-label">
                    1. Select Your Service
                  </span>
                  <div className="planner-options-wrap">
                    {PLANNER_SERVICES.map((srv) => (
                      <button
                        key={srv}
                        type="button"
                        className={`opt-chip ${
                          planner.service === srv ? "selected" : ""
                        }`}
                        onClick={() =>
                          setPlanner((prev) => ({ ...prev, service: srv }))
                        }
                      >
                        {srv}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Business Type */}
                <div className="planner-group">
                  <span className="planner-label">2. Business Type</span>
                  <div className="planner-options-wrap">
                    {PLANNER_BUSINESS_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        className={`opt-chip ${
                          planner.businessType === type ? "selected" : ""
                        }`}
                        onClick={() =>
                          setPlanner((prev) => ({ ...prev, businessType: type }))
                        }
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Approximate Budget */}
                <div className="planner-group">
                  <span className="planner-label">3. Approximate Budget</span>
                  <div className="planner-options-wrap">
                    {PLANNER_BUDGETS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        className={`opt-chip ${
                          planner.budget === b ? "selected" : ""
                        }`}
                        onClick={() =>
                          setPlanner((prev) => ({ ...prev, budget: b }))
                        }
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Expected Timeline */}
                <div className="planner-group">
                  <span className="planner-label">4. Expected Timeline</span>
                  <div className="planner-options-wrap">
                    {PLANNER_TIMELINES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        className={`opt-chip ${
                          planner.timeline === t ? "selected" : ""
                        }`}
                        onClick={() =>
                          setPlanner((prev) => ({ ...prev, timeline: t }))
                        }
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 5. Required Features */}
                <div className="planner-group">
                  <span className="planner-label">
                    5. Required Features (Select all that apply)
                  </span>
                  <div className="planner-options-wrap">
                    {PLANNER_FEATURES.map((feat) => {
                      const isChecked = planner.features.includes(feat);
                      return (
                        <button
                          key={feat}
                          type="button"
                          className={`opt-chip multi ${
                            isChecked ? "selected" : ""
                          }`}
                          onClick={() => togglePlannerFeature(feat)}
                        >
                          <span>{isChecked ? "✓" : "+"}</span>
                          <span>{feat}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 6. Project Details */}
                <div className="planner-group">
                  <label htmlFor="projectDetails" className="planner-label">
                    6. Project Details
                  </label>
                  <textarea
                    id="projectDetails"
                    rows="4"
                    placeholder="Briefly describe your business, reference websites/apps, or specific workflow requirements..."
                    value={planner.projectDetails}
                    onChange={(e) =>
                      setPlanner((prev) => ({
                        ...prev,
                        projectDetails: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="planner-footer">
                  <p className="planner-disclaimer">
                    - Note: This is a requirement planner to help our team
                    prepare an accurate proposal—not a final automated price
                    calculator or binding order submission.
                  </p>
                  <button type="submit" className="btn-orange-primary">
                    <span>Request Custom Proposal →</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 9. ADD-ON SERVICES
            ==================================================================== */}
        <section
          id="addons"
          className="pr-section"
          aria-labelledby="addons-heading"
        >
          <div className="container">
            <div className="pr-sec-header text-center">
              <span className="pr-eyebrow">SECTION 09 · ADD-ON SERVICES</span>
              <h2 id="addons-heading">
                Flexible{" "}
                <span className="text-purple-gradient">Add-On Modules</span>
              </h2>
              <p>
                Enhance any base package with extra pages, branding, payment
                gateways, or WhatsApp automation.
              </p>
            </div>

            <div className="addons-grid">
              {ADDON_SERVICES.map((addon) => (
                <div key={addon.name} className="addon-card">
                  <span>{addon.name}</span>
                  <strong>{addon.price}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 10. PRICING COMPARISON TABLE
            ==================================================================== */}
        <section
          id="comparison"
          className="pr-section"
          aria-labelledby="comparison-heading"
        >
          <div className="container">
            <div className="pr-sec-header text-center">
              <span className="pr-eyebrow">SECTION 10 · PLAN COMPARISON</span>
              <h2 id="comparison-heading">
                Compare{" "}
                <span className="text-orange">Starter, Growth &amp; Premium</span>
              </h2>
            </div>

            <div className="comparison-table-wrap">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Features</th>
                    <th>Starter</th>
                    <th className="highlight-col">Growth</th>
                    <th>Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td>{row.feature}</td>
                      <td>{row.starter}</td>
                      <td className="highlight-col">{row.growth}</td>
                      <td>{row.premium}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 11. WHY OUR PRICING IS DIFFERENT
            ==================================================================== */}
        <section
          id="why-different"
          className="pr-section"
          aria-labelledby="why-different-heading"
        >
          <div className="container">
            <div className="pr-sec-header text-center">
              <span className="pr-eyebrow">
                SECTION 11 · WHY OUR PRICING IS DIFFERENT
              </span>
              <h2 id="why-different-heading">
                Built Around Value,{" "}
                <span className="text-purple-gradient">Not Agency Bloat</span>
              </h2>
            </div>

            <div className="usp-grid">
              {WHY_PRICING_DIFFERENT.map((usp, idx) => (
                <div key={usp} className="usp-card">
                  <span className="usp-num">0{idx + 1}</span>
                  <h3>{usp}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 12. FREQUENTLY ASKED QUESTIONS (10 QUESTIONS)
            ==================================================================== */}
        <section
          id="pricing-faq"
          className="pr-section"
          aria-labelledby="pricing-faq-heading"
        >
          <div className="container pr-faq-container">
            <div className="pr-sec-header text-center">
              <span className="pr-eyebrow">SECTION 12 · PRICING FAQs</span>
              <h2 id="pricing-faq-heading">
                Frequently Asked{" "}
                <span className="text-orange">Pricing Questions</span>
              </h2>
            </div>

            <div className="pr-faq-list">
              {PRICING_FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.q}
                    className={`pr-faq-item ${isOpen ? "open" : ""}`}
                  >
                    <button
                      type="button"
                      className="pr-faq-q"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    >
                      <span>
                        {String(idx + 1).padStart(2, "0")}. {item.q}
                      </span>
                      <span>{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && (
                      <div className="pr-faq-a">
                        <p>{item.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 13. FINAL CTA
            ==================================================================== */}
        <section className="pr-final-cta" aria-labelledby="pricing-cta-heading">
          <div className="container">
            <div className="pr-cta-box">
              <span className="pr-eyebrow">SECTION 13 · CUSTOM PROPOSAL</span>
              <h2 id="pricing-cta-heading">
                Have a Unique{" "}
                <span className="text-orange">Business Requirement?</span>
              </h2>
              <p>
                Don&apos;t pay for unnecessary features. Get a digital solution
                designed around your exact business needs. Let&apos;s discuss
                your idea and build something valuable.
              </p>
              <Link to="/get-a-quote" className="btn-orange-primary">
                <span>Get Your Custom Quote →</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Pricing;