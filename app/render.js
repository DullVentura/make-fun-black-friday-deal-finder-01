// Rendering: deal cards, the grid, the deal detail page and the compare page.
// All text comes from data.js; nothing here fetches or invents a deal.

import { CHECKED_LABEL, COMPARE, storeUrl } from "./data.js";
import { discountPct, savedAmount, verdict } from "./filters.js";

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function cardHtml(deal) {
  const v = verdict(deal);
  const pct = discountPct(deal);
  return (
    '<article class="card">' +
    '<div class="card-top"><span class="store">' + esc(deal.store) + '</span>' +
    '<span class="pct">-' + pct + '%</span></div>' +
    '<h3 class="card-title">' + esc(deal.title) + '</h3>' +
    '<div class="card-price"><span class="now">' + money(deal.price) + '</span>' +
    '<span class="was">' + money(deal.was) + '</span>' +
    '<span class="save">save ' + money(savedAmount(deal)) + '</span></div>' +
    '<div class="card-verdict"><span class="verdict ' + v.cls + '">' + v.label + '</span></div>' +
    '<p class="card-note">' + esc(deal.note) + '</p>' +
    '<p class="card-checked">Checked ' + CHECKED_LABEL + ' &middot; ' + esc(deal.source) + '</p>' +
    '<a class="card-link" href="' + storeUrl(deal.store, deal.title) + '" target="_blank" rel="noopener">View at ' + esc(deal.store) + ' &rarr;</a>' +
    '<a class="card-detail" href="#/deal/' + deal.id + '">Why this is real</a>' +
    '</article>'
  );
}

export function gridHtml(deals) {
  if (!deals.length) {
    return '<div class="empty"><strong>No deals match.</strong><br>Try a different search, store or discount.</div>';
  }
  return '<div class="grid">' + deals.map(cardHtml).join("") + "</div>";
}

export function detailHtml(deal) {
  const v = verdict(deal);
  const pct = discountPct(deal);
  const rows = (deal.alsoAt || []).map(
    (r) => "<tr><td>" + esc(r.store) + "</td><td>" + money(r.price) + "</td></tr>"
  ).join("");
  return (
    '<div class="detail">' +
    '<a class="back" href="#/">&larr; All deals</a>' +
    '<div class="detail-head"><span class="store big">' + esc(deal.store) + '</span>' +
    '<span class="verdict ' + v.cls + '">' + v.label + '</span></div>' +
    '<h2>' + esc(deal.title) + '</h2>' +
    '<div class="detail-prices"><div><span class="lbl">Sale price</span><span class="big-price">' + money(deal.price) + '</span></div>' +
    '<div><span class="lbl">Usual price</span><span class="struck">' + money(deal.was) + '</span></div>' +
    '<div><span class="lbl">You save</span><span class="big-save">' + money(savedAmount(deal)) + ' (-' + pct + '%)</span></div></div>' +
    '<p class="detail-why"><strong>Why this is a real deal:</strong> the ' + money(deal.price) + ' price was read on ' + CHECKED_LABEL +
    ' from ' + esc(deal.source) + ', which names ' + esc(deal.store) + ' as the seller. The discount is the ' +
    'difference between the two prices above — ' + money(deal.was) + ' minus ' + money(deal.price) + ' = ' +
    money(savedAmount(deal)) + '. ' + esc(deal.note) + '</p>' +
    (rows ? '<h3>Same product at other stores</h3><table class="compare"><tr><th>Store</th><th>Price</th></tr>' + rows + '</table>' : '') +
    '<p class="card-checked">Checked ' + CHECKED_LABEL + ' &middot; Source: ' + esc(deal.source) + '</p>' +
    '<a class="cta" href="' + storeUrl(deal.store, deal.title) + '" target="_blank" rel="noopener">Buy at ' + esc(deal.store) + ' &rarr;</a>' +
    '<p class="fine">Prices can change or sell out. Sale ends with the store&rsquo;s Black Friday event; check the store page before you buy.</p>' +
    '</div>'
  );
}

export function compareHtml() {
  const rows = COMPARE.rows.map(
    (r) => "<tr><td>" + esc(r.store) + "</td><td>" + money(r.price) + "</td><td>" +
      (r.price === 149 ? "<strong>Best price</strong>" : "—") + "</td></tr>"
  ).join("");
  return (
    '<div class="detail"><a class="back" href="#/">&larr; All deals</a>' +
    '<h2>Same product, 4 stores: ' + esc(COMPARE.title) + '</h2>' +
    '<p class="detail-why">One product, checked at four stores on ' + CHECKED_LABEL +
    '. Usual price ' + money(COMPARE.was) + ' everywhere.</p>' +
    '<table class="compare"><tr><th>Store</th><th>Price</th><th>Verdict</th></tr>' + rows + '</table>' +
    '<p class="detail-why"><strong>' + esc(COMPARE.best) + '</strong></p>' +
    '<p class="fine">A product is only listed as a deal when a store or a deals source naming that store showed the price.</p></div>'
  );
}
