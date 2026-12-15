/* PREMIUM NUMBERS.LK — catalogue and interactions */
const WHATSAPP_NUMBER = "94703333392"; // International format, no plus sign

// DEMONSTRATION LISTINGS ONLY. Replace with your real inventory and verified prices.
const NUMBER_DATA = [
  {id:1, number:"0777 500 500 ", digits:"", network:"Dialog", 0252249171 ategory:"premium", price:25000, status:"available"},
  {id:2, number:"07777 100000", digits:"0777710001", network:"Dialog", category:"gold", price:125000, status:"available"},
  {id:3, number:"077777 1234", digits:"0777771234", network:"Mobitel", category:"platinum", price:650000, status:"booked"},
  {id:4, number:"0777 777 123", digits:"0777777123", network:"Hutch", category:"gold", price:185000, status:"available"},
  {id:5, number:"071 111 1111", digits:"0711111111", network:"Mobitel", category:"premium", price:45000, status:"available"},
  {id:6, number:"078 222 1 222", digits:"0782221222", network:"Airtel", category:"premium", price:75000, status:"sold"},
  {id:7, number:"075 800 8000", digits:"0758008000", network:"Hutch", category:"platinum", price:950000, status:"available"},
  {id:8, number:"076 555 5555", digits:"0765555555", network:"Dialog", category:"gold", price:320000, status:"available"},
  {id:9, number:"070 123 1234", digits:"0701231234", network:"Airtel", category:"premium", price:18000, status:"available"}
];

const $ = (selector) => document.querySelector(selector);
const grid = $("#numberGrid");
const searchInput = $("#searchInput");
const categoryFilter = $("#categoryFilter");
const networkFilter = $("#networkFilter");
const sortFilter = $("#sortFilter");
const availableOnly = $("#availableOnly");
const emptyState = $("#emptyState");

const money = (value) => "LKR " + Number(value).toLocaleString("en-LK");
const categoryLabel = (value) => value.charAt(0).toUpperCase() + value.slice(1);
const whatsappUrl = (number) => {
  const message = `Hello Premium Numbers.LK! I am interested in the VIP number ${number}. Please send me more details about availability and price.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}
function highlightedNumber(number, query) {
  const safe = escapeHtml(number);
  const digitsQuery = query.replace(/\D/g, "");
  if (!digitsQuery) return safe;
  const digits = number.replace(/\D/g, "");
  const start = digits.indexOf(digitsQuery);
  if (start < 0) return safe;
  // Highlight matching digit pattern in the displayed string while preserving spacing.
  let digitIndex = 0, output = "", active = false;
  for (const char of number) {
    if (/\d/.test(char)) {
      const match = digitIndex >= start && digitIndex < start + digitsQuery.length;
      if (match && !active) { output += "<mark>"; active = true; }
      if (!match && active) { output += "</mark>"; active = false; }
      output += escapeHtml(char); digitIndex++;
    } else output += escapeHtml(char);
  }
  if (active) output += "</mark>";
  return output;
}
function renderCard(item, query) {
  const status = item.status.toLowerCase();
  const isAvailable = status === "available";
  const button = isAvailable
    ? `<a class="btn btn-red" href="${whatsappUrl(item.number)}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> WhatsApp Inquiry</a>`
    : `<button class="btn btn-outline" type="button" disabled>${status === "sold" ? "Sold Out" : "Currently Booked"}</button>`;
  return `<article class="number-card" data-aos="fade-up">
    <div class="number-card-top"><span class="network-tag">${escapeHtml(item.network)}</span><span class="status-tag ${status}">${categoryLabel(status)}</span></div>
    <div class="number-category">${categoryLabel(item.category)} Number</div>
    <div class="number-value">${highlightedNumber(item.number, query)}</div>
    <div class="number-price">${money(item.price)} <small>/ ONE-TIME LISTED PRICE</small></div>
    ${button}
  </article>`;
}
function getFilteredData() {
  const query = searchInput.value.trim();
  const digitsQuery = query.replace(/\D/g, "");
  let results = NUMBER_DATA.filter(item => {
    const matchesSearch = !query || item.number.toLowerCase().includes(query.toLowerCase()) ||
      (digitsQuery && item.digits.includes(digitsQuery));
    const matchesCategory = categoryFilter.value === "all" || item.category === categoryFilter.value;
    const matchesNetwork = networkFilter.value === "all" || item.network === networkFilter.value;
    const matchesAvailability = !availableOnly.checked || item.status === "available";
    return matchesSearch && matchesCategory && matchesNetwork && matchesAvailability;
  });
  if (sortFilter.value === "low") results.sort((a,b) => a.price-b.price);
  if (sortFilter.value === "high") results.sort((a,b) => b.price-a.price);
  return results;
}
function renderListings() {
  const results = getFilteredData();
  grid.innerHTML = results.map(item => renderCard(item, searchInput.value.trim())).join("");
  emptyState.hidden = results.length !== 0;
  grid.hidden = results.length === 0;
  $("#resultsCount").textContent = `Showing ${results.length} of ${NUMBER_DATA.length} demonstration listings`;
  if (window.AOS) AOS.refresh();
}
function clearFilters() {
  searchInput.value = "";
  categoryFilter.value = "all";
  networkFilter.value = "all";
  sortFilter.value = "featured";
  availableOnly.checked = false;
  renderListings();
}
[searchInput, categoryFilter, networkFilter, sortFilter, availableOnly].forEach(control => {
  control.addEventListener(control.type === "search" ? "input" : "change", renderListings);
});
$("#clearFilters").addEventListener("click", clearFilters);
$("#emptyReset").addEventListener("click", clearFilters);
document.querySelectorAll("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {
    categoryFilter.value = link.dataset.categoryLink;
    renderListings();
  });
});

const menuToggle = $("#menuToggle"), mainNav = $("#mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
}));

$("#year").textContent = new Date().getFullYear();
const backTop = $("#backTop");
window.addEventListener("scroll", () => backTop.classList.toggle("visible", window.scrollY > 500));
backTop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault(); searchInput.focus();
  }
});
window.addEventListener("load", () => {
  setTimeout(() => $("#loader").classList.add("hide"), 350);
});
if (window.AOS) AOS.init({duration:650, once:true, offset:60});
renderListings();
