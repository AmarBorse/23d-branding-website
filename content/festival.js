// ─────────────────────────────────────────────────────────────
//  Festival Posts page: default text, packages and festival list.
//  Once the admin panel saves its own settings (Festival Posts tab), those are used instead.
// ─────────────────────────────────────────────────────────────
export const festivalDefaults = {
  // WhatsApp number with country code, digits only, e.g. "919876543210". Set it in the admin panel.
  whatsapp: "",
  packages: [
    {
      id: "regular",
      name: "Regular Package",
      period: "Yearly",
      price: 5000,
      // a line starting with "-" is shown as "not included"
      features: [
        "50+ festival greetings",
        "Your branding and logo on every post",
        "International days included",
        "- Customised design",
        "- Product / service based posts",
        "100% advance payment",
      ],
      note: "Social media posting (with researched keywords, captions and hashtags): ₹200 per image.",
    },
    {
      id: "customized",
      name: "Customized Package",
      period: "Yearly",
      price: 15000,
      features: [
        "50+ festival greetings",
        "Your branding and logo on every post",
        "Customised design",
        "Product / service based posts",
        "Matches your theme and style",
        "50% advance payment",
      ],
      note: "Social media posting (with researched keywords, captions and hashtags): ₹200 per image.",
      featured: true,
    },
  ],
  festivals:
    "New Year's Day, Swami Vivekanand Jayanti, Makar Sankranti, Pongal, Republic Day, Vasant Panchami, Valentine's Day, Maha Shivratri, Shivaji Maharaj Jayanti, Holi, Gudi Padwa, Ram Navami, Ramadan, Women's Day, Mahavir Jayanti, Hanuman Jayanti, Good Friday, Ambedkar Jayanti, Easter, Earth Day, Akshaya Tritiya, Maharashtra Day, Labour Day, Mother's Day, Buddha Purnima, Environment Day, Father's Day, Bakri Eid, Yoga Day, Ashadhi Ekadashi, Guru Purnima, Friendship Day, Independence Day, Raksha Bandhan, Janmashtami, Teacher's Day, Ganesh Chaturthi, Engineer's Day, Navratri, Gandhi Jayanti, Dussehra, Diwali, Bhai Dooj, Children's Day, Guru Nanak Jayanti, Christmas",
  // { id, image, title, group: "sample" | "custom" }
  posts: [],
};

// Shown in the hero background and intro cards until festival posts are uploaded in the admin panel.
export const festivalFallbackImages = [
  "/images/work/social-nirmitee.jpg", "/images/work/web-little-sukis-mobile.jpg", "/images/work/social-ridhi.jpg",
  "/images/work/brand-sj-finvest.jpg", "/images/work/web-divyachetna-mobile.jpg", "/images/work/social-dhiraj-salunkhe.jpg",
  "/images/work/packaging-blanc-play.jpg", "/images/work-design-harmony.jpg", "/images/work/brand-design-atelier.jpg",
  "/images/work/web-design-atelier-mobile.jpg", "/images/work-aditya-enterprises.jpg", "/images/work/brochure-real-estate.jpg",
  "/images/work-vck-associates.jpg", "/images/service-social.jpg",
].map((image, i) => ({ id: `fb${i}`, image, title: "" }));
