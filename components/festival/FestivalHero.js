"use client";
import { motion } from "framer-motion";
import ImageHeading from "@/components/ImageHeading";
import Magnetic from "@/components/Magnetic";
import WhatsAppIcon from "./WhatsAppIcon";

const ease = [0.22, 1, 0.36, 1];
const TILES = 21; // 7 across × 3 down on desktop
const up = (delay) => ({ initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease } });

// Light hero (client design): a faded grid of festival posts, the green title,
// dark text, platform tags and the three buttons.
export default function FestivalHero({ posts = [], waLink = "" }) {
  const tiles = posts.length ? Array.from({ length: TILES }, (_, i) => posts[i % posts.length]) : [];
  return (
    <section className={`fhero ${tiles.length ? "" : "fhero--plain"}`}>
      {tiles.length > 0 && (
        <div className="fhero__grid" aria-hidden="true">
          {tiles.map((p, i) => (
            <motion.div key={i} className="fhero__tile"
              initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.05 + (i % 7) * 0.06 + Math.floor(i / 7) * 0.12, ease }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="" loading={i < 7 ? "eager" : "lazy"} />
            </motion.div>
          ))}
        </div>
      )}
      <div className="fhero__veil" aria-hidden="true" />

      <div className="container fhero__inner">
        <ImageHeading as="h1" onLoad src="/images/festival-title.png" alt="Social Media Festival Post Design"
          width={1918} height={441} className="fhero__title" delay={0.35} />

        <motion.p className="fhero__sub" {...up(0.85)}>
          Ready-to-post festival greetings with your <strong>brand, logo and contact details,</strong> for every festival of the year.
        </motion.p>

        <motion.p className="fhero__platforms" {...up(1)}>
          Promote your brand on <span>Instagram</span><span>Facebook</span><span>WhatsApp</span><span>LinkedIn</span>
        </motion.p>

        <motion.div className="fhero__actions" {...up(1.15)}>
          <Magnetic><a href="#packages" className="btn btn--green btn--lg">View packages</a></Magnetic>
          <Magnetic><a href="#samples" className="btn btn--light btn--lg">Sample designs</a></Magnetic>
          {waLink && (
            <Magnetic>
              <a href={waLink} {...(waLink.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="btn btn--wa btn--lg">
                <WhatsAppIcon size={20} /> WhatsApp us
              </a>
            </Magnetic>
          )}
        </motion.div>
      </div>
    </section>
  );
}
