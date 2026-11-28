// Bargain Beacon: renders the deal board and wires up search, filters and sorting.
// All data lives in deals.js; nothing here fetches anything from the network.

import { DEALS, CATEGORIES, STORES, CHECKED_AT, discountPct, savedAmount, SIGNAL_RANK, countByCategory } from "./deals.js";

const SIGNAL_LABEL = {
  "new-low": "NEW LOW",
  strong: "STRONG DEAL",
  solid: "SOLID PRICE",
  routine: "ROUTINE SALE",
};

const SIGNAL_CLASS = {
  "new-low": "sig-new",
  strong: "sig-strong",
  solid: "sig-solid",
  routine: "sig-routine",
};

const state = {
  query: "",
  category: "All",
  store: "All",
  minDiscount: 0,
  signal: "All",
  sort: "discount",
};

const grid = document.getElementById("deal-grid");
const countLine = document.getElementById("result-count");
const emptyBox = document.getElementById("empty-box");
const searchBox = document.getElementById("search");
const categoryRow = document.getElementById("category-row");
const storeSelect = document.getElementById("store-filter");
const discountSelect = document.getElementById("discount-filter");
const signalSelect = document.getElementById("signal-filter");
const sortSelect = document.getElementById("sort");

function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function formatChecked(iso) {
  const d = new Date(iso);
  return d.toISOString().slice(0, 16).replace("T", " ") + " UTC";
}

function dealCard(deal) {
  const pct = discountPct(deal);
  const saved = savedAmount(deal);
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML =
    '<div class="card-top">' +
    '<span class="badge ' + SIGNAL_CLASS[deal.signal] + '">' + SIGNAL_LABEL[deal.signal] + "</span>" +
    '<span class="pct">-' + pct + "%</span>" +
    "</div>" +
    '<h3 class="title"></h3>' +
    '<div class="store-line"><span class="store"></span><span class="cat"></span></div>' +
    '<div class="price-line"><span class="now"></span><span class="was"></span><span class="save"></span></div>' +
    '<p class="evidence"></p>' +
    '<p class="meta"></p>' +
    '<a class="buy" target="_blank" rel="noopener">Shop at ' + deal.store + " &rarr;</a>";
  card.querySelector(".title").textContent = deal.title;
  card.querySelector(".store").textContent = deal.store;
  card.querySelector(".cat").textContent = deal.category;
  card.querySelector(".now").textContent = money(deal.price);
  card.querySelector(".was").textContent = "was " + money(deal.was);
  card.querySelector(".save").textContent = "save " + money(saved);
  card.querySelector(".evidence").textContent = deal.evidence;
  card.querySelector(".meta").textContent =
    "Price checked " + formatChecked(deal.checked) + " · Source: " + deal.source;
  const link = card.querySelector(".buy");
  link.href = deal.url;
  return card;
}

function applyFilters(list) {
  const q = state.query.trim().toLowerCase();
  return list.filter((deal) => {
    if (q && !(deal.title + " " + deal.store + " " + deal.category).toLowerCase().includes(q)) return false;
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (discountPct(deal) < state.minDiscount) return false;
    if (state.signal !== "All" && deal.signal !== state.signal) return false;
    return true;
  });
}

function applySort(list) {
  const sorted = [...list];
  if (state.sort === "discount") sorted.sort((a, b) => discountPct(b) - discountPct(a));
  if (state.sort === "saved") sorted.sort((a, b) => savedAmount(b) - savedAmount(a));
  if (state.sort === "price-low") sorted.sort((a, b) => a.price - b.price);
  if (state.sort === "price-high") sorted.sort((a, b) => b.price - a.price);
  if (state.sort === "new-low") {
    sorted.sort((a, b) => SIGNAL_RANK[a.signal] - SIGNAL_RANK[b.signal] || discountPct(b) - discountPct(a));
  }
  return sorted;
}

function render() {
  const shown = applySort(applyFilters(DEALS));
  grid.replaceChildren(...shown.map(dealCard));
  countLine.textContent =
    shown.length + " of " + DEALS.length + " deals · prices checked " + formatChecked(CHECKED_AT);
  emptyBox.hidden = shown.length !== 0;
}

function buildCategoryChips() {
  const counts = countByCategory();
  const all = document.createElement("button");
  all.type = "button";
  all.className = "chip active";
  all.dataset.cat = "All";
  all.innerHTML = 'All <span class="chip-count"></span>';
  all.querySelector(".chip-count").textContent = "(" + DEALS.length + ")";
  categoryRow.appendChild(all);
  for (const cat of CATEGORIES) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.dataset.cat = cat;
    chip.innerHTML = '<span class="chip-label"></span> <span class="chip-count"></span>';
    chip.querySelector(".chip-label").textContent = cat;
    chip.querySelector(".chip-count").textContent = "(" + counts[cat] + ")";
    categoryRow.appendChild(chip);
  }
  categoryRow.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    state.category = chip.dataset.cat;
    categoryRow.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
    render();
  });
}

function fillSelect(select, items) {
  for (const item of items) {
    const option = document.createElement("option");
    option.value = item;
    option.textContent = item;
    select.appendChild(option);
  }
}

searchBox.addEventListener("input", () => {
  state.query = searchBox.value;
  render();
});
storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  render();
});
discountSelect.addEventListener("change", () => {
  state.minDiscount = Number(discountSelect.value);
  render();
});
signalSelect.addEventListener("change", () => {
  state.signal = signalSelect.value;
  render();
});
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  render();
});

buildCategoryChips();
fillSelect(storeSelect, STORES);
render();
