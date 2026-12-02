"use client";
import { Fragment } from "react";
import { motion } from "framer-motion";
import WhatsAppIcon from "./WhatsAppIcon";

const ease = [0.22, 1, 0.36, 1];
const up = (delay) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease } });

// Black hero with the green smoke, title and the two jump buttons.
export default function FestivalHero({ waLink }) {
  return (
    <section className="fhero">
      <div className="fhero__bg" aria-hidden="true">
        <motion.img src="/images/hero-bg.jpg" alt="" initial={{ scale: 1.15, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 2, ease }} />
      </div>
      <div className="container fhero__inner">
        <motion.p className="fhero__kicker" {...up(0.2)}>Festival &amp; special days creatives</motion.p>
        <h1 className="fhero__title">
          {["Social", "Media", "Festival", "Post", "Design"].map((w, i) => (
            <Fragment key={w}>
              <span className="mask">
                <motion.span className="mask__inner" initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 0.9, delay: 0.3 + i * 0.07, ease }}>
                  {w}
                </motion.span>
              </span>{" "}
            </Fragment>
          ))}
        </h1>
        <motion.p className="fhero__sub" {...up(0.75)}>
          Ready-to-post festival greetings with <strong className="accent">your brand, logo and contact details</strong>, for every festival of the year.
        </motion.p>
        <motion.p className="fhero__platforms" {...up(0.9)}>
          Promote your brand on <span>Instagram</span><span>Facebook</span><span>WhatsApp</span><span>LinkedIn</span>
        </motion.p>
        <motion.div className="fhero__actions" {...up(1.05)}>
          <a href="#packages" className="btn btn--green btn--lg">View packages</a>
          <a href="#samples" className="btn btn--white-green btn--lg">Sample designs</a>
          {waLink && (
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn--wa btn--lg">
              <WhatsAppIcon size={20} /> WhatsApp us
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
}
