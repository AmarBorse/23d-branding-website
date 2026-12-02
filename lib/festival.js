// Festival Posts page data: admin-saved settings + posts, or the defaults from content/festival.js.
import { storageReady, kvGet, kvSet, FESTIVAL_KEY, FESTIVAL_TAG } from "@/lib/storage";
import { festivalDefaults } from "@/content/festival";

export async function getFestival({ fresh = false } = {}) {
  let saved = null;
  if (storageReady) {
    try { saved = await kvGet(FESTIVAL_KEY, { fresh, tag: FESTIVAL_TAG }); }
    catch (e) { console.error("Could not read festival settings, using defaults.", e); }
  }
  const d = festivalDefaults;
  if (!saved || typeof saved !== "object") return { ...d, saved: false };
  return {
    whatsapp: saved.whatsapp ?? d.whatsapp,
    packages: Array.isArray(saved.packages) && saved.packages.length ? saved.packages : d.packages,
    festivals: typeof saved.festivals === "string" ? saved.festivals : d.festivals,
    posts: Array.isArray(saved.posts) ? saved.posts : d.posts,
    saved: true,
  };
}

export async function saveFestival(data) {
  await kvSet(FESTIVAL_KEY, data);
}

// "919876543210" -> "https://wa.me/919876543210?text=..."
export function whatsappLink(number, text = "") {
  let n = String(number || "").replace(/\D/g, "");
  if (!n) return "";
  if (n.length === 10) n = `91${n}`; // Indian number without the country code
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export const formatPrice = (p) => `₹${Number(p || 0).toLocaleString("en-IN")}/-`;
