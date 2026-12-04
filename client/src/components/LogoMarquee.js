import React from "react";
import "./LogoMarquee.css";

const CLIENT_LOGOS = [
  {
    name: "AI GREEN EV",
    url: "https://www.aigreenev.com/",
    tagline: "Electric Vehicles",
    featured: true,
    renderLogo: () => (
      <div className="aigreenev-brand">
        <svg
          className="aigreenev-mark"
          viewBox="0 0 64 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="aiGreenGrad"
              x1="4"
              y1="4"
              x2="60"
              y2="52"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#16A34A" />
            </linearGradient>
          </defs>
          {/* Left 'A' peak */}
          <path
            d="M4 50L23 6L34 29H24L22.5 24L12.5 50H4Z"
            fill="url(#aiGreenGrad)"
          />
          {/* Top 'E' bar */}
          <path d="M31 6H58L55 13H34.5L31 6Z" fill="url(#aiGreenGrad)" />
          {/* Middle 'E' bar */}
          <path d="M37 24.5H54L51 31.5H40.5L37 24.5Z" fill="url(#aiGreenGrad)" />
          {/* Bottom 'E' bar connected to 'A' base */}
          <path d="M20 43H58L55 50H17L20 43Z" fill="url(#aiGreenGrad)" />
        </svg>
        <div className="aigreenev-text">
          <span className="aigreenev-title">AI GREEN EV</span>
          <span className="aigreenev-sub">TECHNOLOGY</span>
        </div>
      </div>
    ),
  },
  {
    name: "WanderMind AI",
    url: "https://wandermindaiin.vercel.app/",
    tagline: "AI Trip & Knowledge Graph",
  },
  {
    name: "DiwaliGlow",
    url: "https://diwaliglowstore.vercel.app/",
    tagline: "D2C E-Commerce",
  },
  {
    name: "MILOZA",
    url: "https://milozacom.vercel.app/",
    tagline: "Social Discovery",
  },
  {
    name: "CafeFlow",
    url: "#portfolio",
    tagline: "Mobile Ordering App",
  },
  {
    name: "Cognara AI",
    url: "#portfolio",
    tagline: "Enterprise RAG Support",
  },
  {
    name: "Nivora",
    url: "#portfolio",
    tagline: "Automated SQL & AI Agents",
  },
  {
    name: "Veltrix",
    url: "#portfolio",
    tagline: "Real-Time Ranking Engine",
  },
];

function LogoMarquee() {
  const repeatedLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      className="logo-marquee-section"
      aria-label="Trusted clients and platforms"
    >
      <div className="logo-marquee-container">
        <div className="logo-marquee-header">
          <span className="logo-marquee-badge">
            <span className="marquee-dot" aria-hidden="true" />
            <span>CLIENTS &amp; DEPLOYMENTS</span>
          </span>
          <h2 className="logo-marquee-title">
            Trusted by{" "}
            <span className="marquee-accent-text">growing businesses</span>
          </h2>
          <p className="logo-marquee-subtitle">
            Powering custom websites, EV platforms, mobile applications, and
            AI-driven software across industries.
          </p>
        </div>

        <div className="logo-marquee-wrapper">
          <div className="logo-marquee-track">
            <div className="logo-marquee-content">
              {repeatedLogos.map((client, index) => {
                const isExternal = client.url.startsWith("http");
                return (
                  <a
                    key={`${client.name}-${index}`}
                    href={client.url}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className={`logo-marquee-item ${
                      client.featured ? "is-featured-client" : ""
                    }`}
                    aria-label={`Visit ${client.name}`}
                  >
                    {client.renderLogo ? (
                      client.renderLogo()
                    ) : (
                      <div className="brand-wordmark">
                        <span className="brand-wordmark-name">
                          {client.name}
                        </span>
                        <span className="brand-wordmark-tag">
                          {client.tagline}
                        </span>
                      </div>
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LogoMarquee;