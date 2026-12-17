/* =========================================================================
   KHAATA — OWNER CONFIG
   This is the only file you need to edit for brand, WhatsApp and fees.
   Every page and script reads these values through CONFIG. Never hardcode
   a phone number, brand name, currency or storage key anywhere else.
   ========================================================================= */

const CONFIG = {
  /* Brand ---------------------------------------------------------------- */
  brandName: "Khaata",
  brandTagline: "Tuition media",
  brandAbout:
    "Khaata is a Dhaka-based tuition media. We verify tutors, listen to guardians, and match the two by hand — so the first class feels right.",

  /* WhatsApp ------------------------------------------------------------- */
  /* International format only: country code + number, no "+", no spaces. */
  whatsappNumber: "8801817807594",
  whatsappDisplay: "+880 1817 807594",

  /* Reference IDs look like TU-261114-K7Q2 */
  refPrefix: "TU",

  /* Money ---------------------------------------------------------------- */
  currency: "৳",
  mediaFeeNote:
    "Media fee: first month's 50% salary (paid by the tutor after confirmation).",

  /* Contact -------------------------------------------------------------- */
  contact: {
    phone: "+8801817807594",
    email: "hello@khaata.com.bd",
    address: "House 42, Road 12, Dhanmondi, Dhaka 1209",
    hours: "Saturday – Thursday, 9:00 AM – 9:00 PM",
    responseNote: "Tutor requests usually answered within 3 working hours."
  },

  socials: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
    tiktok: "https://tiktok.com/"
  },

  /* Storage keys — versioned so old data never breaks a new release ------ */
  storageKeys: {
    theme: "tu.theme.v1",
    shortlist: "tu.shortlist.v1",
    guardian: "tu.guardian.v1",
    draft: "tu.draft.v1",
    history: "tu.history.v1",
    recent: "tu.recent.v1",
    tip: "tu.tip.v1"
  }
};

/* Expose the config to every page script. */
window.CONFIG = CONFIG;

/* Bangladeshi money grouping: 125000 -> ৳1,25,000 ------------------------ */
window.formatMoney = function (amount) {
  var n = Number(amount);
  if (!isFinite(n)) return CONFIG.currency + "0";
  return CONFIG.currency + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
};

/* WhatsApp deep link with a pre-filled message. ------------------------- */
window.waLink = function (message) {
  return (
    "https://wa.me/" +
    CONFIG.whatsappNumber +
    "?text=" +
    encodeURIComponent(message || "")
  );
};
