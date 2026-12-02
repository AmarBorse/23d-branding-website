// ─────────────────────────────────────────────────────────────
//  SEO settings: the website address and the text Google shows.
//
//  SITE_URL: the address Google should use for the site.
//    • Set NEXT_PUBLIC_SITE_URL in Vercel when you connect your own domain,
//      e.g. https://www.23dbranding.com
//    • Without it, Vercel's main address for the project is used automatically.
// ─────────────────────────────────────────────────────────────
import { site } from "@/content/site";

const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || fromVercel || "https://23d-branding-website-mu.vercel.app").replace(/\/$/, "");

export const seo = {
  // shown as the blue headline in Google for the home page
  homeTitle: "23D Branding | Branding & Design Agency in Nashik",
  description:
    "23D Branding is a branding and design agency in Nashik, Maharashtra. We create logos and brand identities, websites, social media marketing, packaging and brochure design that help businesses stand out.",
  keywords: [
    "23D Branding", "23dbranding", "23D", "branding agency Nashik", "branding agency in Nashik", "design agency Nashik",
    "logo design Nashik", "brand identity design", "website design Nashik", "web development Nashik",
    "social media marketing Nashik", "packaging design", "brochure design", "creative agency Maharashtra",
  ],
  pages: {
    work: {
      title: "Our Work – Branding, Website & Packaging Projects",
      description: "Projects by 23D Branding, Nashik: brand identities, logos, websites, social media campaigns, packaging and brochures for businesses across Maharashtra.",
    },
    services: {
      title: "Services – Branding, Logo, Website & Packaging Design",
      description: "Brand identity design, web design & development, social media marketing, packaging design and brochure design by 23D Branding, a creative agency in Nashik.",
    },
    about: {
      title: "About Us – Creative Branding Studio in Nashik",
      description: "Meet 23D Branding, a creative branding and digital design studio in Nashik. Our vision, mission, core values, process and team.",
    },
    festival: {
      title: "Festival Post Design for Social Media – Yearly Packages",
      description: "Branded festival and special-day posts for Instagram, Facebook, WhatsApp and LinkedIn. Yearly festival post packages by 23D Branding, Nashik.",
    },
    contact: {
      title: "Contact – Start Your Branding Project",
      description: `Talk to 23D Branding in Nashik about your logo, branding, website, social media or packaging project. Email ${site.email}.`,
    },
  },
};

// Business details for Google (structured data). Shown in search results and Google's knowledge panel.
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${SITE_URL}/#organization`,
        name: site.fullName,
        alternateName: ["23dbranding", "23D Branding Solutions", "23D"],
        url: SITE_URL,
        logo: `${SITE_URL}/images/brand-logo.png`,
        image: `${SITE_URL}/opengraph-image.jpg`,
        description: seo.description,
        email: site.email,
        address: { "@type": "PostalAddress", addressLocality: "Nashik", addressRegion: "Maharashtra", addressCountry: "IN" },
        areaServed: [{ "@type": "City", name: "Nashik" }, { "@type": "State", name: "Maharashtra" }, { "@type": "Country", name: "India" }],
        sameAs: site.socials.map((s) => s.href),
        knowsAbout: ["Brand identity design", "Logo design", "Web design and development", "Social media marketing", "Packaging design", "Brochure design"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: site.fullName,
        alternateName: "23dbranding",
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
      },
    ],
  };
}
