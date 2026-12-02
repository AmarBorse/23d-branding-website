import { storageReady } from "@/lib/storage";
import { getFestival, saveFestival } from "@/lib/festival";
import { json, refreshSite } from "../_shared";

export const dynamic = "force-dynamic";

const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const img = (v) => { const s = str(v, 1000); return s.startsWith("/") || s.startsWith("https://") ? s : ""; };

export async function GET() {
  const data = await getFestival({ fresh: true });
  return json({ ...data, storage: storageReady });
}

// saves everything on the Festival Posts page (settings + posts)
export async function PUT(req) {
  if (!storageReady) return json({ error: "Storage is not connected yet (see the setup steps)." }, 500);
  const body = await req.json().catch(() => null);
  if (!body) return json({ error: "Nothing to save." }, 400);

  const packages = (Array.isArray(body.packages) ? body.packages : []).slice(0, 4).map((p, i) => ({
    id: str(p.id, 30) || `pkg${i + 1}`,
    name: str(p.name, 60) || `Package ${i + 1}`,
    period: str(p.period, 30),
    price: Math.max(0, Math.min(10000000, Math.round(Number(p.price) || 0))),
    features: (Array.isArray(p.features) ? p.features : []).map((f) => str(f, 120)).filter(Boolean).slice(0, 15),
    note: str(p.note, 300),
    featured: !!p.featured,
  }));
  if (!packages.length) return json({ error: "Add at least one package." }, 400);

  const posts = (Array.isArray(body.posts) ? body.posts : []).slice(0, 300).map((p, i) => ({
    id: str(p.id, 40) || `f${Date.now().toString(36)}${i}`,
    image: img(p.image),
    title: str(p.title, 80),
    group: p.group === "custom" ? "custom" : "sample",
  })).filter((p) => p.image);

  const data = {
    whatsapp: str(body.whatsapp, 20).replace(/[^\d]/g, ""),
    packages,
    festivals: str(body.festivals, 4000),
    posts,
  };
  await saveFestival(data);
  refreshSite();
  return json({ ok: true, ...data });
}
