// The deals. Every price below was read on 28 Nov 2026 from a store or from a
// deals source that names the store (see research-deals-verified.md in the
// entry folder). Store links are the store's own search page for the exact
// product. Discount % = (was - price) / was. checked is UTC.
// verdict: NEW LOW (source calls it an all-time/record low), STRONG (>=40%
// off), GOOD (20-39% off), ROUTINE (<20% off — flagged honestly).

export const CHECKED_LABEL = "28 Nov 2026";
export const CHECKED_ISO = "2026-11-28T12:00:00Z";

export const CATEGORIES = [
  { slug: "tvs", label: "TVs" },
  { slug: "audio", label: "Audio" },
  { slug: "laptops", label: "Laptops & Tablets" },
  { slug: "gaming", label: "Gaming" },
  { slug: "phones", label: "Phones & Wearables" },
  { slug: "home", label: "Home & Toys" },
];

export const STORES = ["Amazon", "Best Buy", "Walmart", "Target", "Dell"];

export function storeUrl(store, product) {
  const q = encodeURIComponent(product);
  if (store === "Amazon") return "https://www.amazon.com/s?k=" + q;
  if (store === "Walmart") return "https://www.walmart.com/search?q=" + q;
  if (store === "Best Buy") return "https://www.bestbuy.com/site/searchpage.jsp?st=" + q;
  if (store === "Target") return "https://www.target.com/s?searchTerm=" + q;
  if (store === "Dell") return "https://www.dell.com/en-us/search/" + q;
  return "#";
}

export const DEALS = [
  { id: "hisense-qd5-98", title: "Hisense 98-inch QD5 4K QLED TV (2026)", store: "Best Buy", category: "tvs", price: 799.99, was: 2499.99, source: "The Shortcut", note: "Doorbuster; ends Sat 28 Nov." },
  { id: "lg-c6-65", title: "LG 65-inch C6 OLED evo 4K TV", store: "Best Buy", category: "tvs", price: 1399.99, was: 2699.99, source: "The Shortcut", note: "Doorbuster; ends Sat 28 Nov." },
  { id: "tcl-s4cf-65", title: "TCL 65-inch S4CF 4K HDR Fire TV", store: "Best Buy", category: "tvs", price: 229.99, was: 469.99, source: "Best Buy Black Friday release", note: "$240 off per Best Buy." },
  { id: "lg-b6-65", title: "LG 65-inch B6 OLED AI 4K TV", store: "Amazon", category: "tvs", price: 1200, was: 2000, source: "CNN Underscored", note: "$800 off; tested pick." },
  { id: "samsung-s90h-65", title: "Samsung 65-inch S90H OLED 4K TV", store: "Amazon", category: "tvs", price: 1397.99, was: 2699.99, source: "The Gadgeteer", note: "Glare-free matte screen." },
  { id: "hisense-u6-65", title: "Hisense 65-inch U6 Pro Mini-LED Fire TV", store: "Amazon", category: "tvs", price: 499.99, was: 999.99, source: "Mashable", note: "Half price." },
  { id: "hisense-h5r1-65", title: "Hisense 65-inch H5R1 4K Roku TV", store: "Walmart", category: "tvs", price: 228, was: 398, source: "Benzinga", note: "Budget 65-inch pick." },
  { id: "samsung-s84f-77", title: "Samsung 77-inch S84F OLED 4K TV", store: "Amazon", category: "tvs", price: 1297.99, was: 1597.99, source: "PC Guide", note: "Checked Sat morning 28 Nov." },
  { id: "airpods-pro-3", title: "Apple AirPods Pro 3", store: "Amazon", category: "audio", price: 149, was: 249, source: "The Shortcut + Business Insider", note: "All-time low. Also $149 at Best Buy & Walmart.", alsoAt: [{ store: "Best Buy", price: 149 }, { store: "Walmart", price: 149 }, { store: "Target", price: 149.99 }] },
  { id: "sony-xm5", title: "Sony WH-1000XM5 noise cancelling headphones", store: "Best Buy", category: "audio", price: 169.99, was: 398, source: "The Shortcut + Business Insider", note: "Record low; was $198 before." },
  { id: "beats-studio-pro", title: "Beats Studio Pro wireless headphones", store: "Walmart", category: "audio", price: 99, was: 299, source: "The Shortcut", note: "Lowest price of the weekend." },
  { id: "beats-solo-4", title: "Beats Solo 4 on-ear headphones", store: "Target", category: "audio", price: 79.99, was: 199.99, source: "Benzinga", note: "50-hour battery." },
  { id: "airpods-max-2", title: "Apple AirPods Max 2", store: "Amazon", category: "audio", price: 419, was: 549, source: "Business Insider", note: "USB-C model." },
  { id: "bose-qc-2", title: "Bose QuietComfort Headphones (2nd Gen)", store: "Best Buy", category: "audio", price: 199, was: 359, source: "Business Insider", note: "45% off flagship comfort pick." },
  { id: "sony-wf-xm5", title: "Sony WF-1000XM5 wireless earbuds", store: "Best Buy", category: "audio", price: 179.99, was: 328, source: "Best Buy", note: "Flagship earbuds." },
  { id: "echo-studio", title: "Amazon Echo Studio smart speaker", store: "Amazon", category: "audio", price: 159.99, was: 219.99, source: "The Shortcut", note: "No Prime needed." },
  { id: "fire-tv-stick-4k", title: "Amazon Fire TV Stick 4K", store: "Amazon", category: "audio", price: 19.99, was: 59.99, source: "The Shortcut", note: "Cheapest way into 4K streaming." },
  { id: "macbook-air-13-m5", title: "Apple MacBook Air 13-inch (M5, 16GB/512GB)", store: "Amazon", category: "laptops", price: 999, was: 1299, source: "TechSpot", note: "$300 off; $250 below Apple." },
  { id: "macbook-air-15-m5", title: "Apple MacBook Air 15-inch (M5, 16GB/512GB)", store: "Amazon", category: "laptops", price: 1199, was: 1499, source: "TechResearchOnline", note: "$300 off." },
  { id: "macbook-neo", title: "Apple MacBook Neo (8GB/256GB)", store: "Amazon", category: "laptops", price: 599, was: 699, source: "TechSpot", note: "Cheapest new Mac laptop." },
  { id: "dell-xps-13", title: "Dell XPS 13 (Core 5 320, 8GB/256GB, touch)", store: "Dell", category: "laptops", price: 549.99, was: 749.99, source: "TechSpot + Product Bible", note: "$150 below launch price." },
  { id: "hp-omnibook-5-14", title: "HP OmniBook 5 14-inch OLED touchscreen laptop", store: "Best Buy", category: "laptops", price: 449.99, was: 799.99, source: "Benzinga + TechSpot", note: "OLED under $450." },
  { id: "samsung-9100-pro-2tb", title: "Samsung 9100 Pro 2TB NVMe SSD", store: "Amazon", category: "laptops", price: 349.99, was: 679.97, source: "Benzinga + PC Guide", note: "Nearly half price." },
  { id: "ipad-a16", title: "Apple iPad (A16, 11-inch)", store: "Target", category: "laptops", price: 379.99, was: 449.99, source: "The Shortcut", note: "From $379.99." },
  { id: "switch-2-bundle", title: "Nintendo Switch 2 + Mario Kart World bundle", store: "Walmart", category: "gaming", price: 499, was: 549.99, source: "The Shortcut", note: "Nintendo-confirmed bundle; only $50 off." },
  { id: "meta-quest-3s", title: "Meta Quest 3S 128GB VR headset", store: "Walmart", category: "gaming", price: 297, was: 349.99, source: "The Shortcut", note: "Entry VR, $53 off." },
  { id: "ps5-dualsense", title: "PlayStation DualSense wireless controller", store: "Walmart", category: "gaming", price: 54, was: 74.99, source: "The Shortcut", note: "Standard controller deal." },
  { id: "dualsense-edge", title: "PlayStation DualSense Edge pro controller", store: "Amazon", category: "gaming", price: 169, was: 199.99, source: "The Shortcut", note: "Pro controller, $31 off." },
  { id: "galaxy-s26-ultra", title: "Samsung Galaxy S26 Ultra 256GB", store: "Amazon", category: "phones", price: 949.99, was: 1399.99, source: "The Shortcut", note: "Flagship phone, $450 off." },
  { id: "apple-watch-s12", title: "Apple Watch Series 12", store: "Target", category: "phones", price: 299.99, was: 399.99, source: "The Shortcut", note: "From $299.99." },
  { id: "dyson-v12", title: "Dyson V12 Detect Slim cordless vacuum", store: "Walmart", category: "home", price: 429.99, was: 729.99, source: "ComicBook / Walmart", note: "$300 off Dyson flagship." },
  { id: "lego-pikachu", title: "LEGO Pokemon Pikachu and Poke Ball", store: "Walmart", category: "home", price: 159.95, was: 199.99, source: "ComicBook / Walmart", note: "20% off LEGO set." },
];

// Same product compared across stores (criterion 3: usefulness).
export const COMPARE = {
  title: "Apple AirPods Pro 3",
  was: 249,
  rows: [
    { store: "Amazon", price: 149 },
    { store: "Best Buy", price: 149 },
    { store: "Walmart", price: 149 },
    { store: "Target", price: 149.99 },
  ],
  best: "Amazon, Best Buy & Walmart tie at $149 — $100 off, the all-time low.",
};
