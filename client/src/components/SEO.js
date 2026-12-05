import React, { useMemo } from "react";
import PropTypes from "prop-types";

const SITE_URL = "https://inalgotechnologies.vercel.app";
const SITE_NAME = "Inalgo Technologies";
const DEFAULT_DESCRIPTION =
  "Inalgo Technologies builds custom websites, business software, CRM systems, mobile apps, and AI agents with affordable pricing and fast delivery.";

function buildDefaultGraph(siteUrl, description) {
  const cleanUrl = siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`;
  const base = siteUrl.replace(/\/+$/, "");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${cleanUrl}#organization`,
        name: "Inalgo Technologies Private Limited",
        alternateName: ["Inalgo Technologies", "Inalgo"],
        url: cleanUrl,
        logo: `${base}/logo.png`,
        description,
        telephone: "+91-8787222966",
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        sameAs: [
          "https://www.instagram.com/inaialgo/",
          "https://anmolmishra09-bhaiinalgoai.vercel.app/",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-8787222966",
          contactType: "Customer Service",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
          url: `${base}/contact`,
        },
        knowsAbout: [
          "Custom Website Development",
          "Custom Business Software & ERP",
          "Sales CRM Systems",
          "Mobile App Development",
          "AI Agents & Workflow Automation",
          "WhatsApp Cloud API Integration",
          "SEO, AEO & GEO Optimization",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${cleanUrl}#website`,
        url: cleanUrl,
        name: SITE_NAME,
        description,
        publisher: {
          "@id": `${cleanUrl}#organization`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: `${cleanUrl}?s={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

function mergeStructuredData(defaultGraph, schemaOrg) {
  if (!schemaOrg) {
    return defaultGraph;
  }

  const baseNodes = Array.isArray(defaultGraph["@graph"])
    ? defaultGraph["@graph"]
    : [defaultGraph];

  let extraNodes = [];
  if (Array.isArray(schemaOrg)) {
    extraNodes = schemaOrg;
  } else if (Array.isArray(schemaOrg["@graph"])) {
    extraNodes = schemaOrg["@graph"];
  } else {
    extraNodes = [schemaOrg];
  }

  const normalizedExtra = extraNodes.map((node) => {
    const { "@context": _ignoredContext, ...rest } = node || {};
    return rest;
  });

  return {
    "@context": "https://schema.org",
    "@graph": [...baseNodes, ...normalizedExtra],
  };
}

const SEO = ({
  title,
  description = DEFAULT_DESCRIPTION,
  canonicalUrl = `${SITE_URL}/`,
  keywords,
  robots = "index, follow",
  openGraph,
  twitter,
  schemaOrg,
}) => {
  const publicBase = (process.env.PUBLIC_URL || "").replace(/\/+$/, "");
  const defaultImage = publicBase ? `${publicBase}/logo.png` : `${SITE_URL}/logo.png`;

  const ogUrl = openGraph?.url || canonicalUrl;
  const ogTitle = openGraph?.title || title;
  const ogDescription = openGraph?.description || description;
  const ogImage = openGraph?.image || defaultImage;
  const ogImageAlt = openGraph?.imageAlt || `${SITE_NAME} preview`;

  const twUrl = twitter?.url || canonicalUrl;
  const twTitle = twitter?.title || title;
  const twDescription = twitter?.description || description;
  const twImage = twitter?.image || defaultImage;

  const combinedSchemaJson = useMemo(() => {
    const defaultGraph = buildDefaultGraph(SITE_URL, DEFAULT_DESCRIPTION);
    const merged = mergeStructuredData(defaultGraph, schemaOrg);
    return JSON.stringify(merged);
  }, [schemaOrg]);

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook / AI Link Previews */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={ogUrl} />
      <meta property="og:title" content={ogTitle} />
      <meta property="og:description" content={ogDescription} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={ogImageAlt} />
      <meta property="og:site_name" content={SITE_NAME} />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={twUrl} />
      <meta name="twitter:title" content={twTitle} />
      <meta name="twitter:description" content={twDescription} />
      <meta name="twitter:image" content={twImage} />

      {/* Combined JSON-LD Structured Data (SEO + AEO + GEO) */}
      <script type="application/ld+json">{combinedSchemaJson}</script>
    </>
  );
};

SEO.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  canonicalUrl: PropTypes.string,
  keywords: PropTypes.string,
  robots: PropTypes.string,
  openGraph: PropTypes.shape({
    url: PropTypes.string,
    title: PropTypes.string,
    description: PropTypes.string,
    image: PropTypes.string,
    imageAlt: PropTypes.string,
  }),
  twitter: PropTypes.shape({
    url: PropTypes.string,
    title: PropTypes.string,
    description: PropTypes.string,
    image: PropTypes.string,
  }),
  schemaOrg: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.arrayOf(PropTypes.object),
  ]),
};

export default SEO;