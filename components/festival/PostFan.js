"use client";
import { motion } from "framer-motion";

const LAYOUT = {
  1: [{ r: 0, x: 0 }],
  2: [{ r: -6, x: -20 }, { r: 6, x: 20 }],
  3: [{ r: -9, x: -34 }, { r: 0, x: 0 }, { r: 9, x: 34 }],
};

// Up to three posts fanned out like cards (intro section). They spread a little more on hover.
export default function PostFan({ posts }) {
  const cards = posts.slice(0, 3);
  if (!cards.length) {
    return (
      <div className="ffan ffan--empty" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/brand-logo.png" alt="" />
      </div>
    );
  }
  const layout = LAYOUT[cards.length];
  const middle = (cards.length - 1) / 2;
  return (
    <motion.div className="ffan" initial="hidden" whileInView="show" whileHover="hover" viewport={{ once: true, amount: 0.4 }}>
      {cards.map((p, i) => {
        const b = layout[i];
        return (
          <motion.div key={p.id} className="ffan__card" style={{ zIndex: 5 - Math.abs(middle - i) * 2 }}
            variants={{
              hidden: { opacity: 0, y: 60, rotate: 0, x: "0%" },
              show: { opacity: 1, y: 0, rotate: b.r, x: `${b.x}%`, transition: { duration: 1, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] } },
              hover: { rotate: b.r * 1.4, x: `${b.x * 1.2}%`, y: i === middle ? -12 : 0, transition: { duration: 0.5 } },
            }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt="" loading="lazy" />
          </motion.div>
        );
      })}
    </motion.div>
  );
}
