const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const WHATSAPP = "917568440810"; // Confirm this number before publishing.
let cart = [];
let activeProduct = null;

$("#year").textContent = new Date().getFullYear();
$("#menuToggle").addEventListener("click", () => $("#mainNav").classList.toggle("open"));
$$('#mainNav a').forEach(a => a.addEventListener("click", () => $("#mainNav").classList.remove("open")));

$("#openCart").addEventListener("click", () => { renderCart(); $("#cartModal").showModal(); });
$("#productFilters").addEventListener("click", e => {
  const btn = e.target.closest("[data-product]");
  if (!btn) return;
  $$("#productFilters .filter").forEach(b => b.classList.toggle("active", b === btn));
  filterProducts();
});
$("#productSearch").addEventListener("input", filterProducts);
function filterProducts(){
  const category = $("#productFilters .active")?.dataset.product || "all";
  const term = $("#productSearch").value.toLowerCase().trim();
  $$(".product-card").forEach(card => {
    const matchCategory = category === "all" || card.dataset.category === category;
    const matchText = card.dataset.name.toLowerCase().includes(term);
    card.hidden = !(matchCategory && matchText);
  });
}
$("#portfolioFilters").addEventListener("click", e => {
  const btn = e.target.closest("[data-filter]");
  if (!btn) return;
  $$("#portfolioFilters .filter").forEach(b => b.classList.toggle("active", b === btn));
  $$(".work-tile").forEach(tile => tile.hidden = btn.dataset.filter !== "all" && tile.dataset.category !== btn.dataset.filter);
});
$$(".work-tile").forEach(tile => tile.addEventListener("click", () => {
  $("#workTitle").textContent = tile.dataset.title;
  $("#workModal").showModal();
}));
$$("[data-enquiry]").forEach(link => link.addEventListener("click", () => {
  const service = link.dataset.enquiry;
  $("#contactForm").elements.service.value = service;
}));

$$(".customize-btn").forEach(btn => btn.addEventListener("click", () => {
  const card = btn.closest(".product-card");
  activeProduct = {name: card.dataset.name, price: Number(card.dataset.price)};
  $("#modalProduct").textContent = activeProduct.name;
  $("#modalPrice").textContent = `Starting at ₹${activeProduct.price}`;
  $("#sizeWrap").style.display = card.dataset.category === "tshirts" ? "grid" : "none";
  $("#customForm").reset();
  $("#customModal").showModal();
}));
$("#customForm").addEventListener("submit", e => {
  e.preventDefault();
  if (!activeProduct) return;
  const fd = new FormData(e.currentTarget);
  const qty = Math.max(1, Number(fd.get("quantity")) || 1);
  cart.push({
    name: activeProduct.name,
    price: activeProduct.price,
    quantity: qty,
    customText: fd.get("customText") || "",
    colour: fd.get("colour"),
    size: fd.get("size"),
    design: fd.get("design") || ""
  });
  $("#customModal").close();
  updateCartCount();
  renderCart();
  $("#cartModal").showModal();
});
function updateCartCount(){
  $("#cartCount").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}
function renderCart(){
  const holder = $("#cartItems");
  if (!cart.length){
    holder.innerHTML = '<p class="form-note">Your cart is empty. Explore our products and personalize something special.</p>';
    $("#cartSubtotal").textContent = "₹0";
    return;
  }
  holder.innerHTML = cart.map((item, index) => `
    <div class="cart-line">
      <div><strong>${escapeHtml(item.name)}</strong><br>
      <span>Qty: ${item.quantity} · ${escapeHtml(item.colour || "")}${item.size ? " · Size "+escapeHtml(item.size) : ""}</span>
      ${item.customText ? `<br><span>Text: ${escapeHtml(item.customText)}</span>` : ""}
      </div>
      <div>₹${item.price * item.quantity}<br><button data-remove="${index}">Remove</button></div>
    </div>`).join("");
  $("#cartSubtotal").textContent = "₹" + cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
$("#cartItems").addEventListener("click", e => {
  const btn = e.target.closest("[data-remove]");
  if (!btn) return;
  cart.splice(Number(btn.dataset.remove), 1);
  updateCartCount(); renderCart();
});
$("#checkoutBtn").addEventListener("click", () => {
  if (!cart.length) return;
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const lines = cart.map((item, i) => `${i+1}. ${item.name} | Qty ${item.quantity} | ₹${item.price * item.quantity}${item.customText ? " | Text: "+item.customText : ""}${item.design ? " | Design: "+item.design : ""}`).join("\n");
  const message = `Hello SS PRINTING, I want to enquire about this order:\n${lines}\nSubtotal: ₹${total}\nPlease confirm final design, delivery charges and payment details.`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  const message = `Hello SS PRINTING,\nName: ${fd.get("name")}\nMobile: ${fd.get("phone")}\nService: ${fd.get("service")}\nMessage: ${fd.get("message")}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
function escapeHtml(value){
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[ch]));
}
