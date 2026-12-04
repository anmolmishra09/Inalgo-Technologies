export const slugifyProduct = (text) =>
  text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const FLAGSHIP_LIVE_PRODUCTS = [
  {
    slug: "bhaiai",
    group: "Flagship Live Products",
    badge: "AI ASSISTANT & AGENT",
    name: "BhaiAI",
    tagline: "Intelligent AI Assistant & Autonomous Business Agent Platform",
    liveUrl: "https://bhaiinalgoai.vercel.app/",
    introduction:
      "BhaiAI is Inalgo Technologies' flagship conversational AI assistant and autonomous workflow agent. Built to understand natural queries, automate repetitive tasks, and assist teams and customers in real time, BhaiAI brings fast, contextual AI intelligence into daily operations.",
    keyFeatures: [
      "Natural conversational AI with context-aware multi-turn memory",
      "Instant knowledge retrieval and automated customer support responses",
      "Task execution, summarization, and workflow assistance",
      "Responsive web and desktop-ready interface with fast streaming replies",
      "Easy embedding and API connectivity for business websites and apps",
      "Role-based controls and customizable brand persona",
    ],
    problemsSolved: [
      "Slow customer response times outside business hours",
      "Repetitive FAQ and support queries overloading staff",
      "Scattered internal knowledge that takes minutes to search manually",
      "High operational cost of 24/7 human-only frontline support",
    ],
    benefits: [
      "Instant 24/7 responses across web and customer touchpoints",
      "Reduces frontline support workload significantly",
      "Improves lead capture and visitor engagement automatically",
      "Scales effortlessly as user traffic grows",
    ],
    dashboardPreview: {
      windowTitle: "bhaiai.inalgo.engine // live-agent-console",
      headline: "Active AI Agent Telemetry",
      kpis: [
        { label: "AVG RESPONSE", value: "0.8s", trend: "Real-Time Stream" },
        { label: "RESOLUTION RATE", value: "91%", trend: "Automated" },
        { label: "UPTIME SLA", value: "99.9%", trend: "24/7 Active" },
      ],
      modules: [
        "Conversational Memory Engine",
        "Knowledge Base RAG Sync",
        "Lead Capture Webhook",
        "Multi-Language Support",
      ],
    },
    howItWorks: [
      { step: "01", title: "Connect Knowledge & Brand", desc: "Upload your FAQs, service details, documents, and tone guidelines." },
      { step: "02", title: "Configure Workflows", desc: "Set lead capture triggers, escalation rules, and API actions." },
      { step: "03", title: "Deploy Anywhere", desc: "Launch BhaiAI on your website, portal, or internal workspace." },
      { step: "04", title: "Monitor & Improve", desc: "Review conversation insights and refine responses continuously." },
    ],
    pricing: {
      starting: "₹4,999 / month",
      note: "Starter, Business, and Enterprise custom deployments available.",
    },
    faqs: [
      {
        q: "Can BhaiAI be trained on our own company data?",
        a: "Yes. BhaiAI can be connected to your documents, website pages, product catalogs, and FAQs so it answers accurately based on your business information.",
      },
      {
        q: "Can BhaiAI capture customer leads during chats?",
        a: "Yes. It collects visitor name, phone/WhatsApp, and requirements automatically and routes them straight to your CRM or email.",
      },
      {
        q: "Is custom branding supported?",
        a: "Yes. We customize the assistant name, visual theme, welcome prompts, and workflows to match your brand.",
      },
    ],
  },
  {
    slug: "miloza",
    group: "Flagship Live Products",
    badge: "SOCIAL & COMMUNITY",
    name: "MILOZA",
    tagline: "Next-Generation Social Networking & Community Discovery Platform",
    liveUrl: "https://milozacom.vercel.app/",
    introduction:
      "MILOZA is a modern social networking and community discovery web platform built to connect people around shared interests, real-time conversations, and engaging content feeds—engineered with a sleek dark-mode glassmorphic interface.",
    keyFeatures: [
      "Personalized user profiles, creator feeds, and interest-based discovery",
      "Real-time social interactions, likes, comments, and community threads",
      "Fast media sharing and responsive mobile-first web experience",
      "Smart content discovery and member recommendations",
      "Privacy controls, user moderation, and secure authentication",
      "Cloud-hosted edge performance for smooth browsing",
    ],
    problemsSolved: [
      "Cluttered, ad-heavy legacy social networks that bury genuine community interaction",
      "Difficulty discovering niche interest groups and local creators",
      "Slow, unoptimized mobile web experiences on standard social portals",
      "Lack of clean, modern community hubs for emerging brands and creators",
    ],
    benefits: [
      "High user engagement through distraction-free modern UI/UX",
      "Fast mobile-first performance across low and high bandwidth networks",
      "Built-in community retention and organic network growth",
      "Customizable white-label architecture for niche social platforms",
    ],
    dashboardPreview: {
      windowTitle: "miloza.social // community-pulse",
      headline: "Community & Engagement Overview",
      kpis: [
        { label: "FEED LATENCY", value: "45ms", trend: "Edge Cached" },
        { label: "ACTIVE THREADS", value: "1.8k+", trend: "+24% Weekly" },
        { label: "MOBILE SCORE", value: "98/100", trend: "PWA Ready" },
      ],
      modules: [
        "Real-Time Activity Feed",
        "Interest Graph Discovery",
        "Creator Profile Studio",
        "Trust & Safety Moderation",
      ],
    },
    howItWorks: [
      { step: "01", title: "Create Profile", desc: "Sign up and select your interests, skills, and community topics." },
      { step: "02", title: "Discover & Connect", desc: "Explore trending posts, follow creators, and join discussions." },
      { step: "03", title: "Share & Engage", desc: "Publish updates, media, and insights with instant feedback." },
      { step: "04", title: "Grow Communities", desc: "Build lasting networks around shared passions and goals." },
    ],
    pricing: {
      starting: "Free to Join / White-Label Available",
      note: "Contact us if you want a custom community or social platform built for your brand.",
    },
    faqs: [
      {
        q: "Can Inalgo build a similar social or community platform for our niche?",
        a: "Yes. We offer white-label and custom-built social networking platforms tailored for colleges, brands, creators, and professional communities.",
      },
      {
        q: "Is MILOZA optimized for mobile browsers?",
        a: "Yes. MILOZA is designed mobile-first with responsive layouts, smooth transitions, and fast asset loading.",
      },
    ],
  },
  {
    slug: "social-networking-and-chat-platform",
    group: "Flagship Live Products",
    badge: "REAL-TIME MESSAGING",
    name: "Social Networking & Chat Platform",
    tagline: "Real-Time Messaging, Group Channels & Interactive Social Suite",
    liveUrl: null,
    introduction:
      "A full-stack real-time social networking and instant messaging solution combining 1-on-1 chat, group channels, media sharing, presence indicators, and community feeds—ready to deploy for startups, campuses, or enterprise communities.",
    keyFeatures: [
      "Instant WebSocket 1-on-1 and group messaging with typing & read receipts",
      "Rich media sharing (images, documents, voice notes, and link previews)",
      "Social feed with posts, reactions, threaded comments, and bookmarks",
      "Online/offline presence status and push notifications",
      "Admin moderation dashboard with user reporting and role permissions",
      "End-to-end encrypted authentication and scalable cloud storage",
    ],
    problemsSolved: [
      "Fragmented communication across multiple disconnected chat and forum apps",
      "High recurring per-user fees from third-party chat SaaS providers",
      "Lack of data ownership and custom branding on public messaging apps",
      "Delayed message delivery and poor mobile responsiveness",
    ],
    benefits: [
      "100% ownership of your user network, chat history, and platform data",
      "Sub-second real-time messaging experience across web and mobile",
      "Fully customizable UI/UX matching your brand identity",
      "Ready to monetize via subscriptions, memberships, or sponsored channels",
    ],
    dashboardPreview: {
      windowTitle: "chat.inalgo.rt // socket-cluster",
      headline: "Real-Time Messaging & Channel Telemetry",
      kpis: [
        { label: "MSG DELIVERY", value: "32ms", trend: "WebSocket" },
        { label: "CONCURRENT ROOMS", value: "5,000+", trend: "Auto-Scale" },
        { label: "MEDIA SYNC", value: "Instant", trend: "CDN Backed" },
      ],
      modules: [
        "Direct & Group Chat Engine",
        "Social Feed & Reactions",
        "Push Notification Gateway",
        "Admin Moderation Panel",
      ],
    },
    howItWorks: [
      { step: "01", title: "Brand & Feature Setup", desc: "Choose chat rooms, feed modules, and user profile fields." },
      { step: "02", title: "Cloud & Socket Deployment", desc: "Configure real-time messaging servers and media storage." },
      { step: "03", title: "Web & Mobile Launch", desc: "Publish across responsive web, Android, and iOS." },
      { step: "04", title: "Community Growth", desc: "Manage members, analytics, and engagement from one admin console." },
    ],
    pricing: {
      starting: "₹55,000+ (One-Time License / Custom)",
      note: "Includes admin dashboard, source deployment, and support.",
    },
    faqs: [
      {
        q: "Does it support both web and mobile apps?",
        a: "Yes. The platform works seamlessly on mobile browsers and can be paired with dedicated Android and iOS apps.",
      },
      {
        q: "Can we moderate users and content?",
        a: "Yes. Admins get full controls to verify users, manage channels, review flagged posts, and configure permissions.",
      },
    ],
  },
  {
    slug: "water-delivery-app",
    group: "Flagship Live Products",
    badge: "ON-DEMAND LOGISTICS",
    name: "Water Delivery App",
    tagline: "Complete Jar & Can Water Supply, Subscription & Driver Tracking App",
    liveUrl: null,
    introduction:
      "A complete digital solution for packaged drinking water suppliers, RO plants, and local distribution agencies. Automates daily water jar subscriptions, empty-can return tracking, delivery boy routing, digital wallet billing, and monthly customer statements.",
    keyFeatures: [
      "Customer mobile app for 1-tap jar ordering, vacation pause, and recurring schedules",
      "Empty jar / bottle return ledger so you never lose costly containers",
      "Delivery agent app with route-wise drop lists and instant delivery confirmation",
      "Prepaid wallet, UPI/Razorpay payments, and automated monthly PDF bills",
      "WhatsApp order & payment reminders integrated automatically",
      "Owner admin dashboard tracking daily dispatches, stock, and pending dues",
    ],
    problemsSolved: [
      "Lost water jars and unrecorded empty container returns",
      "Paper register errors in daily morning/evening delivery counts",
      "Delayed monthly bill collection and payment disputes with customers",
      "Lack of real-time visibility into delivery boy routes and stock levels",
    ],
    benefits: [
      "Eliminates container leakage with accurate jar-in / jar-out tracking",
      "Saves 2–3 hours daily on manual register entries and billing calculations",
      "Faster cash flow through prepaid wallets and automated UPI payment links",
      "Professional branded mobile app that builds customer loyalty",
    ],
    dashboardPreview: {
      windowTitle: "aquaflow.inalgo // dispatch-control",
      headline: "Daily Water Supply & Jar Ledger",
      kpis: [
        { label: "JARS DISPATCHED", value: "640 / day", trend: "On Route" },
        { label: "EMPTY RETURNS", value: "99.2%", trend: "Tracked" },
        { label: "MONTHLY BILLING", value: "1-Click", trend: "Auto UPI" },
      ],
      modules: [
        "Customer Subscription App",
        "Driver Route & Drop App",
        "Empty Can Ledger",
        "Auto Billing & WhatsApp Alerts",
      ],
    },
    howItWorks: [
      { step: "01", title: "Onboard Customers & Routes", desc: "Import existing customer lists, jar rates, and delivery zones." },
      { step: "02", title: "Assign Delivery Agents", desc: "Allocate morning/evening routes to drivers on their mobile app." },
      { step: "03", title: "Track Drops & Returns", desc: "Drivers log delivered and returned jars in seconds at each doorstep." },
      { step: "04", title: "Auto-Generate Bills", desc: "Send monthly invoices and UPI payment links automatically." },
    ],
    pricing: {
      starting: "₹29,999+ (Complete Web + Android Suite)",
      note: "Available as a ready-to-launch branded app or customized for multi-plant distributors.",
    },
    faqs: [
      {
        q: "Does it track empty water jars returned by customers?",
        a: "Yes. Every delivery records both filled jars delivered and empty jars collected, maintaining an exact balance per customer.",
      },
      {
        q: "Can customers pause deliveries when out of town?",
        a: "Yes. Customers can mark vacation dates directly in the app so drivers skip those days automatically.",
      },
    ],
  },
];

const READY_MADE_ITEMS = [
  {
    name: "Sales CRM",
    badge: "READY-MADE",
    tagline: "Visual sales pipeline, deal tracking, and revenue forecasting for high-velocity sales teams.",
    timeline: "3–5 Days Setup",
    starting: "₹14,999+",
  },
  {
    name: "Lead Management System",
    badge: "READY-MADE",
    tagline: "Capture leads from web, WhatsApp, and ads automatically with smart agent assignment and reminders.",
    timeline: "3–5 Days Setup",
    starting: "₹12,999+",
  },
  {
    name: "Inventory Management",
    badge: "READY-MADE",
    tagline: "Real-time stock tracking, low-stock alerts, barcode support, and multi-warehouse transfers.",
    timeline: "4–7 Days Setup",
    starting: "₹18,999+",
  },
  {
    name: "Billing Software",
    badge: "READY-MADE",
    tagline: "Fast GST-ready invoicing, POS receipts, payment tracking, and automated customer ledgers.",
    timeline: "2–4 Days Setup",
    starting: "₹11,999+",
  },
  {
    name: "Employee Management",
    badge: "READY-MADE",
    tagline: "Attendance tracking, leave approvals, shift scheduling, payroll summaries, and role permissions.",
    timeline: "4–7 Days Setup",
    starting: "₹16,999+",
  },
  {
    name: "Appointment Booking",
    badge: "READY-MADE",
    tagline: "Online slot booking, calendar sync, automated WhatsApp/SMS reminders, and advance payments.",
    timeline: "3–5 Days Setup",
    starting: "₹13,999+",
  },
  {
    name: "Marketing Automation Tools",
    badge: "READY-MADE",
    tagline: "Automated WhatsApp broadcasts, email drip campaigns, audience segmentation, and ROI analytics.",
    timeline: "3–6 Days Setup",
    starting: "₹15,999+",
  },
];

const CUSTOM_BUILT_ITEMS = [
  {
    name: "Custom CRM",
    badge: "CUSTOM-BUILT",
    tagline: "Tailored customer relationship workflows, custom fields, approvals, and deep third-party integrations.",
    timeline: "3–7 Weeks",
    starting: "₹39,999+",
  },
  {
    name: "Custom ERP",
    badge: "CUSTOM-BUILT",
    tagline: "Unified enterprise resource planning connecting finance, procurement, inventory, HR, and operations.",
    timeline: "6–14 Weeks",
    starting: "₹85,000+",
  },
  {
    name: "Custom Business Software",
    badge: "CUSTOM-BUILT",
    tagline: "Bespoke internal portals, automation engines, and operational dashboards engineered around your rules.",
    timeline: "4–10 Weeks",
    starting: "₹45,000+",
  },
  {
    name: "Industry-Specific Applications",
    badge: "CUSTOM-BUILT",
    tagline: "Specialized web and mobile platforms for healthcare, real estate, education, logistics, and retail.",
    timeline: "5–12 Weeks",
    starting: "₹55,000+",
  },
  {
    name: "Custom SaaS Platforms",
    badge: "CUSTOM-BUILT",
    tagline: "Multi-tenant cloud software products with subscription billing, RBAC, analytics, and public APIs.",
    timeline: "8–16 Weeks",
    starting: "₹1,20,000+",
  },
];

const buildProductDetail = (item, groupName) => {
  const slug = slugifyProduct(item.name);
  const isCustom = groupName === "Custom-Built Products";

  return {
    slug,
    group: groupName,
    badge: item.badge,
    name: item.name,
    tagline: item.tagline,
    liveUrl: null,
    introduction: `${item.name} by Inalgo Technologies is a ${
      isCustom
        ? "bespoke, custom-engineered software solution designed from the ground up around your exact operational workflows, user roles, and scalability goals."
        : "ready-to-deploy business product built for fast setup, intuitive daily usability, and immediate operational efficiency."
    } ${item.tagline}`,
    keyFeatures: [
      `Centralized cloud dashboard for ${item.name.toLowerCase()} with real-time updates`,
      "Role-based access control for owners, managers, and team members",
      "Automated WhatsApp, email, and in-app notifications & reminders",
      "Exportable Excel / PDF reports and visual performance analytics",
      "Mobile-responsive interface accessible from desktop, tablet, and phone",
      isCustom
        ? "Custom API integrations with payment gateways, ERPs, and third-party tools"
        : "Fast onboarding with pre-configured templates and custom branding",
    ],
    problemsSolved: [
      "Manual spreadsheet tracking, paper registers, and scattered team data",
      "Slow turnaround times and missed follow-ups across departments",
      "Lack of real-time visibility into daily metrics, stock, or team output",
      "High licensing overhead from rigid foreign software tools",
    ],
    benefits: [
      "Saves hours of repetitive manual work every week",
      "Reduces human errors with automated calculations and validation",
      "Gives business owners real-time clarity from anywhere",
      isCustom
        ? "100% tailored to your business rules with full ownership"
        : "Go live within days with affordable, predictable pricing",
    ],
    dashboardPreview: {
      windowTitle: `${slug}.inalgo.cloud // workspace`,
      headline: `${item.name} — Live Operations Snapshot`,
      kpis: [
        { label: "SETUP TIME", value: item.timeline, trend: "Fast Launch" },
        { label: "EFFICIENCY GAIN", value: "+65%", trend: "Automated" },
        { label: "CLOUD ACCESS", value: "24/7", trend: "99.9% SLA" },
      ],
      modules: [
        "Real-Time Analytics Board",
        "Role & Permission Manager",
        "Automated Alerts & Reports",
        "WhatsApp & API Sync",
      ],
    },
    howItWorks: [
      {
        step: "01",
        title: "Requirement & Workflow Review",
        desc: `We review your current process and configure ${item.name} to fit your exact team structure.`,
      },
      {
        step: "02",
        title: isCustom ? "Custom Design & Development" : "Branding & Data Setup",
        desc: isCustom
          ? "Our engineers build your custom modules, dashboards, and integrations in weekly sprints."
          : "We apply your company logo, user roles, tax/business settings, and import existing data.",
      },
      {
        step: "03",
        title: "QA Testing & Team Training",
        desc: "We verify every workflow and conduct a hands-on training session for your staff.",
      },
      {
        step: "04",
        title: "Go Live & Ongoing Support",
        desc: "Launch into daily production backed by dedicated technical support and future upgrades.",
      },
    ],
    pricing: {
      starting: item.starting,
      note: isCustom
        ? "Custom quote provided after a free 1-on-1 requirement consultation."
        : "Flexible one-time setup or annual support plans available.",
    },
    faqs: [
      {
        q: `Can ${item.name} be customized to match our specific business rules?`,
        a: "Yes. Even our ready-made products support custom fields, branding, and workflow adjustments, while our custom-built tier is engineered 100% around your exact specifications.",
      },
      {
        q: "Can we access the system on mobile phones as well as laptops?",
        a: "Yes. All Inalgo products feature responsive web interfaces and can also be paired with dedicated Android/iOS mobile apps.",
      },
      {
        q: "Do you provide training and post-launch support?",
        a: "Yes. Every deployment includes onboarding training for your team and dedicated technical support.",
      },
    ],
  };
};

export const READY_MADE_PRODUCTS = READY_MADE_ITEMS.map((item) =>
  buildProductDetail(item, "Ready-Made Products")
);

export const CUSTOM_BUILT_PRODUCTS = CUSTOM_BUILT_ITEMS.map((item) =>
  buildProductDetail(item, "Custom-Built Products")
);

export const ALL_PRODUCTS = [
  ...FLAGSHIP_LIVE_PRODUCTS,
  ...READY_MADE_PRODUCTS,
  ...CUSTOM_BUILT_PRODUCTS,
];

export const PRODUCTS_BY_SLUG = ALL_PRODUCTS.reduce((acc, prod) => {
  acc[prod.slug] = prod;
  return acc;
}, {});