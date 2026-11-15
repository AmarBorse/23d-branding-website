import { seo } from "@/lib/seo";
import { workIntro } from "@/content/work";
import { getWorkCategories } from "@/lib/data";
import WorkHero from "@/components/WorkHero";
import WorkTabs from "@/components/WorkTabs";
import CtaSpotlight from "@/components/CtaSpotlight";

export const metadata = {
  title: seo.pages.work.title,
  description: seo.pages.work.description,
  alternates: { canonical: "/work" },
  openGraph: { title: `${seo.pages.work.title} | 23D Branding`, description: seo.pages.work.description, url: "/work" },
};

export const revalidate = 300;

export default async function WorkPage() {
  const categories = await getWorkCategories();
  return (
    <>
      <WorkHero text={workIntro} />
      <section className="dark wsection">
        <div className="pdfwrap">
          <WorkTabs categories={categories} />
        </div>
      </section>
      <CtaSpotlight />
    </>
  );
}
