// YouthX footwear data. All products are PLACEHOLDERS for now.
// Replace them with your real stock (brand, model, price, sizes, photos).
// Only list products you can back with a genuine purchase bill.

const BRAND = {
  name: "YouthX Originals",
  instagram: "https://www.instagram.com/youthx_brand/",
  instagramHandle: "@youthx_brand",
  email: "support@youthx.example",   // placeholder: put the real email here
  phone: "+91 00000 00000",          // placeholder: put the real phone here
  freeShippingAbove: 999,
  shippingFee: 79,
};

// group is used to split categories on the Men / Women page.
const CATEGORIES = [
  { id: "sneakers", name: "Sneakers", group: "Shoes", icon: "👟" },
  { id: "sports", name: "Sports Shoes", group: "Shoes", icon: "🏃" },
  { id: "casual", name: "Casual Shoes", group: "Shoes", icon: "👞" },
  { id: "slides", name: "Slides", group: "Slides & Clogs", icon: "🩴" },
  { id: "clogs", name: "Clogs", group: "Slides & Clogs", icon: "🥿" },
];
const GROUPS = ["Shoes", "Slides & Clogs"];

const GENDERS = [
  { id: "men", name: "Men", tagline: "100% original kicks, slides and clogs." },
  { id: "women", name: "Women", tagline: "Genuine pairs for every day and every fit." },
];

// Brands you stock. Edit this list.
const BRANDS = ["Nike", "Adidas", "Puma", "Crocs", "Skechers", "New Balance"];

const SWATCHES = [
  { name: "Triple Black", hex: "#1c1c1c" },
  { name: "White", hex: "#e9e6dd" },
  { name: "Forest", hex: "#1d4a2b" },
  { name: "Grey", hex: "#8a8d8f" },
  { name: "Navy", hex: "#2c3e63" },
  { name: "Lime", hex: "#5ce63d" },
];

const BASE_PRICE = { sneakers: 4999, sports: 3999, casual: 2999, slides: 1499, clogs: 2999 };
// Model names are generic placeholders. Use the real model name from the bill.
const MODELS = {
  sneakers: ["Classic Low Sneaker", "High-Top Sneaker", "Retro Court Sneaker", "Chunky Sneaker", "Canvas Sneaker", "Leather Low Sneaker"],
  sports: ["Running Shoe", "Training Shoe", "Walking Shoe", "Trail Running Shoe", "Cushioned Runner", "Gym Trainer"],
  casual: ["Slip-On Shoe", "Loafer", "Everyday Casual Shoe", "Knit Casual Shoe", "Boat Shoe", "Lace-Up Casual"],
  slides: ["Logo Slides", "Cushioned Slides", "Comfort Slides", "Sport Slides", "Adjustable Strap Slides", "Recovery Slides"],
  clogs: ["Classic Clog", "Lined Winter Clog", "Platform Clog", "Crush Clog", "Echo Clog", "Kids-Style Mini Clog"],
};
// Which brands make which category (for placeholder data only).
const CAT_BRANDS = {
  sneakers: ["Nike", "Adidas", "Puma", "New Balance"],
  sports: ["Nike", "Adidas", "Puma", "Skechers", "New Balance"],
  casual: ["Skechers", "Puma", "Adidas"],
  slides: ["Nike", "Adidas", "Puma", "Crocs"],
  clogs: ["Crocs"],
};
const BADGES = ["Bestseller", "New", "", "Trending", "", "Few left"];
const UK_SIZES = { men: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"], women: ["UK 3", "UK 4", "UK 5", "UK 6", "UK 7", "UK 8"] };

const PRODUCTS = [];
GENDERS.forEach((g, gi) => {
  CATEGORIES.forEach((c) => {
    MODELS[c.id].forEach((model, i) => {
      const swatch = SWATCHES[(i + gi * 2) % SWATCHES.length];
      const brands = CAT_BRANDS[c.id];
      const price = BASE_PRICE[c.id] + i * 500;
      PRODUCTS.push({
        id: `${g.id}-${c.id}-${i + 1}`,
        gender: g.id,
        category: c.id,
        brand: brands[(i + gi) % brands.length],
        name: model,
        price,                                         // selling price
        mrp: Math.round((price * 1.35) / 100) * 100 - 1, // brand MRP (strike-through)
        badge: BADGES[(i + gi) % BADGES.length],
        rating: (3.9 + ((PRODUCTS.length * 7) % 10) / 10).toFixed(1),
        reviews: 40 + ((PRODUCTS.length * 53) % 400),
        color: swatch,
        colors: [swatch, SWATCHES[(i + 3) % SWATCHES.length], SWATCHES[(i + 1) % SWATCHES.length]],
        sizes: UK_SIZES[g.id],
        description: "Placeholder description. Add the real model name, material and features from the brand here.",
        details: ["100% original, sourced from authorised sellers", "Comes with original box and tags", "GST invoice with every order", "Upper / sole: placeholder"],
      });
    });
  });
});

const POLICIES = [
  {
    title: "100% original, with bill",
    text: "Every pair is genuine and comes with its original box and a GST invoice.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>`,
  },
  {
    title: "No return, only exchange",
    text: "Articles can only be exchanged, not returned.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.5-4.5L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.5 4.5L20 16"/><path d="M20 20v-4h-4"/></svg>`,
  },
  {
    title: "No COD, prepaid only",
    text: "Cash on Delivery is not available. Only prepaid orders are accepted.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/><path d="M6 15h4"/></svg>`,
  },
  {
    title: "Behave yourself",
    text: "Please behave respectfully while talking. Misbehaviour will lead to strict action.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9 12l2 2 4-4"/></svg>`,
  },
];

// UK / US / EU / foot length (cm). General guide; check each brand's own chart.
const SIZE_CHART = [
  ["UK 3", "US 4 (W)", "EU 36", "22.5"], ["UK 4", "US 5 (W)", "EU 37", "23.3"],
  ["UK 5", "US 6 (W)", "EU 38", "24.0"], ["UK 6", "US 7", "EU 39/40", "24.8"],
  ["UK 7", "US 8", "EU 41", "25.5"], ["UK 8", "US 9", "EU 42", "26.3"],
  ["UK 9", "US 10", "EU 43/44", "27.1"], ["UK 10", "US 11", "EU 45", "27.9"],
  ["UK 11", "US 12", "EU 46", "28.8"],
];
