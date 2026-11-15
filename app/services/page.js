import { seo } from "@/lib/seo";
import { services } from "@/content/services";
import { site } from "@/content/site";
import ServicesHero from "@/components/ServicesHero";
import ServiceList from "@/components/ServiceList";
import CtaSpotlight from "@/components/CtaSpotlight";

export const metadata = {
  title: seo.pages.services.title,
  description: seo.pages.services.description,
  alternates: { canonical: "/services" },
  openGraph: { title: `${seo.pages.services.title} | 23D Branding`, description: seo.pages.services.description, url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero text={site.servicesIntro} />
      <section className="dark svc-section">
        <div className="container">
          <ServiceList services={services} />
        </div>
      </section>
      <CtaSpotlight />
    </>
  );
}
