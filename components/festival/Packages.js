import FadeIn from "@/components/FadeIn";
import WhatsAppIcon from "./WhatsAppIcon";
import { formatPrice, whatsappLink } from "@/lib/festival";

// The package cards (prices and features come from the admin panel).
export default function Packages({ packages, whatsapp }) {
  return (
    <div className={`fpkgs fpkgs--${Math.min(packages.length, 3)}`}>
      {packages.map((p, i) => {
        const msg = `Hi 23D Branding, I'm interested in the ${p.name}${p.period ? ` (${p.period})` : ""} for festival posts.`;
        const contact = `/contact?service=${encodeURIComponent("Social Media")}&message=${encodeURIComponent(msg)}`;
        // until a WhatsApp number is saved in the admin panel, this opens the Contact page instead
        const wa = whatsappLink(whatsapp, msg) || `/contact?service=${encodeURIComponent("Social Media")}&message=${encodeURIComponent(`${msg} Please contact me on WhatsApp.`)}`;
        const waExternal = wa.startsWith("http");
        return (
          <FadeIn key={p.id || i} delay={i * 0.12} className={`fpkg ${p.featured ? "fpkg--featured" : ""}`}>
            {p.featured && <span className="fpkg__badge">Most popular</span>}
            <div className="fpkg__head">
              <h3>{p.name}</h3>
              {p.period && <span>({p.period})</span>}
            </div>
            <div className="fpkg__body">
              <p className="fpkg__price">{formatPrice(p.price)}</p>
              <ul className="fpkg__list">
                {(p.features || []).map((f, k) => {
                  const off = f.startsWith("-");
                  return (
                    <li key={k} className={off ? "is-off" : ""}>
                      <span aria-hidden="true">{off ? "✕" : "✓"}</span>
                      {off ? <><s>{f.replace(/^-\s*/, "")}</s><span className="sr-only"> (not included)</span></> : f}
                    </li>
                  );
                })}
              </ul>
              {p.note && <p className="fpkg__note">{p.note}</p>}
              <div className="fpkg__actions">
                <a href={contact} className="btn btn--green">I&apos;m interested</a>
                <a href={wa} {...(waExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="btn btn--wa">
                  <WhatsAppIcon size={18} /> Send WhatsApp
                </a>
              </div>
            </div>
          </FadeIn>
        );
      })}
    </div>
  );
}
