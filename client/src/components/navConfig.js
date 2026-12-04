export const navItems = [
  { label: "Home", path: "/" },
  {
    label: "Services",
    path: "/OurServices.js",
    children: [
      {
        label: "Our Services",
        path: "/services",
        desc: "All digital & web services",
      },
      {
        label: "Solutions",
        path: "/solutions",
        desc: "Industry-wise custom solutions",
      },
      {
        label: "Products",
        path: "/products",
        desc: "Ready-made & custom tools",
      },
      {
        label: "Technologies",
        path: "/technologies",
        desc: "Modern development stack",
      },
    ],
  },
  {
    label: "Work",
    path: "/portfoliopage",
    children: [
      {
        label: "Portfolio",
        path: "/portfoliopage",
        desc: "Projects & case studies",
      },
      {
        label: "Industries",
        path: "/industries",
        desc: "Business categories we serve",
      },
      {
        label: "Our Process",
        path: "/process",
        desc: "End-to-end development workflow",
      },
    ],
  },
  { label: "Pricing", path: "/pricing" },
  {
    label: "Company",
    path: "/about",
    children: [
      {
        label: "About Us",
        path: "/about",
        desc: "Company story & vision",
      },
      {
        label: "Blog & Resources",
        path: "/blog",
        desc: "Insights, SEO & knowledge",
      },
      {
        label: "Careers",
        path: "/careers",
        desc: "Hiring & open opportunities",
      },
    //   {
    //     label: "FAQ",
    //     path: "/faq",
    //     desc: "Common customer questions",
    //   },
    ],
  },
  { label: "Contact", path: "/contact" },
];

export const legalLinks = [
  { label: "Privacy Policy", path: "/privacy-policy" },
  { label: "Terms & Conditions", path: "/terms" },
  { label: "Refund Policy", path: "/refund-policy" },
  { label: "Disclaimer", path: "/disclaimer" },
];