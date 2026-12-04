export const slugifyService = (text) =>
  text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const CATEGORY_DEFAULTS = {
  "website-development": {
    timeline: "2–6 Weeks",
    startingPrice: "₹14,999+",
    tech: ["React", "Next.js", "HTML5 / CSS3", "WordPress", "Node.js", "Technical SEO"],
    process: [
      { step: "01", title: "Discovery & Sitemap", desc: "Define page hierarchy, conversion goals, and SEO keyword targets." },
      { step: "02", title: "UI/UX Wireframing", desc: "Design responsive, brand-aligned layouts optimized for desktop and mobile." },
      { step: "03", title: "Full-Stack Build", desc: "Develop fast, clean, accessible frontend and CMS/backend integrations." },
      { step: "04", title: "QA & Launch", desc: "Run Core Web Vitals, cross-browser, and schema checks before going live." },
    ],
  },
  "software-development": {
    timeline: "4–12 Weeks",
    startingPrice: "₹45,000+",
    tech: ["React", "Node.js", "Python / FastAPI", "PostgreSQL", "Redis", "AWS / Docker"],
    process: [
      { step: "01", title: "Requirement Analysis", desc: "Map operational workflows, user roles, and database entities." },
      { step: "02", title: "System Architecture", desc: "Design modular APIs, security permissions, and scalable cloud storage." },
      { step: "03", title: "Agile Development", desc: "Build in weekly sprint milestones with live staging previews." },
      { step: "04", title: "Testing & Handover", desc: "Execute security/load testing, team onboarding, and full source handover." },
    ],
  },
  "crm-development": {
    timeline: "3–8 Weeks",
    startingPrice: "₹35,000+",
    tech: ["React", "Node.js", "PostgreSQL", "WhatsApp Cloud API", "Webhooks", "REST APIs"],
    process: [
      { step: "01", title: "Pipeline Mapping", desc: "Structure lead stages, sales territories, and agent assignment rules." },
      { step: "02", title: "Channel Integration", desc: "Connect website forms, Meta/Google ads, and WhatsApp Business API." },
      { step: "03", title: "Automation & Dashboards", desc: "Build automated follow-ups, reminders, and real-time conversion reports." },
      { step: "04", title: "Team Training", desc: "Onboard sales and support teams with role-based access controls." },
    ],
  },
  "mobile-app-development": {
    timeline: "5–12 Weeks",
    startingPrice: "₹65,000+",
    tech: ["React Native", "Expo", "Flutter", "Node.js", "Firebase", "PostgreSQL"],
    process: [
      { step: "01", title: "App Flow & Prototype", desc: "Create interactive mobile user journeys and screen prototypes." },
      { step: "02", title: "Cross-Platform Build", desc: "Develop smooth iOS and Android interfaces with offline caching." },
      { step: "03", title: "API & Payment Sync", desc: "Integrate push notifications, Razorpay/Stripe, and secure auth." },
      { step: "04", title: "Store Deployment", desc: "Handle Google Play Store and Apple App Store build submissions." },
    ],
  },
  "digital-marketing": {
    timeline: "Monthly / Ongoing",
    startingPrice: "₹12,000 / mo",
    tech: ["Google Search Console", "GA4", "Google Ads", "Meta Ads Manager", "SEMrush", "Schema.org"],
    process: [
      { step: "01", title: "Audit & Market Research", desc: "Analyze search rankings, competitors, and high-intent audience segments." },
      { step: "02", title: "Campaign & Funnel Setup", desc: "Configure tracking pixels, landing pages, and keyword/ad groups." },
      { step: "03", title: "Execution & Content", desc: "Publish SEO content, ad creatives, and targeted outreach campaigns." },
      { step: "04", title: "ROI Optimization", desc: "Track cost-per-lead and scale top-performing channels weekly." },
    ],
  },
  "ui-ux-and-creative": {
    timeline: "1–4 Weeks",
    startingPrice: "₹9,999+",
    tech: ["Figma", "Adobe Illustrator", "Photoshop", "Design Tokens", "Interactive Prototyping"],
    process: [
      { step: "01", title: "Brand Discovery", desc: "Understand visual tone, target audience, and competitor positioning." },
      { step: "02", title: "Concepts & Wireframes", desc: "Explore typography, color palettes, and layout directions." },
      { step: "03", title: "Iterative Refinement", desc: "Refine high-fidelity screens and brand assets with your feedback." },
      { step: "04", title: "Design System Handoff", desc: "Deliver production-ready Figma files, SVGs, and brand guidelines." },
    ],
  },
  "automation-and-integration": {
    timeline: "1–5 Weeks",
    startingPrice: "₹18,000+",
    tech: ["WhatsApp Cloud API", "Razorpay / Stripe", "REST / GraphQL", "Node.js", "Python", "Webhooks"],
    process: [
      { step: "01", title: "Workflow Audit", desc: "Identify repetitive manual steps and disconnected software tools." },
      { step: "02", title: "API & Webhook Design", desc: "Architect secure, rate-limited data sync pipelines with error retries." },
      { step: "03", title: "Integration & Testing", desc: "Verify sandbox transactions, message templates, and payload logs." },
      { step: "04", title: "Live Monitoring", desc: "Deploy automated alerts and real-time execution dashboards." },
    ],
  },
};

export const SERVICE_CATEGORIES = [
  {
    code: "A",
    id: "website-development",
    categorySlug: "website-development",
    title: "Website Development",
    shortTitle: "Web Development",
    tagline: "Fast, responsive, SEO-engineered websites built to convert visitors into customers.",
    services: [
      "Business Website Development",
      "Corporate Website Development",
      "E-commerce Website Development",
      "Portfolio Website",
      "Landing Page Development",
      "Custom Website Development",
      "WordPress Development",
      "Website Redesign",
      "Website Maintenance",
    ],
  },
  {
    code: "B",
    id: "software-development",
    categorySlug: "custom-software-development",
    title: "Software Development",
    shortTitle: "Software",
    tagline: "Tailored ERP, billing, inventory, and operations software engineered around your business.",
    services: [
      "Custom Software Development",
      "Business Management Software",
      "ERP Software",
      "Inventory Management Software",
      "Billing & Accounting Software",
      "HR Management Software",
      "School Management Software",
      "Hospital Management Software",
      "Booking Management Software",
      "Automation Software",
    ],
  },
  {
    code: "C",
    id: "crm-development",
    categorySlug: "crm-development",
    title: "CRM Development",
    shortTitle: "CRM Systems",
    tagline: "Centralize leads, automate WhatsApp follow-ups, and close deals faster with custom CRMs.",
    services: [
      "Custom CRM Development",
      "Sales CRM",
      "Lead Management CRM",
      "Customer Management System",
      "Real Estate CRM",
      "Education CRM",
      "Marketing CRM",
      "WhatsApp CRM Integrations",
      "CRM Automation",
    ],
  },
  {
    code: "D",
    id: "mobile-app-development",
    categorySlug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    tagline: "Native-feel Android and iOS applications for customers, e-commerce, and internal teams.",
    services: [
      "Android App Development",
      "iOS App Development",
      "Cross-Platform App Development",
      "Business Applications",
      "E-commerce Applications",
      "Customer Applications",
      "Employee Applications",
    ],
  },
  {
    code: "E",
    id: "digital-marketing",
    categorySlug: "digital-marketing",
    title: "Digital Marketing Services",
    shortTitle: "Digital Marketing",
    tagline: "Data-driven SEO, paid ads, and growth campaigns that generate qualified leads consistently.",
    services: [
      "Search Engine Optimization (SEO)",
      "Local SEO",
      "Technical SEO",
      "On-Page SEO",
      "Off-Page SEO",
      "Social Media Marketing",
      "Google Ads",
      "Meta Ads",
      "Content Marketing",
      "Email Marketing",
      "Lead Generation",
      "Performance Marketing",
      "Brand Awareness Campaigns",
      "Online Reputation Management",
    ],
  },
  {
    code: "F",
    id: "ui-ux-and-creative",
    categorySlug: "ui-ux-and-creative",
    title: "UI/UX & Creative Services",
    shortTitle: "UI/UX & Branding",
    tagline: "Distinctive brand identities, intuitive web/app interfaces, and high-impact visual assets.",
    services: [
      "UI/UX Design",
      "Logo Design",
      "Brand Identity",
      "Graphic Design",
      "Social Media Creatives",
      "Website UI Design",
      "App UI Design",
    ],
  },
  {
    code: "G",
    id: "automation-and-integration",
    categorySlug: "automation-and-integration",
    title: "Business Automation & Integration",
    shortTitle: "Automation & APIs",
    tagline: "Connect WhatsApp API, payment gateways, and third-party tools into seamless automated workflows.",
    services: [
      "WhatsApp API Integration",
      "Payment Gateway Integration",
      "API Development",
      "Third-Party Integrations",
      "Workflow Automation",
      "Sales Automation",
      "Marketing Automation",
    ],
  },
];

// Build flat lookup map for every individual service AND every category slug
export const ALL_SERVICE_DETAILS = (() => {
  const map = {};

  SERVICE_CATEGORIES.forEach((cat) => {
    const defaults = CATEGORY_DEFAULTS[cat.id];

    // 1. Register Category-level SEO slug (e.g., /services/website-development, /services/digital-marketing)
    map[cat.categorySlug] = {
      slug: cat.categorySlug,
      title: cat.title,
      categoryCode: cat.code,
      categoryTitle: cat.title,
      subtitle: cat.tagline,
      overview: `Inalgo Technologies provides end-to-end ${cat.title.toLowerCase()} solutions tailored to modern businesses. From initial strategy and architecture to deployment and ongoing support, our team builds reliable systems engineered for speed, usability, and measurable ROI.`,
      deliverables: cat.services.map((srv) => ({
        title: srv,
        desc: `Custom-engineered ${srv.toLowerCase()} tailored to your business requirements, branding, and scalability targets.`,
      })),
      technologies: defaults.tech,
      process: defaults.process,
      timeline: defaults.timeline,
      startingPrice: defaults.startingPrice,
      relatedServices: cat.services.map((name) => ({
        name,
        slug: slugifyService(name),
      })),
    };

    // 2. Register every individual service SEO slug (e.g., /services/custom-software-development, /services/whatsapp-api-integration)
    cat.services.forEach((serviceName) => {
      const slug = slugifyService(serviceName);
      map[slug] = {
        slug,
        title: serviceName,
        categoryCode: cat.code,
        categoryTitle: cat.title,
        subtitle: `Custom ${serviceName} designed around your exact workflow—built with modern architecture, transparent pricing, and faster delivery.`,
        overview: `At Inalgo Technologies, our ${serviceName} service helps startups, SMEs, and growing enterprises eliminate manual bottlenecks and accelerate digital growth. Rather than forcing you into rigid templates, we tailor every module, integration, and user interface around your operational goals.`,
        deliverables: [
          {
            title: "Custom Architecture & Planning",
            desc: `Requirement mapping, user flow design, and scalable technical blueprint built specifically for ${serviceName}.`,
          },
          {
            title: "Modern Responsive Experience",
            desc: "Fast, mobile-first interfaces engineered for seamless usability across desktop, tablet, and smartphone devices.",
          },
          {
            title: "Security, SEO & Performance",
            desc: "Clean, optimized code with role-based security, fast load times, and search-engine-friendly structure.",
          },
          {
            title: "Testing, Launch & Support",
            desc: "Thorough multi-device QA testing, smooth production deployment, team training, and dedicated post-launch support.",
          },
        ],
        technologies: defaults.tech,
        process: defaults.process,
        timeline: defaults.timeline,
        startingPrice: defaults.startingPrice,
        relatedServices: cat.services
          .filter((item) => item !== serviceName)
          .slice(0, 6)
          .map((name) => ({
            name,
            slug: slugifyService(name),
          })),
      };
    });
  });

  return map;
})();