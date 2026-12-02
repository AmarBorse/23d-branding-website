import { SITE_URL } from "@/lib/seo";
import { getProjectPageSlugs } from "@/lib/data";

export const revalidate = 3600; // new project pages from the admin panel appear within an hour

// /sitemap.xml: the list of pages Google should index (project pages are added automatically).
export default async function sitemap() {
  const now = new Date();
  const pages = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/work", priority: 0.9, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/festival-posts", priority: 0.8, changeFrequency: "weekly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  ];
  let slugs = [];
  try { slugs = await getProjectPageSlugs(); } catch {}
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p.path}`, lastModified: now, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...slugs.map((s) => ({ url: `${SITE_URL}/work/${s}`, lastModified: now, changeFrequency: "monthly", priority: 0.6 })),
  ];
}
