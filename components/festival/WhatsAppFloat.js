"use client";
import { motion } from "framer-motion";
import WhatsAppIcon from "./WhatsAppIcon";

// Round green WhatsApp button that stays in the corner while scrolling.
export default function WhatsAppFloat({ href }) {
  if (!href) return null;
  return (
    <motion.a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="wa-float" aria-label="Chat with 23D Branding on WhatsApp"
      initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18, delay: 1.2 }}
      whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
      <span className="wa-float__pulse" aria-hidden="true" />
      <WhatsAppIcon size={30} />
      <span className="wa-float__tip">Chat on WhatsApp</span>
    </motion.a>
  );
}
