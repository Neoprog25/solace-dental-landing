// All page copy in one place so a client can edit text without touching layout.

export const CLINIC = {
  name: "Solace Dental Studio",
  phone: "(555) 014-7720",
  email: "hello@solacedental.example",
  address: "210 Harbor Street, Suite 4, Portland, OR",
  hours: [
    ["Mon – Thu", "8:00 – 19:00"],
    ["Friday", "8:00 – 16:00"],
    ["Saturday", "9:00 – 14:00"],
  ],
};

export const SERVICES = [
  { id: "checkup", name: "Check-up & cleaning", price: "from $89", time: "45 min", desc: "Gentle exam, digital X-rays and a professional polish — the foundation of a healthy smile.", icon: "sparkles" },
  { id: "whitening", name: "Teeth whitening", price: "from $290", time: "60 min", desc: "Up to 8 shades brighter in a single visit with enamel-safe, low-sensitivity gel.", icon: "sun" },
  { id: "invisalign", name: "Clear aligners", price: "from $3,200", time: "Consult 30 min", desc: "Straighten your teeth discreetly. See a 3D preview of your new smile before you start.", icon: "smile" },
  { id: "implants", name: "Dental implants", price: "from $2,400", time: "Consult 45 min", desc: "Permanent, natural-looking replacements planned with 3D CT scans for precise placement.", icon: "shield" },
  { id: "kids", name: "Kids dentistry", price: "from $69", time: "30 min", desc: "Playful first visits, sealants and fluoride — we make the dentist a place kids like.", icon: "heart" },
  { id: "emergency", name: "Emergency care", price: "Same day", time: "Walk-in", desc: "Toothache, broken tooth or lost filling? Call us — we keep slots free every day.", icon: "siren" },
] as const;

export type ServiceId = (typeof SERVICES)[number]["id"];

export const TEAM = [
  { name: "Dr. Hannah Cole", role: "Lead dentist · Implantology", years: 14, initials: "HC", tone: "from-sea-200 to-sea-400" },
  { name: "Dr. Marcus Webb", role: "Orthodontist · Clear aligners", years: 11, initials: "MW", tone: "from-sand-200 to-[#d9c3a1]" },
  { name: "Dr. Priya Nair", role: "Pediatric dentist", years: 9, initials: "PN", tone: "from-[#f6d7cf] to-[#eab3a5]" },
];

export const REVIEWS = [
  { name: "Olivia P.", text: "I've avoided dentists for years. The team explained every step, and the cleaning was honestly relaxing. Booked my next visit before I left.", stars: 5, tag: "Check-up" },
  { name: "James R.", text: "My implant looks and feels like a real tooth. They showed me the 3D plan first, so I knew exactly what to expect.", stars: 5, tag: "Implants" },
  { name: "Mia & Leo's mom", text: "My kids actually ask when they can go back. Dr. Nair is wonderful with nervous little ones.", stars: 5, tag: "Kids" },
];

export const FAQ = [
  ["Do you accept my insurance?", "We are in-network with most major PPO plans, including Delta Dental, Cigna, Aetna and MetLife. Send us your card and we'll confirm your coverage before your visit."],
  ["I'm nervous about the dentist. Can you help?", "Absolutely. We offer longer appointments, noise-cancelling headphones, and mild sedation options. Tell us when you book and we'll plan around you."],
  ["How do I pay?", "Cards, HSA/FSA, and 0% monthly plans through CareCredit for treatments over $500."],
  ["What if I need to reschedule?", "Use the link in your confirmation text or call us. Rescheduling is free up to 24 hours before your appointment."],
];

export const SLOTS = ["8:30", "9:15", "10:00", "11:30", "13:00", "14:15", "15:30", "16:45"];
