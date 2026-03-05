// ============================================================
// KRISHICONNECT | app.js
// ============================================================

// ── PRODUCT IMAGE MAP (real Unsplash images per crop) ──
const PRODUCT_IMAGES = {
  "Organic Tomatoes":        "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&q=80",
  "Fresh Alphonso Mangoes":  "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=400&q=80",
  "Basmati Rice (5kg)":      "https://images.unsplash.com/photo-1536304993881-ff86e0c9b50f?w=400&q=80",
  "Farm-Fresh Eggs (12pcs)": "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80",
  "Spinach Bunch":           "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&q=80",
  "Raw Turmeric":            "https://images.unsplash.com/photo-1615485500704-8e3b8f93e699?w=400&q=80",
  "Sugarcane Jaggery":       "https://images.unsplash.com/photo-1618897996318-5a901fa6ca71?w=400&q=80",
  "Pomegranate (1kg)":       "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&q=80",
  "default": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80"
};

const CATEGORY_IMAGES = {
  "Vegetables": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80",
  "Fruits":     "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&q=80",
  "Grains":     "https://images.unsplash.com/photo-1536304993881-ff86e0c9b50f?w=400&q=80",
  "Dairy & Eggs":"https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80",
  "Spices":     "https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=400&q=80",
  "default":    "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80"
};

function getProductImage(product) {
  if (PRODUCT_IMAGES[product.name]) return PRODUCT_IMAGES[product.name];
  if (CATEGORY_IMAGES[product.category]) return CATEGORY_IMAGES[product.category];
  return CATEGORY_IMAGES["default"];
}

// ── DEFAULT DATA ──
const DEFAULT_PRODUCTS = [
  { id: 1,  name: "Organic Tomatoes",        price: 40,  category: "Vegetables",  location: "Pune",       quantity: 80,  farmer: "Ramesh Kumar" },
  { id: 2,  name: "Fresh Alphonso Mangoes",  price: 250, category: "Fruits",      location: "Ratnagiri",  quantity: 50,  farmer: "Suresh Patil" },
  { id: 3,  name: "Basmati Rice (5kg)",      price: 320, category: "Grains",      location: "Nashik",     quantity: 100, farmer: "Anil Desai" },
  { id: 4,  name: "Farm-Fresh Eggs (12pcs)", price: 90,  category: "Dairy & Eggs",location: "Kolhapur",   quantity: 200, farmer: "Priya Jadhav" },
  { id: 5,  name: "Spinach Bunch",           price: 25,  category: "Vegetables",  location: "Pune",       quantity: 150, farmer: "Ramesh Kumar" },
  { id: 6,  name: "Raw Turmeric",            price: 60,  category: "Spices",      location: "Sangli",     quantity: 60,  farmer: "Meena Shinde" },
  { id: 7,  name: "Sugarcane Jaggery",       price: 80,  category: "Grains",      location: "Kolhapur",   quantity: 40,  farmer: "Priya Jadhav" },
  { id: 8,  name: "Pomegranate (1kg)",       price: 130, category: "Fruits",      location: "Nashik",     quantity: 70,  farmer: "Anil Desai" },
];

function seedDefaultProducts() {
  if (!localStorage.getItem("products")) {
    localStorage.setItem("products", JSON.stringify(DEFAULT_PRODUCTS));
  }
}

// ── DELIVERY DATE ──
function getDeliveryDate(daysAhead = 3) {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
}

// ── UTILS ──
function getStorage(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } }
function setStorage(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function getCurrentUser() { return getStorage("currentUser"); }
function getAllUsers() { return getStorage("users") || []; }
function getAllProducts() { return getStorage("products") || []; }

function getCart() {
  const user = getCurrentUser();
  if (!user) return { userId: null, items: [] };
  const carts = getStorage("carts") || {};
  if (!carts[user.email]) { carts[user.email] = { userId: user.email, items: [] }; setStorage("carts", carts); }
  return carts[user.email];
}
function saveCart(cart) {
  const user = getCurrentUser();
  if (!user) return;
  const carts = getStorage("carts") || {};
  carts[user.email] = cart;
  setStorage("carts", carts);
}
function getCartCount() { return getCart().items.reduce((s, i) => s + i.quantity, 0); }

function showToast(msg, type = "success") {
  const ex = document.getElementById("toast");
  if (ex) ex.remove();
  const t = document.createElement("div");
  t.id = "toast"; t.className = `toast toast-${type}`; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add("show"), 10);
  setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 400); }, 3000);
}

function requireLogin() { if (!getCurrentUser()) window.location.href = "login.html"; }

function redirectByRole(user) {
  window.location.href = user.role === "Farmer" ? "farmer.html" : "consumer.html";
}

// ── NAVBAR ──
function renderNavbar() {
  const user = getCurrentUser();
  const nav = document.getElementById("navbar");
  if (!nav) return;
  const cartCount = getCartCount();
  nav.innerHTML = `
    <div class="nav-brand">🌿 KrishiConnect</div>
    <div class="nav-links">
      ${user ? `
        ${user.role === "Consumer"
          ? `<a href="consumer.html">Marketplace</a>
             <a href="bot-app/index.html" style="color:#25D366;font-weight:700">🤖 Farmer Bot</a>
             <a href="cart.html" class="cart-link">🛒 Cart <span class="cart-badge" id="cartBadge">${cartCount}</span></a>`
          : `<a href="farmer.html">Dashboard</a>
             <a href="bot-app/index.html" style="color:#25D366;font-weight:700">🤖 Open Bot</a>`}
        <a href="account.html">Account</a>
      ` : `<a href="login.html">Login</a><a href="signup.html">Sign Up</a>`}
    </div>
  `;
}
function updateCartBadge() { const b = document.getElementById("cartBadge"); if (b) b.textContent = getCartCount(); }

// ── SIGNUP ──
function initSignup() {
  const form = document.getElementById("signupForm");
  if (!form) return;

  // Pre-select farmer if ?role=farmer in URL
  const params = new URLSearchParams(window.location.search);
  const roleSelect = document.getElementById("role");
  if (params.get("role") === "farmer" && roleSelect) {
    roleSelect.value = "Farmer";
    roleSelect.disabled = true;
  }

  form.addEventListener("submit", function(e) {
    e.preventDefault();
    const name     = document.getElementById("name").value.trim();
    const email    = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const role     = document.getElementById("role").value;
    const location = document.getElementById("location").value.trim();
    if (!name || !email || !password || !role || !location) { showToast("Please fill in all fields.", "error"); return; }
    const users = getAllUsers();
    if (users.find(u => u.email === email)) { showToast("Account already exists.", "error"); return; }
    users.push({ name, email, password, role, location });
    setStorage("users", users);
    showToast("Account created! Redirecting...");
    setTimeout(() => window.location.href = "login.html", 1500);
  });
}

// ── LOGIN ──
function initLogin() {
  const form = document.getElementById("loginForm");
  if (!form) return;
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    const email    = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const user = getAllUsers().find(u => u.email === email && u.password === password);
    if (!user) { showToast("Invalid email or password.", "error"); return; }
    setStorage("currentUser", user);
    showToast(`Welcome back, ${user.name}!`);
    setTimeout(() => redirectByRole(user), 1000);
  });
}

// ── CONSUMER MARKETPLACE ──
let activeCategory = "All";
let activeLocation = "All";

function initConsumer() {
  requireLogin();
  renderNavbar();
  const user = getCurrentUser();
  if (user.role === "Farmer") { window.location.href = "farmer.html"; return; }

  // Auto refresh listings from bot every 3s
  let lastProductCount = getAllProducts().length;
  setInterval(() => {
    const current = getAllProducts();
    if (current.length !== lastProductCount) {
      lastProductCount = current.length;
      populateFilters();
      renderFeaturedRow();
    }
    renderProducts();
  }, 3000);

  populateFilters();
  renderProducts();
  renderFeaturedRow();

  // Instantly sync when bot adds a product (fires across tabs on same origin)
  window.addEventListener("storage", (e) => {
    if (e.key === "products") {
      populateFilters();
      renderProducts();
      renderFeaturedRow();
    }
  });
}

function populateFilters() {
  const products   = getAllProducts();
  const categories = ["All", ...new Set(products.map(p => p.category))];
  const locations  = ["All", ...new Set(products.map(p => p.location))];
  const locSelect  = document.getElementById("filterLocation");
  if (locSelect) {
    locSelect.innerHTML = locations.map(l => `<option value="${l}">${l}</option>`).join("");
    locSelect.addEventListener("change", () => { activeLocation = locSelect.value; renderProducts(); });
  }

  const catBar = document.getElementById("catPills");
  if (catBar) {
    catBar.innerHTML = categories.map(c =>
      `<button class="filter-pill ${c === activeCategory ? 'active' : ''}" onclick="setCategory('${c}')">${c}</button>`
    ).join("");
  }
}

function setCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll(".filter-pill").forEach(p => p.classList.toggle("active", p.textContent === cat));
  renderProducts();
}

function renderFeaturedRow() {
  const row = document.getElementById("featuredRow");
  if (!row) return;
  const products = getAllProducts().slice(0, 8);
  row.innerHTML = products.map(p => `
    <div class="prod-card" onclick="addToCart(${p.id})">
      <img src="${getProductImage(p)}" alt="${p.name}" onerror="this.src='${CATEGORY_IMAGES.default}'"/>
      <div class="prod-card-body">
        <div class="prod-card-name">${p.name}</div>
        <div class="prod-card-farmer">by ${p.farmer} · 📍${p.location}</div>
        <div class="prod-card-bottom">
          <span class="prod-card-price">₹${p.price}</span>
          <button class="prod-add-btn" onclick="event.stopPropagation();addToCart(${p.id})">+</button>
        </div>
      </div>
    </div>
  `).join("");
}

function renderProducts() {
  const products = getAllProducts();
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const filtered = products.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchLoc = activeLocation === "All" || p.location === activeLocation;
    return matchCat && matchLoc;
  });

  if (!filtered.length) {
    grid.innerHTML = `<p class="empty-msg">No products found.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-img-wrap">
        <img src="${getProductImage(p)}" alt="${p.name}" onerror="this.src='${CATEGORY_IMAGES.default}'"/>
        <span class="product-qty-badge">${p.quantity > 0 ? p.quantity + " left" : "Out of stock"}</span>
      </div>
      <div class="product-body">
        <div class="product-name">${p.name}</div>
        <div class="product-farmer">by ${p.farmer}</div>
        <div class="product-tags">
          <span class="tag tag-category">${p.category}</span>
          <span class="tag tag-location">📍 ${p.location}</span>
        </div>
        <div class="product-footer">
          <span class="product-price">₹${p.price}<small>/kg</small></span>
          <span class="delivery-tag">🚚 ${getDeliveryDate(2)}</span>
        </div>
        <button class="btn-add-cart" onclick="addToCart(${p.id})" ${p.quantity === 0 ? "disabled" : ""}>
          ${p.quantity === 0 ? "Out of Stock" : "+ Add to Cart"}
        </button>
      </div>
    </div>
  `).join("");
}

// ── CART ──
function addToCart(productId) {
  const cart = getCart();
  const existing = cart.items.find(i => i.productId === productId);
  if (existing) existing.quantity += 1;
  else cart.items.push({ productId, quantity: 1 });
  saveCart(cart);
  updateCartBadge();
  showToast("Added to cart 🛒");
}

function removeFromCart(productId) {
  const cart = getCart();
  cart.items = cart.items.filter(i => i.productId !== productId);
  saveCart(cart);
  renderCartPage();
  updateCartBadge();
  showToast("Item removed.", "error");
}

function changeCartQty(productId, delta) {
  const cart = getCart();
  const item = cart.items.find(i => i.productId === productId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) cart.items = cart.items.filter(i => i.productId !== productId);
  saveCart(cart);
  renderCartPage();
  updateCartBadge();
}

function initCart() { requireLogin(); renderNavbar(); renderCartPage(); }

function renderCartPage() {
  const cart = getCart();
  const products = getAllProducts();
  const container = document.getElementById("cartItems");
  const summaryEl = document.getElementById("cartSummary");
  if (!container) return;

  if (!cart.items.length) {
    container.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🛒</div>
        <p>Your cart is empty.</p>
        <a href="consumer.html" class="btn btn-primary">Browse Products</a>
      </div>`;
    summaryEl.innerHTML = "";
    return;
  }

  let total = 0;
  container.innerHTML = cart.items.map(item => {
    const p = products.find(pr => pr.id === item.productId);
    if (!p) return "";
    const sub = p.price * item.quantity;
    total += sub;
    return `
      <div class="cart-row">
        <img src="${getProductImage(p)}" alt="${p.name}" class="cart-item-img" onerror="this.src='${CATEGORY_IMAGES.default}'"/>
        <div class="cart-info">
          <h4>${p.name}</h4>
          <div class="cart-farmer">by ${p.farmer} · 📍 ${p.location}</div>
          <div class="cart-delivery">🚚 Delivery by ${getDeliveryDate(3)}</div>
        </div>
        <div class="cart-qty">
          <button class="qty-btn" onclick="changeCartQty(${p.id}, -1)">−</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="changeCartQty(${p.id}, 1)">+</button>
        </div>
        <div class="cart-price">₹${p.price} × ${item.quantity} = <strong>₹${sub}</strong></div>
        <button class="btn-remove" onclick="removeFromCart(${p.id})">✕</button>
      </div>`;
  }).join("");

  const delivery = 20;
  const grand = total + delivery;
  const deliveryDate = getDeliveryDate(3);

  summaryEl.innerHTML = `
    <div class="summary-box">
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal</span><span>₹${total}</span></div>
      <div class="summary-row"><span>Delivery Charge</span><span>₹${delivery}</span></div>
      <div class="summary-row summary-total"><span>Grand Total</span><span>₹${grand}</span></div>
      <div class="summary-delivery">🚚 Estimated Delivery<br/><strong>${deliveryDate}</strong></div>
      <button class="btn btn-primary btn-full" onclick="placeOrder()">Place Order</button>
    </div>`;
}

function placeOrder() {
  const cart = getCart();
  const products = getAllProducts();
  if (!cart.items.length) { showToast("Cart is empty.", "error"); return; }
  for (const item of cart.items) {
    const p = products.find(pr => pr.id === item.productId);
    if (!p || p.quantity < item.quantity) { showToast(`Insufficient stock for ${p?.name || "item"}.`, "error"); return; }
  }

  // Capture order details before clearing
  const orderItems = cart.items.map(item => {
    const p = products.find(pr => pr.id === item.productId);
    return { ...p, orderedQty: item.quantity, subtotal: p.price * item.quantity };
  });
  const total = orderItems.reduce((s, i) => s + i.subtotal, 0);
  const grand = total + 20;
  const deliveryDate = getDeliveryDate(3);

  cart.items.forEach(item => {
    const p = products.find(pr => pr.id === item.productId);
    if (p) p.quantity -= item.quantity;
  });
  setStorage("products", products);
  saveCart({ userId: getCurrentUser().email, items: [] });
  updateCartBadge();

  const container = document.getElementById("cartItems");
  const summaryEl = document.getElementById("cartSummary");

  container.innerHTML = `
    <div class="order-success">
      <div class="success-icon">✅</div>
      <h2>Order Placed!</h2>
      <p>Thank you! Your fresh produce is on its way.</p>
      <div class="order-items-list">
        ${orderItems.map(p => `
          <div class="order-item-row">
            <img src="${getProductImage(p)}" alt="${p.name}" class="order-item-img"/>
            <div class="order-item-info">
              <strong>${p.name}</strong>
              <span>by ${p.farmer}</span>
            </div>
            <div class="order-item-price">₹${p.subtotal}</div>
          </div>
        `).join("")}
      </div>
      <a href="consumer.html" class="btn btn-primary" style="margin-top:20px">Continue Shopping</a>
    </div>`;

  summaryEl.innerHTML = `
    <div class="summary-box">
      <h3>Order Confirmed</h3>
      <div class="summary-row"><span>Total Paid</span><span style="font-weight:800;color:#1a5c38">₹${grand}</span></div>
      <div class="summary-delivery" style="margin-top:16px">🚚 Estimated Delivery<br/><strong>${deliveryDate}</strong></div>
    </div>`;
}

// ── FARMER DASHBOARD ──
function initFarmer() {
  requireLogin();
  renderNavbar();
  const user = getCurrentUser();
  if (user.role !== "Farmer") { window.location.href = "consumer.html"; return; }
  renderFarmerProducts();

  document.getElementById("addProductForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const name     = document.getElementById("pName").value.trim();
    const price    = parseFloat(document.getElementById("pPrice").value);
    const category = document.getElementById("pCategory").value;
    const location = document.getElementById("pLocation").value.trim();
    const quantity = parseInt(document.getElementById("pQuantity").value);
    if (!name || !price || !category || !location || !quantity) { showToast("Fill all fields.", "error"); return; }
    const products = getAllProducts();
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    products.push({ id: newId, name, price, category, location, quantity, farmer: user.name });
    setStorage("products", products);
    this.reset();
    renderFarmerProducts();
    showToast(`"${name}" listed on KrishiConnect!`);
  });
}

function renderFarmerProducts() {
  const user = getCurrentUser();
  const products = getAllProducts().filter(p => p.farmer === user.name);
  const list = document.getElementById("farmerProductList");
  if (!products.length) { list.innerHTML = `<p class="empty-msg">No listings yet.</p>`; return; }
  list.innerHTML = products.map(p => `
    <div class="farmer-product-row">
      <img src="${getProductImage(p)}" class="fpr-img" alt="${p.name}" onerror="this.src='${CATEGORY_IMAGES.default}'"/>
      <div class="fpr-info"><strong>${p.name}</strong><span>${p.category} · ${p.location}</span></div>
      <div class="fpr-meta"><span class="fpr-price">₹${p.price}</span><span class="fpr-qty">${p.quantity} units</span></div>
      <button class="btn-remove" onclick="deleteProduct(${p.id})">🗑</button>
    </div>`).join("");
}

function deleteProduct(id) {
  setStorage("products", getAllProducts().filter(p => p.id !== id));
  renderFarmerProducts();
  showToast("Product removed.", "error");
}

// ── ACCOUNT ──
function initAccount() {
  requireLogin(); renderNavbar();
  const user = getCurrentUser();
  document.getElementById("accountInfo").innerHTML = `
    <div class="account-avatar">${user.name.charAt(0).toUpperCase()}</div>
    <div class="account-detail"><label>Name</label><p>${user.name}</p></div>
    <div class="account-detail"><label>Email</label><p>${user.email}</p></div>
    <div class="account-detail"><label>Role</label><p><span class="role-badge role-${user.role.toLowerCase()}">${user.role}</span></p></div>
    <div class="account-detail"><label>Location</label><p>📍 ${user.location}</p></div>`;
  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    showToast("Logged out!");
    setTimeout(() => window.location.href = "login.html", 1000);
  });
}

// ── INIT ──
seedDefaultProducts();
