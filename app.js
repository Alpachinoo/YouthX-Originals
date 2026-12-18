// YouthX storefront. Plain JavaScript, hash routing, bag saved in the browser (localStorage).
// Routes:
//   #/                       Home
//   #/men  #/women           Category page
//   #/men/sneakers           PLP (product listing)
//   #/product/<id>           PDP (product detail)
//   #/cart                   Bag
//   #/checkout               Checkout (prepaid only)
//   #/order/<orderId>        Order confirmation
//   #/brand/<Brand>          Brand page
//   #/policies  #/about  #/contact

const app = document.getElementById("app");
const rupee = (n) => "₹" + Number(n).toLocaleString("en-IN");
const off = (p) => Math.round(((p.mrp - p.price) / p.mrp) * 100);
const findGender = (id) => GENDERS.find((g) => g.id === id);
const findCategory = (id) => CATEGORIES.find((c) => c.id === id);
const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

/* ---------- Bag (cart) storage ---------- */
const BAG_KEY = "youthx_fw_bag";
const getBag = () => JSON.parse(localStorage.getItem(BAG_KEY) || "[]");
function saveBag(bag) {
  localStorage.setItem(BAG_KEY, JSON.stringify(bag));
  updateBagCount();
}
function addToBag(id, size, color, qty = 1) {
  const bag = getBag();
  const line = bag.find((l) => l.id === id && l.size === size && l.color === color);
  if (line) line.qty = Math.min(10, line.qty + qty);
  else bag.push({ id, size, color, qty });
  saveBag(bag);
}
function updateBagCount() {
  const n = getBag().reduce((s, l) => s + l.qty, 0);
  const el = document.getElementById("bag-count");
  el.textContent = n;
  el.style.display = n ? "flex" : "none";
}
function bagTotals(bag) {
  let mrp = 0, price = 0, count = 0;
  bag.forEach((l) => {
    const p = findProduct(l.id);
    if (!p) return;
    mrp += p.mrp * l.qty;
    price += p.price * l.qty;
    count += l.qty;
  });
  const shipping = price === 0 || price >= BRAND.freeShippingAbove ? 0 : BRAND.shippingFee;
  return { mrp, price, discount: mrp - price, shipping, total: price + shipping, count };
}

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- Shared pieces ---------- */
function tile(p, opts = {}) {
  const c = (opts.color || p.color).hex;
  const icon = findCategory(p.category).icon;
  return `<div class="tile ${opts.big ? "tile-big" : ""}" style="background: linear-gradient(160deg, ${c}26, ${c}66);">
    <span class="tile-icon">${icon}</span>
    <span class="tile-label">Product photo</span>
  </div>`;
}

function priceBlock(p, big = false) {
  return `<div class="price-row ${big ? "big" : ""}">
    <span class="price">${rupee(p.price)}</span>
    <span class="mrp">${rupee(p.mrp)}</span>
    <span class="off">${off(p)}% OFF</span>
  </div>`;
}

function productCard(p) {
  return `<a class="product-card" href="#/product/${p.id}">
    <div class="card-media">
      ${tile(p)}
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
      <span class="rating">★ ${p.rating} <em>| ${p.reviews}</em></span>
    </div>
    <div class="card-info">
      <p class="brand-name">${p.brand}</p>
      <h3>${p.name}</h3>
      <p class="muted small">${p.color.name}</p>
      ${priceBlock(p)}
    </div>
  </a>`;
}

function policyStrip() {
  return `<section class="policy-strip">
    ${POLICIES.map((x, i) => `
      <div class="policy-item">
        <span class="policy-icon">${x.icon}</span>
        <div><h4>${i + 1}. ${x.title}</h4><p>${x.text}</p></div>
      </div>`).join("")}
  </section>`;
}

const crumbs = (items) =>
  `<div class="crumbs">${items.map(([label, href]) => (href ? `<a href="${href}">${label}</a>` : `<span>${label}</span>`)).join(" / ")}</div>`;

/* ---------- Pages ---------- */
function home() {
  const best = PRODUCTS.filter((p) => p.badge === "Bestseller").slice(0, 8);
  const fresh = PRODUCTS.filter((p) => p.badge === "New" || p.badge === "Trending").slice(0, 8);
  return `
  <section class="hero">
    <div class="hero-text">
      <p class="eyebrow">100% original · With bill</p>
      <h1>Real kicks.<br/>Real <span class="lime">bills.</span></h1>
      <p class="hero-sub">Genuine sneakers, sports shoes, slides and clogs from top brands. Original box and GST invoice with every pair.</p>
      <div class="hero-ctas">
        <a class="btn btn-lime" href="#/men">Shop Men</a>
        <a class="btn btn-outline-light" href="#/women">Shop Women</a>
      </div>
    </div>
    <div class="hero-art"><img src="logo.svg" alt="YouthX Originals" /></div>
  </section>

  <section class="trust-bar">
    <div><b>✓ 100% Original</b><span>Sourced from authorised sellers</span></div>
    <div><b>🧾 GST bill</b><span>Invoice with every order</span></div>
    <div><b>📦 Original box</b><span>With all brand tags</span></div>
    <div><b>🔁 Easy exchange</b><span>Size issue? We exchange</span></div>
  </section>

  <section class="section">
    <div class="section-head"><h2>Shop by brand</h2></div>
    <div class="brand-row">
      ${BRANDS.map((b) => `<a class="brand-chip" href="#/brand/${encodeURIComponent(b)}">${b}</a>`).join("")}
    </div>
  </section>

  <section class="section">
    <div class="section-head"><h2>Shop by category</h2></div>
    <div class="cat-circles">
      ${GENDERS.map((g) => CATEGORIES.map((c) => `
        <a class="cat-circle" href="#/${g.id}/${c.id}">
          <span class="circle ${g.id}">${c.icon}</span>
          <span>${g.name}'s ${c.name}</span>
        </a>`).join("")).join("")}
    </div>
  </section>

  <section class="split">
    ${GENDERS.map((g) => `
      <a class="split-card split-${g.id}" href="#/${g.id}">
        <p class="eyebrow">Originals only</p>
        <h2>${g.name}</h2>
        <p>${g.tagline}</p>
        <span class="btn btn-lime btn-sm">Shop now</span>
      </a>`).join("")}
  </section>

  <section class="section">
    <div class="section-head"><h2>Bestsellers</h2><a class="link" href="#/men/sneakers">View all</a></div>
    <div class="product-grid">${best.map(productCard).join("")}</div>
  </section>

  <section class="section">
    <div class="section-head"><h2>New &amp; trending</h2><a class="link" href="#/women/slides">View all</a></div>
    <div class="product-grid">${fresh.map(productCard).join("")}</div>
  </section>

  <section class="section">
    <div class="section-head"><h2>Store policy</h2><a class="link" href="#/policies">Read more</a></div>
    ${policyStrip()}
  </section>

  <section class="insta-band">
    <h2>Join the YouthX Originals gang</h2>
    <p>New drops, restocks and offers go live on Instagram first.</p>
    <a class="btn btn-lime" href="${BRAND.instagram}" target="_blank" rel="noopener">Follow ${BRAND.instagramHandle}</a>
  </section>`;
}

function genderPage(g) {
  return `
  ${crumbs([["Home", "#/"], [g.name]])}
  <section class="page-banner ${g.id}">
    <h1>${g.name}</h1>
    <p>${g.tagline}</p>
  </section>
  ${GROUPS.map((grp) => `
    <section class="section">
      <div class="section-head"><h2>${grp}</h2></div>
      <div class="cat-grid">
        ${CATEGORIES.filter((c) => c.group === grp).map((c) => {
          const items = PRODUCTS.filter((p) => p.gender === g.id && p.category === c.id);
          const from = Math.min(...items.map((p) => p.price));
          return `<a class="cat-card" href="#/${g.id}/${c.id}">
            <span class="cat-icon">${c.icon}</span>
            <div><h3>${c.name}</h3><p>${items.length} styles · from ${rupee(from)}</p></div>
            <span class="arrow">→</span>
          </a>`;
        }).join("")}
      </div>
    </section>`).join("")}
  <section class="section">
    <div class="section-head"><h2>Popular in ${g.name}</h2></div>
    <div class="product-grid">${PRODUCTS.filter((p) => p.gender === g.id && p.badge === "Bestseller").slice(0, 4).map(productCard).join("")}</div>
  </section>`;
}

const plpState = { sort: "popular", size: "", brand: "" };
function plp(g, c) {
  let items = PRODUCTS.filter((p) => p.gender === g.id && p.category === c.id);
  const brandsHere = [...new Set(items.map((p) => p.brand))];
  if (plpState.brand) items = items.filter((p) => p.brand === plpState.brand);
  if (plpState.size) items = items.filter((p) => p.sizes.includes(plpState.size));
  const sorters = {
    popular: (a, b) => b.reviews - a.reviews,
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    discount: (a, b) => off(b) - off(a),
  };
  items = [...items].sort(sorters[plpState.sort]);
  const sizes = UK_SIZES[g.id];
  return `
  ${crumbs([["Home", "#/"], [g.name, `#/${g.id}`], [c.name]])}
  <section class="plp-head">
    <h1>${g.name}'s ${c.name} <span class="count">${items.length} items</span></h1>
  </section>
  <div class="chips">
    ${CATEGORIES.map((x) => `<a class="chip ${x.id === c.id ? "active" : ""}" href="#/${g.id}/${x.id}">${x.name}</a>`).join("")}
  </div>
  <div class="toolbar">
    ${brandsHere.length > 1 ? `<div class="size-filter">
      <span class="muted small">Brand:</span>
      <button class="bchip fchip ${plpState.brand === "" ? "active" : ""}" data-brand="">All</button>
      ${brandsHere.map((b) => `<button class="bchip fchip ${plpState.brand === b ? "active" : ""}" data-brand="${b}">${b}</button>`).join("")}
    </div>` : ""}
    <div class="size-filter">
      <span class="muted small">Size:</span>
      <button class="fchip ${plpState.size === "" ? "active" : ""}" data-size="">All</button>
      ${sizes.map((s) => `<button class="fchip ${plpState.size === s ? "active" : ""}" data-size="${s}">${s}</button>`).join("")}
    </div>
    <label class="sort">Sort by
      <select id="sort">
        <option value="popular" ${plpState.sort === "popular" ? "selected" : ""}>Popularity</option>
        <option value="low" ${plpState.sort === "low" ? "selected" : ""}>Price: low to high</option>
        <option value="high" ${plpState.sort === "high" ? "selected" : ""}>Price: high to low</option>
        <option value="discount" ${plpState.sort === "discount" ? "selected" : ""}>Discount</option>
      </select>
    </label>
  </div>
  <div class="product-grid">${items.map(productCard).join("") || `<p class="muted">No products in this size.</p>`}</div>`;
}
function bindPlp() {
  document.getElementById("sort").addEventListener("change", (e) => { plpState.sort = e.target.value; render(false); });
  document.querySelectorAll(".fchip:not(.bchip)").forEach((b) => b.addEventListener("click", () => { plpState.size = b.dataset.size; render(false); }));
  document.querySelectorAll(".bchip").forEach((b) => b.addEventListener("click", () => { plpState.brand = b.dataset.brand; render(false); }));
}

function pdp(p) {
  const g = findGender(p.gender);
  const c = findCategory(p.category);
  const similar = PRODUCTS.filter((x) => x.gender === p.gender && x.category === p.category && x.id !== p.id).slice(0, 4);
  return `
  ${crumbs([["Home", "#/"], [g.name, `#/${g.id}`], [c.name, `#/${g.id}/${c.id}`], [p.name]])}
  <section class="pdp">
    <div class="pdp-gallery">
      <div class="pdp-main" id="pdp-main">${tile(p, { big: true })}</div>
      <div class="pdp-thumbs">
        ${p.colors.map((s, i) => `<button class="thumb ${i === 0 ? "active" : ""}" data-i="${i}">${tile(p, { color: s })}</button>`).join("")}
      </div>
    </div>
    <div class="pdp-info">
      ${p.badge ? `<span class="badge static">${p.badge}</span>` : ""}
      <p class="brand-name big">${p.brand}</p>
      <h1>${p.name}</h1>
      <p class="muted">${g.name} · ${c.name}</p>
      <div class="orig-badge">✓ 100% Original · GST bill · Original box</div>
      <p class="rating-line">★ ${p.rating} <span class="muted">· ${p.reviews} ratings</span></p>
      ${priceBlock(p, true)}
      <p class="muted small">Inclusive of all taxes</p>

      <h4>Colour: <span id="color-name">${p.colors[0].name}</span></h4>
      <div class="swatches">
        ${p.colors.map((s, i) => `<button class="swatch ${i === 0 ? "active" : ""}" data-i="${i}" style="background:${s.hex}" aria-label="${s.name}"></button>`).join("")}
      </div>

      <h4>Select size <button class="link-btn" id="chart-btn">Size chart</button></h4>
      <div class="sizes">${p.sizes.map((s) => `<button class="size">${s}</button>`).join("")}</div>
      <div class="size-chart" id="size-chart" hidden>
        <table>
          <tr><th>UK</th><th>US</th><th>EU</th><th>Foot length (cm)</th></tr>
          ${SIZE_CHART.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}
        </table>
        <p class="muted small">General guide. Sizes can differ a little by brand.</p>
      </div>
      <p class="error" id="size-error"></p>

      <div class="pdp-actions">
        <button class="btn btn-dark" id="add">Add to Bag</button>
        <button class="btn btn-lime" id="buy">Buy Now</button>
      </div>

      <div class="pincode">
        <input id="pin" maxlength="6" inputmode="numeric" placeholder="Enter pincode for delivery date" />
        <button class="link-btn" id="pin-btn">Check</button>
        <p class="small" id="pin-msg"></p>
      </div>

      <ul class="assure">
        <li>100% original, with GST invoice and original box.</li>
        <li>Prepaid only. No Cash on Delivery.</li>
        <li>No returns. Exchange only.</li>
        <li>Free delivery on orders above ${rupee(BRAND.freeShippingAbove)}.</li>
      </ul>

      <details open><summary>Product description</summary><p>${p.description}</p></details>
      <details><summary>Product details</summary><ul>${p.details.map((d) => `<li>${d}</li>`).join("")}</ul></details>
      <details><summary>Exchange policy</summary><p>${POLICIES[1].text} See the <a class="link" href="#/policies">store policy</a>.</p></details>
    </div>
  </section>
  <section class="section">
    <div class="section-head"><h2>You may also like</h2></div>
    <div class="product-grid">${similar.map(productCard).join("")}</div>
  </section>`;
}
function bindPdp(p) {
  let colorIdx = 0;
  const setColor = (i) => {
    colorIdx = i;
    document.querySelectorAll(".swatch, .thumb").forEach((x) => x.classList.toggle("active", Number(x.dataset.i) === i));
    document.getElementById("color-name").textContent = p.colors[i].name;
    document.getElementById("pdp-main").innerHTML = tile(p, { big: true, color: p.colors[i] });
  };
  document.querySelectorAll(".swatch, .thumb").forEach((b) => b.addEventListener("click", () => setColor(Number(b.dataset.i))));
  document.querySelectorAll(".size").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".size").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    document.getElementById("size-error").textContent = "";
  }));
  document.getElementById("chart-btn").addEventListener("click", () => {
    const el = document.getElementById("size-chart");
    el.hidden = !el.hidden;
  });
  const add = () => {
    const s = document.querySelector(".size.active");
    if (!s) { document.getElementById("size-error").textContent = "Please select a size."; return false; }
    addToBag(p.id, s.textContent, p.colors[colorIdx].name);
    return true;
  };
  document.getElementById("add").addEventListener("click", () => { if (add()) toast("Added to bag ✓"); });
  document.getElementById("buy").addEventListener("click", () => { if (add()) location.hash = "#/checkout"; });
  document.getElementById("pin-btn").addEventListener("click", () => {
    const v = document.getElementById("pin").value.trim();
    const msg = document.getElementById("pin-msg");
    if (!/^\d{6}$/.test(v)) { msg.textContent = "Enter a valid 6-digit pincode."; msg.className = "small error"; return; }
    const d = new Date(Date.now() + 5 * 864e5).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
    msg.textContent = `Delivery by ${d} (estimate).`;
    msg.className = "small ok";
  });
}

function summaryBox(t, button) {
  return `<aside class="summary">
    <h3>Price details (${t.count} item${t.count === 1 ? "" : "s"})</h3>
    <div class="sum-row"><span>Total MRP</span><span>${rupee(t.mrp)}</span></div>
    <div class="sum-row"><span>Discount on MRP</span><span class="ok">−${rupee(t.discount)}</span></div>
    <div class="sum-row"><span>Delivery</span><span>${t.shipping ? rupee(t.shipping) : `<span class="ok">FREE</span>`}</span></div>
    <div class="sum-row total"><span>Total amount</span><span>${rupee(t.total)}</span></div>
    ${t.discount ? `<p class="saved">You save ${rupee(t.discount)} on this order</p>` : ""}
    ${button}
    <p class="muted small center">100% original · GST bill · Prepaid only · Exchange only</p>
  </aside>`;
}

function cart() {
  const bag = getBag();
  if (!bag.length) {
    return `<section class="empty">
      <div class="empty-icon">🛍️</div>
      <h1>Your bag is empty</h1>
      <p class="muted">Add a pair to get started.</p>
      <div class="hero-ctas center"><a class="btn btn-dark" href="#/men">Shop Men</a><a class="btn btn-lime" href="#/women">Shop Women</a></div>
    </section>`;
  }
  const t = bagTotals(bag);
  const left = BRAND.freeShippingAbove - t.price;
  return `
  ${crumbs([["Home", "#/"], ["Bag"]])}
  <h1 class="page-title">Your bag</h1>
  ${left > 0 ? `<div class="ship-bar">Add ${rupee(left)} more for FREE delivery</div>` : `<div class="ship-bar ok-bg">You get FREE delivery on this order</div>`}
  <div class="cart-layout">
    <div class="cart-lines">
      ${bag.map((l, i) => {
        const p = findProduct(l.id);
        if (!p) return "";
        return `<div class="cart-line">
          <a href="#/product/${p.id}" class="cart-thumb">${tile(p, { color: p.colors.find((x) => x.name === l.color) || p.color })}</a>
          <div class="cart-info">
            <p class="brand-name">${p.brand}</p>
            <a href="#/product/${p.id}"><h3>${p.name}</h3></a>
            <p class="muted small">${findGender(p.gender).name} · ${findCategory(p.category).name}</p>
            <p class="small">Size: <b>${l.size}</b> · Colour: <b>${l.color}</b></p>
            ${priceBlock(p)}
            <div class="qty">
              <button data-act="dec" data-i="${i}" aria-label="Decrease">−</button>
              <span>${l.qty}</span>
              <button data-act="inc" data-i="${i}" aria-label="Increase">+</button>
              <button class="link-btn remove" data-act="rm" data-i="${i}">Remove</button>
            </div>
          </div>
          <div class="line-total">${rupee(p.price * l.qty)}</div>
        </div>`;
      }).join("")}
    </div>
    ${summaryBox(t, `<a class="btn btn-lime btn-block" href="#/checkout">Place order</a>`)}
  </div>`;
}
function bindCart() {
  document.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => {
    const bag = getBag();
    const i = Number(b.dataset.i);
    if (b.dataset.act === "inc") bag[i].qty = Math.min(10, bag[i].qty + 1);
    if (b.dataset.act === "dec") bag[i].qty -= 1;
    if (b.dataset.act === "rm" || bag[i].qty < 1) bag.splice(i, 1);
    saveBag(bag);
    render(false);
  }));
}

function checkout() {
  const bag = getBag();
  if (!bag.length) return cart();
  const t = bagTotals(bag);
  const states = ["Andhra Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Odisha", "Punjab", "Rajasthan", "Tamil Nadu", "Telangana", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Other"];
  return `
  ${crumbs([["Home", "#/"], ["Bag", "#/cart"], ["Checkout"]])}
  <h1 class="page-title">Checkout</h1>
  <div class="steps"><span class="done">Bag</span><span class="active">Address &amp; Payment</span><span>Confirmation</span></div>
  <form class="cart-layout" id="checkout-form" novalidate>
    <div class="checkout-main">
      <section class="panel">
        <h3>1. Contact</h3>
        <div class="grid2">
          <label>Mobile number<input name="phone" inputmode="numeric" maxlength="10" placeholder="10-digit mobile" required pattern="\\d{10}" /></label>
          <label>Email<input name="email" type="email" placeholder="you@example.com" required /></label>
        </div>
      </section>
      <section class="panel">
        <h3>2. Delivery address</h3>
        <div class="grid2">
          <label>Full name<input name="name" required /></label>
          <label>Pincode<input name="pincode" inputmode="numeric" maxlength="6" required pattern="\\d{6}" /></label>
        </div>
        <label>House no., building, street<input name="line1" required /></label>
        <label>Area, landmark (optional)<input name="line2" /></label>
        <div class="grid2">
          <label>City<input name="city" required /></label>
          <label>State<select name="state" required><option value="">Select state</option>${states.map((s) => `<option>${s}</option>`).join("")}</select></label>
        </div>
      </section>
      <section class="panel">
        <h3>3. Payment <span class="muted small">(prepaid only)</span></h3>
        <div class="pay-options">
          <label class="pay"><input type="radio" name="pay" value="UPI" checked /> <b>UPI</b><span class="muted small">GPay, PhonePe, Paytm, BHIM</span></label>
          <label class="pay"><input type="radio" name="pay" value="Card" /> <b>Credit / Debit card</b><span class="muted small">Visa, Mastercard, RuPay</span></label>
          <label class="pay"><input type="radio" name="pay" value="Net banking" /> <b>Net banking</b><span class="muted small">All major banks</span></label>
          <label class="pay disabled"><input type="radio" disabled /> <b>Cash on Delivery</b><span class="small error">Not available. YouthX Originals accepts prepaid orders only.</span></label>
        </div>
        <p class="muted small">Demo mode: no real payment is taken. The payment gateway will be connected later.</p>
      </section>
      <label class="agree"><input type="checkbox" name="agree" required /> I agree to the <a class="link" href="#/policies" target="_blank">store policy</a> (100% original products, no returns, exchange only).</label>
      <p class="error" id="form-error"></p>
    </div>
    ${summaryBox(t, `<button class="btn btn-lime btn-block" type="submit">Pay ${rupee(t.total)}</button>`)}
  </form>`;
}
function bindCheckout() {
  const form = document.getElementById("checkout-form");
  if (!form) return;
  form.addEventListener("input", (e) => e.target.classList.remove("invalid"));
  form.addEventListener("change", (e) => e.target.classList.remove("invalid"));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = document.getElementById("form-error");
    form.querySelectorAll(".invalid").forEach((x) => x.classList.remove("invalid"));
    const bad = [...form.querySelectorAll("input[required], select[required]")].filter((x) => !x.checkValidity());
    if (bad.length) {
      bad.forEach((x) => x.classList.add("invalid"));
      err.textContent = "Please fill all the required fields correctly.";
      bad[0].focus();
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    const bag = getBag();
    const order = {
      id: "YX" + Date.now().toString().slice(-8),
      placedAt: new Date().toISOString(),
      items: bag,
      totals: bagTotals(bag),
      payment: data.pay,
      city: data.city,
      name: data.name,
    };
    // Later: send `order` to the backend here (for example with fetch("/api/orders", ...)).
    const orders = JSON.parse(localStorage.getItem("youthx_fw_orders") || "[]");
    orders.push(order);
    localStorage.setItem("youthx_fw_orders", JSON.stringify(orders));
    saveBag([]);
    location.hash = `#/order/${order.id}`;
  });
}

function orderPage(id) {
  const order = JSON.parse(localStorage.getItem("youthx_fw_orders") || "[]").find((o) => o.id === id);
  if (!order) return notFound();
  return `<section class="success">
    <div class="tick">✓</div>
    <h1>Order placed!</h1>
    <p class="muted">Thank you, ${esc(order.name)}. Your order <b>#${order.id}</b> is confirmed.</p>
    <div class="panel order-box">
      ${order.items.map((l) => {
        const p = findProduct(l.id);
        return p ? `<div class="sum-row"><span>${p.brand} ${p.name} · ${l.size} · ${l.color} × ${l.qty}</span><span>${rupee(p.price * l.qty)}</span></div>` : "";
      }).join("")}
      <div class="sum-row total"><span>Paid via ${esc(order.payment)}</span><span>${rupee(order.totals.total)}</span></div>
      <p class="muted small">Delivering to ${esc(order.city)}. You will get updates on your mobile and email.</p>
    </div>
    <p class="small">Need a different size? We do exchanges only. <a class="link" href="#/contact">Contact us</a>.</p>
    <div class="hero-ctas center"><a class="btn btn-dark" href="#/">Continue shopping</a></div>
  </section>`;
}

function policies() {
  return `
  ${crumbs([["Home", "#/"], ["Store policy"]])}
  <section class="policy-hero">
    <img src="logo.svg" alt="" />
    <h1>Store policy</h1>
    <p>Check before ordering. We work with trust and loyalty.</p>
  </section>
  <div class="policy-cards">
    ${POLICIES.map((x, i) => `
      <div class="policy-card">
        <span class="policy-icon">${x.icon}</span>
        <h3>${i + 1}. ${x.title}</h3>
        <p>${x.text}</p>
      </div>`).join("")}
  </div>
  <section class="panel faq">
    <h3>How do I ask for an exchange?</h3>
    <p>Message us on Instagram <a class="link" href="${BRAND.instagram}" target="_blank" rel="noopener">${BRAND.instagramHandle}</a> or use the <a class="link" href="#/contact">contact page</a> with your order number and the size you need.</p>
    <h3>Are your products original?</h3>
    <p>Yes. Every pair is bought from the brand or its authorised sellers. You get a GST invoice with your order, and you can ask us for proof of purchase.</p>
    <h3>Why no Cash on Delivery?</h3>
    <p>Prepaid orders help us keep prices low and ship faster.</p>
  </section>
  <p class="thanks">Thank you for shopping with YouthX Originals · We appreciate you</p>`;
}

function about() {
  return `
  ${crumbs([["Home", "#/"], ["About"]])}
  <section class="page-banner about">
    <img src="logo.svg" alt="" class="about-logo" />
    <h1>About YouthX Originals</h1>
    <p>Original footwear. Real bills. No fakes.</p>
  </section>
  <section class="about-grid">
    <div><h3>Our story</h3><p>Placeholder text. Tell your customers how YouthX Originals started, who it is for and what makes it different.</p></div>
    <div><h3>What we sell</h3><p>Genuine sneakers, sports shoes, casual shoes, slides and clogs from top brands, for men and women.</p></div>
    <div><h3>Our promise</h3><p>We work with trust and loyalty. Fair prices, honest products and quick exchanges.</p></div>
  </section>
  <section class="stats">
    <div><b>10K+</b><span>Happy customers</span></div>
    <div><b>100%</b><span>Original products</span></div>
    <div><b>4.5★</b><span>Average rating</span></div>
  </section>
  <p class="muted small center">Numbers above are placeholders.</p>`;
}

function contact() {
  return `
  ${crumbs([["Home", "#/"], ["Contact"]])}
  <h1 class="page-title">Contact us</h1>
  <div class="cart-layout">
    <form class="panel" id="contact-form" novalidate>
      <h3>Send us a message</h3>
      <div class="grid2">
        <label>Name<input name="name" required /></label>
        <label>Mobile number<input name="phone" inputmode="numeric" maxlength="10" pattern="\\d{10}" required /></label>
      </div>
      <label>Email<input name="email" type="email" required /></label>
      <label>Order number (optional)<input name="order" placeholder="YX12345678" /></label>
      <label>Topic<select name="topic"><option>Exchange request</option><option>Order status</option><option>Product question</option><option>Bill / authenticity</option><option>Collab / business</option><option>Other</option></select></label>
      <label>Message<textarea name="message" rows="5" required></textarea></label>
      <p class="error" id="contact-error"></p>
      <button class="btn btn-lime" type="submit">Send message</button>
    </form>
    <aside class="summary">
      <h3>Reach us</h3>
      <p><b>Instagram</b><br/><a class="link" href="${BRAND.instagram}" target="_blank" rel="noopener">${BRAND.instagramHandle}</a></p>
      <p><b>Email</b><br/>${BRAND.email}</p>
      <p><b>Phone</b><br/>${BRAND.phone}</p>
      <p class="muted small">Email and phone are placeholders.</p>
      <hr/>
      <p class="small"><b>Please note:</b> ${POLICIES[3].text}</p>
    </aside>
  </div>`;
}
function bindContact() {
  const form = document.getElementById("contact-form");
  form.addEventListener("input", (e) => e.target.classList.remove("invalid"));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.querySelectorAll(".invalid").forEach((x) => x.classList.remove("invalid"));
    const bad = [...form.querySelectorAll("[required]")].filter((x) => !x.checkValidity());
    if (bad.length) {
      bad.forEach((x) => x.classList.add("invalid"));
      document.getElementById("contact-error").textContent = "Please fill all the required fields correctly.";
      return;
    }
    // Later: send the message to the backend or an email service here.
    form.reset();
    document.getElementById("contact-error").textContent = "";
    toast("Message sent. We will get back to you soon.");
  });
}

function brandPage(name) {
  const items = PRODUCTS.filter((p) => p.brand === name);
  if (!items.length) return notFound();
  return `
  ${crumbs([["Home", "#/"], ["Brands"], [name]])}
  <section class="plp-head"><h1>${esc(name)} <span class="count">${items.length} items · 100% original</span></h1></section>
  <div class="chips">${BRANDS.map((b) => `<a class="chip ${b === name ? "active" : ""}" href="#/brand/${encodeURIComponent(b)}">${b}</a>`).join("")}</div>
  <div class="product-grid">${items.map(productCard).join("")}</div>`;
}

function notFound() {
  return `<section class="empty"><h1>Page not found</h1><p><a class="link" href="#/">Go to home</a></p></section>`;
}

/* ---------- Router ---------- */
let lastPlp = "";
function render(scroll = true) {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const [a, b] = parts;
  let html, bind;
  if (!a) html = home();
  else if (a === "product") { const p = findProduct(b); html = p ? pdp(p) : notFound(); if (p) bind = () => bindPdp(p); }
  else if (a === "cart") { html = cart(); bind = bindCart; }
  else if (a === "checkout") { html = checkout(); bind = getBag().length ? bindCheckout : bindCart; }
  else if (a === "order") html = orderPage(b);
  else if (a === "brand") { html = brandPage(decodeURIComponent(b || "")); }
  else if (a === "policies") html = policies();
  else if (a === "about") html = about();
  else if (a === "contact") { html = contact(); bind = bindContact; }
  else {
    const g = findGender(a);
    const c = b && findCategory(b);
    if (g && !b) html = genderPage(g);
    else if (g && c) {
      const key = `${g.id}/${c.id}`;
      if (key !== lastPlp) { plpState.size = ""; plpState.brand = ""; lastPlp = key; }
      html = plp(g, c);
      bind = bindPlp;
    } else html = notFound();
  }
  app.innerHTML = html;
  if (bind) bind();
  const navKey = a === "product" && b ? b.split("-")[0] : a === "checkout" ? "cart" : a;
  document.querySelectorAll("[data-nav]").forEach((el) => el.classList.toggle("active", el.dataset.nav === navKey));
  if (scroll) window.scrollTo(0, 0);
}

window.addEventListener("hashchange", () => render());
updateBagCount();
render();
