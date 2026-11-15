import { SITE_URL } from "@/lib/seo";

// /robots.txt: lets search engines read the site, but not the admin panel or the APIs.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
