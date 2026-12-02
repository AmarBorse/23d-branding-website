"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

// Grid of festival posts. Click a post to see it large (← → to move between posts, Esc to close).
export default function PostGrid({ posts, cols = 5 }) {
  const [open, setOpen] = useState(-1);
  const current = posts[open];

  useEffect(() => {
    if (open < 0) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(-1);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % posts.length);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + posts.length) % posts.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, posts.length]);

  return (
    <>
      <motion.ul className={`fposts fposts--${cols}`} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}>
        {posts.map((p, i) => (
          <motion.li key={p.id} className="fposts__item"
            variants={{ hidden: { opacity: 0, y: 30, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease } } }}>
            <button type="button" className="fposts__btn" onClick={() => setOpen(i)} aria-label={`View ${p.title || "festival post"} larger`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.title ? `${p.title} festival post design by 23D Branding` : "Festival post design by 23D Branding"} loading="lazy" />
              {p.title && <span className="fposts__label">{p.title}</span>}
            </button>
          </motion.li>
        ))}
      </motion.ul>

      <AnimatePresence>
        {current && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title || "Festival post"}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(-1)}>
            <motion.figure key={current.id} initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease }} onClick={(e) => e.stopPropagation()}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={current.image} alt={current.title || "Festival post"} />
              {current.title && <figcaption>{current.title}</figcaption>}
            </motion.figure>
            {posts.length > 1 && (
              <>
                <button type="button" className="lightbox__nav lightbox__nav--prev" aria-label="Previous post"
                  onClick={(e) => { e.stopPropagation(); setOpen((i) => (i - 1 + posts.length) % posts.length); }}>←</button>
                <button type="button" className="lightbox__nav lightbox__nav--next" aria-label="Next post"
                  onClick={(e) => { e.stopPropagation(); setOpen((i) => (i + 1) % posts.length); }}>→</button>
              </>
            )}
            <button type="button" className="lightbox__close" onClick={() => setOpen(-1)} aria-label="Close">×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
