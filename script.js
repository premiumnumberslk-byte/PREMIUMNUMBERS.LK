/* PREMIUM NUMBERS.LK — live catalogue from Firebase */
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getFirestore, collection, onSnapshot, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const WHATSAPP_NUMBER = "94703333392";
const firebaseConfig = {
  apiKey: "AIzaSyBJWDfqs8SiCDBGiijfke__ysb1ekQkKZs",
  authDomain: "premiumnumberslk-849c6.firebaseapp.com",
  projectId: "premiumnumberslk-849c6",
  storageBucket: "premiumnumberslk-849c6.firebasestorage.app",
  messagingSenderId: "963107640081",
  appId: "1:963107640081:web:76e69329712c8ba20832b0"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
let NUMBER_DATA = [];

const $ = (selector) => document.querySelector(selector);
const grid = $("#numberGrid");
const searchInput = $("#searchInput");
const categoryFilter = $("#categoryFilter");
const networkFilter = $("#networkFilter");
const sortFilter = $("#sortFilter");
const availableOnly = $("#availableOnly");
const emptyState = $("#emptyState");

const money = (value) => "LKR " + Number(value || 0).toLocaleString("en-LK");
const categoryLabel = (value) => {
  const text = String(value || "premium");
  return text.charAt(0).toUpperCase() + text.slice(1);
};
const whatsappUrl = (number) => {
  const message = `Hello Premium Numbers.LK! I am interested in the VIP number ${number}. Please send me more details about availability and price.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
const whatsappUrlForOrder = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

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
  const status = String(item.status || "available").toLowerCase();
  const isAvailable = status === "available";
  const button = isAvailable
    ? `<button class="btn btn-red buy-number-btn" type="button" data-number-id="${escapeHtml(item.id)}"><i class="fa-solid fa-cart-shopping"></i> BUY NOW</button>`
    : `<button class="btn btn-outline" type="button" disabled>${status === "sold" ? "Sold Out" : "Currently Booked"}</button>`;
  return `<article class="number-card" data-aos="fade-up">
    <div class="number-card-top"><span class="network-tag">${escapeHtml(item.network || "")}</span><span class="status-tag ${escapeHtml(status)}">${categoryLabel(status)}</span></div>
    <div class="number-category">${categoryLabel(item.category)} Number</div>
    <div class="number-value">${highlightedNumber(item.number || "", query)}</div>
    <div class="number-price">${money(item.price)} <small>/ ONE-TIME LISTED PRICE</small></div>
    ${button}
  </article>`;
}
function getFilteredData() {
  const query = searchInput.value.trim();
  const digitsQuery = query.replace(/\D/g, "");
  let results = NUMBER_DATA.filter(item => {
    const number = String(item.number || "");
    const digits = String(item.digits || number.replace(/\D/g, ""));
    const matchesSearch = !query || number.toLowerCase().includes(query.toLowerCase()) ||
      (digitsQuery && digits.includes(digitsQuery));
    const matchesCategory = categoryFilter.value === "all" || item.category === categoryFilter.value;
    const matchesNetwork = networkFilter.value === "all" || item.network === networkFilter.value;
    const matchesAvailability = !availableOnly.checked || item.status === "available";
    return matchesSearch && matchesCategory && matchesNetwork && matchesAvailability;
  });
  if (sortFilter.value === "low") results.sort((a,b) => Number(a.price)-Number(b.price));
  if (sortFilter.value === "high") results.sort((a,b) => Number(b.price)-Number(a.price));
  return results;
}
function renderListings() {
  const results = getFilteredData();
  grid.innerHTML = results.map(item => renderCard(item, searchInput.value.trim())).join("");
  emptyState.hidden = results.length !== 0;
  grid.hidden = results.length === 0;
  $("#resultsCount").textContent = `Showing ${results.length} of ${NUMBER_DATA.length} listed numbers`;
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


/* Customer order form: new orders stay PENDING until the admin accepts them. */
const orderModal = $("#orderModal");
const orderForm = $("#customerOrderForm");
let selectedOrderNumber = null;
function openOrderForm(item) {
  if (!item || String(item.status).toLowerCase() !== "available") return;
  selectedOrderNumber = item;
  $("#orderSelectedNumber").textContent = item.number;
  $("#orderSelectedPrice").textContent = money(item.price);
  $("#orderFormMessage").textContent = "";
  orderForm.hidden = false;
  $("#orderPaymentDetails").hidden = true;
  $("#sendOrderWhatsApp").href = "#";
  $("#submitCustomerOrder").disabled = false;
  $("#submitCustomerOrder").textContent = "CONFIRM ORDER";
  orderModal.classList.add("is-open");
  orderModal.setAttribute("aria-hidden", "false");
  $("#orderCustomerName").focus();
}
function closeOrderForm() {
  orderModal.classList.remove("is-open");
  orderModal.setAttribute("aria-hidden", "true");
}
orderModal.querySelectorAll("[data-close-order]").forEach(button => button.addEventListener("click", closeOrderForm));
document.addEventListener("keydown", event => { if (event.key === "Escape" && orderModal.classList.contains("is-open")) closeOrderForm(); });
grid.addEventListener("click", event => {
  const button = event.target.closest(".buy-number-btn");
  if (!button) return;
  const item = NUMBER_DATA.find(entry => entry.id === button.dataset.numberId);
  openOrderForm(item);
});
orderForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!selectedOrderNumber || String(selectedOrderNumber.status).toLowerCase() !== "available") return;
  const customerName = $("#orderCustomerName").value.trim();
  const customerPhone = $("#orderCustomerPhone").value.trim();
  if (customerName.length < 2 || customerPhone.replace(/\D/g, "").length < 9) {
    $("#orderFormMessage").textContent = "Please enter a valid name and phone number.";
    return;
  }
  const submit = $("#submitCustomerOrder");
  submit.disabled = true;
  submit.textContent = "SENDING...";
  $("#orderFormMessage").textContent = "";
  try {
    await addDoc(collection(db, "orders"), {
      numberId: selectedOrderNumber.id,
      number: selectedOrderNumber.number,
      price: Number(selectedOrderNumber.price || 0),
      customerName,
      customerPhone,
      status: "pending",
      createdAt: serverTimestamp()
    });
    const message = [
      "Hello Premium Numbers.LK, I placed a new order.",
      "Customer: " + customerName,
      "Phone: " + customerPhone,
      "Number: " + selectedOrderNumber.number,
      "Price: " + money(selectedOrderNumber.price),
      "I will send the bank payment receipt for verification."
    ].join("\\n");
    $("#sendOrderWhatsApp").href = whatsappUrlForOrder(message);
    orderForm.reset();
    orderForm.hidden = true;
    $("#orderPaymentDetails").hidden = false;
    selectedOrderNumber = null;
  } catch (error) {
    console.error("Could not submit order:", error);
    $("#orderFormMessage").textContent = "Could not send your order. Please contact us on WhatsApp.";
    submit.disabled = false;
    submit.textContent = "TRY AGAIN";
  }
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

// Only records created and managed in the Admin Panel are shown publicly.
onSnapshot(collection(db, "numbers"), snapshot => {
  NUMBER_DATA = snapshot.docs.map(entry => {
    const data = entry.data();
    return {
      id: entry.id,
      number: String(data.number || ""),
      digits: String(data.digits || String(data.number || "").replace(/\D/g, "")),
      network: String(data.network || ""),
      category: String(data.category || "premium"),
      price: Number(data.price || 0),
      status: String(data.status || "available").toLowerCase()
    };
  });
  renderListings();
}, error => {
  console.error("Could not load numbers from Firestore:", error);
  $("#resultsCount").textContent = "Numbers could not be loaded. Please try again later.";
  grid.innerHTML = "";
  grid.hidden = true;
  emptyState.hidden = false;
  emptyState.querySelector("h3").textContent = "Unable to Load Numbers";
  emptyState.querySelector("p").textContent = "Please refresh the page or contact us on WhatsApp.";
});
