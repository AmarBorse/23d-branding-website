import "./globals.css";
import { site } from "@/content/site";
import SiteChrome from "@/components/SiteChrome";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, seo, businessJsonLd } from "@/lib/seo";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: seo.homeTitle, template: `%s | ${site.fullName}` },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: site.fullName,
  authors: [{ name: site.fullName, url: SITE_URL }],
  creator: site.fullName,
  publisher: site.fullName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "en_IN", url: SITE_URL, siteName: site.fullName,
    title: seo.homeTitle, description: seo.description,
  },
  twitter: { card: "summary_large_image", title: seo.homeTitle, description: seo.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // Google Search Console "HTML tag" verification: set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in Vercel (the code inside content="…")
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
  formatDetection: { telephone: false },
};
export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

// Runs before the page paints, so there's no white flash for night-mode visitors.
// Day mode is the default (the design); night mode only if the visitor picked it.
const themeScript = `(function(){try{var s=localStorage.getItem('theme');document.documentElement.dataset.theme=s||'light';}catch(e){document.documentElement.dataset.theme='light';}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preload" href="/fonts/figtree-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/images/hero-bg.jpg" as="image" />
      </head>
      <body>
        <JsonLd data={businessJsonLd()} />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
