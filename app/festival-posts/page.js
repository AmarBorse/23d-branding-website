import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import FestivalHero from "@/components/festival/FestivalHero";
import PostGrid from "@/components/festival/PostGrid";
import PostFan from "@/components/festival/PostFan";
import Packages from "@/components/festival/Packages";
import WhatsAppFloat from "@/components/festival/WhatsAppFloat";
import WhatsAppIcon from "@/components/festival/WhatsAppIcon";
import { getFestival, whatsappLink } from "@/lib/festival";
import { festivalFallbackImages } from "@/content/festival";
import { seo } from "@/lib/seo";

export const revalidate = 300; // also refreshed right away when the admin saves

export const metadata = {
  title: seo.pages.festival.title,
  description: seo.pages.festival.description,
  alternates: { canonical: "/festival-posts" },
  openGraph: { title: `${seo.pages.festival.title} | 23D Branding`, description: seo.pages.festival.description, url: "/festival-posts" },
};

export default async function FestivalPosts() {
  const f = await getFestival();
  const samples = f.posts.filter((p) => p.group !== "custom");
  const custom = f.posts.filter((p) => p.group === "custom");
  const festivals = f.festivals.split(",").map((s) => s.trim()).filter(Boolean);
  // until a WhatsApp number is saved in the admin panel, WhatsApp buttons open the Contact page instead
  const waFallback = `/contact?service=${encodeURIComponent("Social Media")}&message=${encodeURIComponent("Please contact me on WhatsApp about festival posts.")}`;
  const waGeneral = whatsappLink(f.whatsapp, "Hi 23D Branding, I'd like to know more about your festival post designs.");

  return (
    <>
      <FestivalHero posts={f.posts.length ? f.posts : festivalFallbackImages} waLink={waGeneral || waFallback} />

      {/* intro */}
      <section className="fintro">
        <div className="container fintro__grid">
          <div>
            <FadeIn as="h2" className="sec-title">Festival &amp; Special Days Creatives</FadeIn>
            <FadeIn className="fintro__text" delay={0.1}>
              <p>Festivals are when people are most active on social media, and the best moment for your brand to show up. We design festival posts that look premium and still feel personal to your business.</p>
              <p>Every post carries your logo, brand colours and contact details, ready to share on Instagram, Facebook, LinkedIn and WhatsApp, as a post, a story or a status.</p>
              <p>Choose ready designs with your branding, or fully customised posts built around your products and style.</p>
            </FadeIn>
          </div>
          <PostFan posts={samples.length ? samples : custom.length ? custom : festivalFallbackImages} />
        </div>
      </section>

      {/* samples */}
      <section className="fsamples" id="samples">
        <div className="container">
          <FadeIn as="h2" className="sec-title fcenter">Festival Post Sample Designs</FadeIn>
          <FadeIn as="p" className="lead fcenter" delay={0.1}>Posts like these are customised with your brand name, logo and contact details.</FadeIn>
          {samples.length
            ? <PostGrid posts={samples} cols={5} />
            : (
              <FadeIn className="fempty" delay={0.15}>
                <p className="fempty__title">New festival designs are being added</p>
                <p>Want to see samples for your business first? Message us and we&apos;ll send a few made with your brand.</p>
                <div className="fempty__actions">
                  <a href={waGeneral || waFallback} {...(waGeneral ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="btn btn--wa"><WhatsAppIcon size={18} /> Ask on WhatsApp</a>
                  <Link href={`/contact?service=${encodeURIComponent("Social Media")}&message=${encodeURIComponent("Please send me some festival post samples.")}`} className="btn btn--light">Request samples</Link>
                </div>
              </FadeIn>
            )}

          {custom.length > 0 && (
            <>
              <FadeIn as="h2" className="sec-title fcenter fsamples__second">Customised Festival Posts</FadeIn>
              <FadeIn as="p" className="lead fcenter" delay={0.1}>Designed around each client&apos;s products, services and brand style.</FadeIn>
              <PostGrid posts={custom} cols={4} />
            </>
          )}
        </div>
      </section>

      {/* packages */}
      <section className="dark fpackages" id="packages">
        <div className="container">
          <FadeIn as="h2" className="sec-title fcenter">Choose Your Festival Design Package</FadeIn>
          <FadeIn as="p" className="lead fcenter" delay={0.1}>One price for the whole year. No surprises.</FadeIn>
          <Packages packages={f.packages} whatsapp={f.whatsapp} />
        </div>
      </section>

      {/* festival list */}
      {festivals.length > 0 && (
        <section className="flist">
          <div className="container">
            <FadeIn as="h2" className="sec-title fcenter">List of Festivals and Special Days</FadeIn>
            <FadeIn as="ul" className="flist__chips" delay={0.1}>
              {festivals.map((n) => <li key={n}>{n}</li>)}
            </FadeIn>
          </div>
        </section>
      )}

      {/* call to action */}
      <section className="fcta">
        <div className="fcta__bg" aria-hidden="true" />
        <div className="container fcta__inner">
          <FadeIn as="h2" className="fcta__title">Showcase your brand at every festival</FadeIn>
          <FadeIn as="p" className="fcta__text" delay={0.1}>Eye-catching festival designs that keep your brand in front of your audience all year.</FadeIn>
          <FadeIn className="fcta__actions" delay={0.2}>
            <Link href={`/contact?service=${encodeURIComponent("Social Media")}&message=${encodeURIComponent("Please call me back about festival post packages.")}`} className="btn btn--green btn--lg">Get a call back</Link>
            <a href={waGeneral || waFallback} {...(waGeneral ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="btn btn--wa btn--lg"><WhatsAppIcon size={20} /> WhatsApp us</a>
          </FadeIn>
        </div>
      </section>

      <WhatsAppFloat href={waGeneral || waFallback} />
    </>
  );
}
