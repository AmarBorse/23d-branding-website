import { notFound } from "next/navigation";
import { getProjectBySlug, getProjectPageSlugs } from "@/lib/data";
import FadeIn from "@/components/FadeIn";
import CaseImage from "@/components/CaseImage";
import CtaSpotlight from "@/components/CtaSpotlight";

export const revalidate = 300;
export const dynamicParams = true; // new projects from the admin panel get their page straight away

export async function generateStaticParams() {
  return (await getProjectPageSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const p = await getProjectBySlug(params.slug);
  if (!p) return {};
  const description = p.description || `${p.name || p.title}: a project by 23D Branding, Nashik.`;
  return {
    title: `${p.title || p.name} – ${p.caption || "Project"}`,
    description,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.title || p.name} | 23D Branding`, description, url: `/work/${p.slug}`, images: p.hero ? [{ url: p.hero }] : undefined },
  };
}

// Project page: title, main image, short description, then all the brand boards.
export default async function ProjectPage({ params }) {
  const project = await getProjectBySlug(params.slug);
  if (!project) notFound();

  return (
    <>
      <article className="case2">
        <div className="case2__wrap">
          <FadeIn as="h1" className="case2__title">{project.name || project.title}</FadeIn>
          <CaseImage src={project.hero || project.cover} alt={`${project.title} by 23D Branding`} eager />
          {project.description && <FadeIn as="p" className="case2__text" delay={0.1}>{project.description}</FadeIn>}
          {(project.gallery || []).map((src, i) => (
            <CaseImage key={src} src={src} alt={`${project.title}, image ${i + 1}`} />
          ))}
        </div>
      </article>
      <CtaSpotlight />
    </>
  );
}
