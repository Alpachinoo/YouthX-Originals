// YouthX product data. All placeholder for now.
// Later this file can be replaced by data from a backend or a spreadsheet export.

const BRAND = {
  name: "YouthX",
  instagram: "https://www.instagram.com/youthx_brand/",
  instagramHandle: "@youthx_brand",
  email: "support@youthx.example",   // placeholder: put the real email here
  phone: "+91 00000 00000",          // placeholder: put the real phone here
  freeShippingAbove: 999,
  shippingFee: 79,
};

const CATEGORIES = [
  { id: "hoodies", name: "Hoodies", group: "Topwear", icon: "🧥" },
  { id: "jackets", name: "Jackets", group: "Topwear", icon: "🧥" },
  { id: "shirts", name: "Shirts", group: "Topwear", icon: "👕" },
  { id: "lowers", name: "Lowers", group: "Bottomwear", icon: "👖" },
  { id: "jeans", name: "Jeans", group: "Bottomwear", icon: "👖" },
];

const GENDERS = [
  { id: "men", name: "Men", tagline: "Built for the cold. Made for the streets." },
  { id: "women", name: "Women", tagline: "Warm fits with zero compromise on style." },
];

// Placeholder colours used for product image tiles.
const SWATCHES = [
  { name: "Jet Black", hex: "#1c1c1c" },
  { name: "Forest", hex: "#1d4a2b" },
  { name: "Off White", hex: "#e9e6dd" },
  { name: "Olive", hex: "#5b6447" },
  { name: "Stone Grey", hex: "#8a8d8f" },
  { name: "Neon Lime", hex: "#5ce63d" },
];

const BASE_PRICE = { hoodies: 1299, jackets: 2499, shirts: 999, lowers: 899, jeans: 1499 };
const STYLES = {
  hoodies: ["Essential Fleece Hoodie", "Oversized Zip Hoodie", "Heavyweight Pullover", "Sherpa-Lined Hoodie", "Graphic Back Print Hoodie", "Acid Wash Hoodie"],
  jackets: ["Puffer Jacket", "Varsity Jacket", "Quilted Bomber", "Hooded Parka", "Denim Trucker Jacket", "Windcheater"],
  shirts: ["Flannel Check Shirt", "Corduroy Overshirt", "Brushed Cotton Shirt", "Thermal Henley", "Oversized Shacket", "Waffle Knit Tee"],
  lowers: ["Fleece Joggers", "Cargo Joggers", "Relaxed Track Pants", "Parachute Pants", "Thermal Sweatpants", "Baggy Joggers"],
  jeans: ["Slim Fit Jeans", "Straight Fit Jeans", "Baggy Fit Jeans", "Fleece-Lined Jeans", "Distressed Jeans", "Carpenter Jeans"],
};
const BADGES = ["Bestseller", "New", "", "Trending", "", "Few left"];

const PRODUCTS = [];
GENDERS.forEach((g, gi) => {
  CATEGORIES.forEach((c) => {
    STYLES[c.id].forEach((style, i) => {
      const swatch = SWATCHES[(i + gi * 2) % SWATCHES.length];
      const price = BASE_PRICE[c.id] + i * 200;
      PRODUCTS.push({
        id: `${g.id}-${c.id}-${i + 1}`,
        gender: g.id,
        category: c.id,
        name: style,
        price,                                      // selling price
        mrp: Math.round((price * 1.6) / 100) * 100 - 1, // strike-through price
        badge: BADGES[(i + gi) % BADGES.length],
        rating: (3.9 + ((PRODUCTS.length * 7) % 10) / 10).toFixed(1),
        reviews: 40 + ((PRODUCTS.length * 53) % 400),
        color: swatch,
        colors: [swatch, SWATCHES[(i + 3) % SWATCHES.length], SWATCHES[(i + 1) % SWATCHES.length]],
        sizes: c.group === "Topwear" ? ["XS", "S", "M", "L", "XL", "XXL"] : ["28", "30", "32", "34", "36", "38"],
        description:
          `Placeholder description for the ${g.name.toLowerCase()}'s ${style.toLowerCase()}. ` +
          "Real product details will go here.",
        details: ["Fabric: placeholder", "Fit: placeholder", "Care: machine wash cold", "Country of origin: India"],
      });
    });
  });
});

const POLICIES = [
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
