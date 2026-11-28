// Filter, sort and verdict logic for the deal finder. Pure functions, no DOM.

import { DEALS } from "./data.js";

export function discountPct(deal) {
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function savedAmount(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

// Honest verdict from the numbers + what the source reported.
// NEW LOW is only set where the source called it an all-time/record low.
const NEW_LOWS = new Set(["airpods-pro-3", "sony-xm5", "beats-studio-pro", "fire-tv-stick-4k"]);

export function verdict(deal) {
  if (NEW_LOWS.has(deal.id)) return { label: "NEW LOW", cls: "v-new" };
  const pct = discountPct(deal);
  if (pct >= 40) return { label: "STRONG DEAL", cls: "v-strong" };
  if (pct >= 20) return { label: "GOOD DEAL", cls: "v-good" };
  return { label: "ROUTINE SALE", cls: "v-routine" };
}

export function filterDeals({ q = "", category = "all", store = "all", minOff = 0 } = {}) {
  const needle = q.trim().toLowerCase();
  return DEALS.filter((d) => {
    if (category !== "all" && d.category !== category) return false;
    if (store !== "all" && d.store !== store) return false;
    if (discountPct(d) < minOff) return false;
    if (needle) {
      const hay = (d.title + " " + d.store + " " + d.category).toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  });
}

export function sortDeals(deals, sort = "discount") {
  const list = deals.slice();
  if (sort === "discount") list.sort((a, b) => discountPct(b) - discountPct(a) || a.price - b.price);
  else if (sort === "saving") list.sort((a, b) => savedAmount(b) - savedAmount(a));
  else if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  return list;
}

export function stats(deals) {
  const n = deals.length;
  const avg = n ? Math.round(deals.reduce((s, d) => s + discountPct(d), 0) / n) : 0;
  const best = n ? Math.max(...deals.map(discountPct)) : 0;
  const totalSaved = Math.round(deals.reduce((s, d) => s + savedAmount(d), 0));
  return { count: n, avgOff: avg, bestOff: best, totalSaved };
}
