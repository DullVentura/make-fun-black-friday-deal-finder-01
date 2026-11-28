// Boot + routing + controls. Reads the hash route, wires search/filters/sort,
// and renders the grid, a deal detail page or the compare page.

import { CATEGORIES, DEALS, STORES } from "./data.js";
import { filterDeals, sortDeals, stats } from "./filters.js";
import { compareHtml, detailHtml, gridHtml } from "./render.js";

const $ = (id) => document.getElementById(id);

const state = { q: "", category: "all", store: "all", minOff: 0, sort: "discount" };

function renderStats() {
  const s = stats(DEALS);
  const storeCount = new Set(DEALS.map((d) => d.store)).size;
  $("stats").innerHTML =
    '<div class="stat"><b>' + s.count + '</b><span>real deals</span></div>' +
    '<div class="stat"><b>' + s.avgOff + '%</b><span>average saving</span></div>' +
    '<div class="stat"><b>-' + s.bestOff + '%</b><span>biggest discount</span></div>' +
    '<div class="stat"><b>$' + s.totalSaved.toLocaleString("en-US") + '</b><span>total you could save</span></div>' +
    '<div class="stat"><b>' + storeCount + '</b><span>stores checked</span></div>';
}

function renderChips() {
  const chips = [{ slug: "all", label: "All (" + DEALS.length + ")" }].concat(
    CATEGORIES.map((c) => ({
      slug: c.slug,
      label: c.label + " (" + DEALS.filter((d) => d.category === c.slug).length + ")",
    }))
  );
  $("chips").innerHTML = chips
    .map((c) => '<button class="chip' + (state.category === c.slug ? " active" : "") +
      '" data-cat="' + c.slug + '">' + c.label + "</button>")
    .join("");
  $("chips").querySelectorAll(".chip").forEach((b) =>
    b.addEventListener("click", () => {
      state.category = b.dataset.cat;
      location.hash = state.category === "all" ? "#/" : "#/cat/" + state.category;
    })
  );
}

function renderStoreOptions() {
  const sel = $("store");
  STORES.forEach((s) => {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s;
    sel.appendChild(o);
  });
}

function renderGrid() {
  const filtered = filterDeals(state);
  const sorted = sortDeals(filtered, state.sort);
  $("count").textContent =
    "Showing " + sorted.length + " of " + DEALS.length +
    " deals — sorted by " + $("sort").selectedOptions[0].textContent.toLowerCase() +
    (state.q ? ' — matching "' + state.q + '"' : "") + ".";
  $("main").innerHTML = gridHtml(sorted);
}

function route() {
  const hash = location.hash || "#/";
  const parts = hash.replace(/^#\/?/, "").split("/");
  if (parts[0] === "cat" && parts[1]) state.category = parts[1];
  else if (parts[0] === "") state.category = "all";
  renderChips();
  if (parts[0] === "deal" && parts[1]) {
    const deal = DEALS.find((d) => d.id === parts[1]);
    $("main").innerHTML = deal ? detailHtml(deal) : gridHtml([]);
    window.scrollTo(0, 0);
    return;
  }
  if (parts[0] === "compare") {
    $("main").innerHTML = compareHtml();
    window.scrollTo(0, 0);
    return;
  }
  const q = new URLSearchParams(location.hash.split("?")[1] || "");
  if (q.get("q")) { state.q = q.get("q"); $("search").value = state.q; }
  renderGrid();
}

$("search").addEventListener("input", (e) => { state.q = e.target.value; renderGrid(); });
$("store").addEventListener("change", (e) => { state.store = e.target.value; renderGrid(); });
$("minoff").addEventListener("change", (e) => { state.minOff = Number(e.target.value); renderGrid(); });
$("sort").addEventListener("change", (e) => { state.sort = e.target.value; renderGrid(); });
window.addEventListener("hashchange", route);

renderStats();
renderStoreOptions();
route();
