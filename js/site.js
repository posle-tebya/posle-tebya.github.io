/* ПОСЛЕ ТЕБЯ — общий слой: флаконы, корзина, избранное, диалоги. */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const PRODUCTS = window.PRODUCTS || [];
  const COLLECTIONS = window.COLLECTIONS || {};
  const CART_KEY = "pt_cart_v1";
  const FAV_KEY = "pt_fav_v1";
  let UID = 0;

  /* ---------- utils ---------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const formatPrice = (n) => new Intl.NumberFormat("ru-RU").format(n).replace(/\u00A0/g, " ") + " ₽";
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const collectionOf = (p) => COLLECTIONS[p.collection] || { name: "", roman: "" };
  const notesLine = (p) => p.notes.heart.concat(p.notes.base).slice(0, 3).join(" · ");

  function shade(hex, amt) {
    const h = hex.replace("#", "");
    const n = parseInt(h.length === 3 ? h.split("").map((x) => x + x).join("") : h, 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    if (amt >= 0) { r += (255 - r) * amt; g += (255 - g) * amt; b += (255 - b) * amt; }
    else { r *= 1 + amt; g *= 1 + amt; b *= 1 + amt; }
    return `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
  }

  /* ---------- bottle illustration ---------- */
  const BODY = {
    classic: "M180 132 C180 146 172 152 158 159 C136 169 124 185 124 207 L124 406 C124 421 135 431 150 431 L210 431 C225 431 236 421 236 406 L236 207 C236 185 224 169 202 159 C188 152 180 146 180 132 Z",
    tall: "M133 132 L227 132 L227 408 C227 422 217 431 203 431 L157 431 C143 431 133 422 133 408 Z",
    round: "M180 128 C120 128 96 190 96 272 C96 366 129 432 180 432 C231 432 264 366 264 272 C264 190 240 128 180 128 Z",
    faceted: "M180 130 L224 146 L246 196 L246 404 C246 420 235 431 219 431 L141 431 C125 431 114 420 114 404 L114 196 L136 146 Z"
  };
  const LABEL_BOX = {
    classic: { x: 136, y: 292, w: 88, h: 88 },
    tall: { x: 145, y: 292, w: 70, h: 88 },
    round: { x: 138, y: 290, w: 84, h: 88 },
    faceted: { x: 138, y: 296, w: 84, h: 84 }
  };

  function splitName(name) {
    if (name.length <= 13) return [name];
    const words = name.split(" ");
    let best = 0, diff = 99;
    for (let i = 1; i < words.length; i++) {
      const a = words.slice(0, i).join(" ").length, b = words.slice(i).join(" ").length;
      if (Math.abs(a - b) < diff) { diff = Math.abs(a - b); best = i; }
    }
    return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
  }

  function bottleSVG(p, cls) {
    if (!p) return "";
    const b = p.bottle;
    const u = "x" + (++UID);
    const shape = BODY[b.shape] ? b.shape : "classic";
    const bodyPath = BODY[shape];
    const L = LABEL_BOX[shape];
    const capColor = b.cap || "#c8a76a";
    const capDark = shade(capColor, -0.45), capLight = shade(capColor, 0.35);
    const label = b.label || "#efe4cf";
    const ink = b.ink || "#2b2115";
    const lines = splitName(p.name);
    const labelName = lines.length === 1
      ? `<text x="${L.x + L.w / 2}" y="${L.y + 46}" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-size="11.5" fill="${ink}">${esc(lines[0])}</text>`
      : `<text x="${L.x + L.w / 2}" y="${L.y + 42}" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-size="11" fill="${ink}">${esc(lines[0])}</text>
         <text x="${L.x + L.w / 2}" y="${L.y + 55}" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-size="11" fill="${ink}">${esc(lines[1])}</text>`;
    const liquidY = shape === "round" ? 250 : 238;

    return `
<svg class="bottle-svg ${cls || ""}" viewBox="0 0 360 480" role="img" aria-label="Флакон ${esc(p.name)}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="glow-${u}" x="-70%" y="-50%" width="240%" height="200%"><feGaussianBlur stdDeviation="26"/></filter>
    <filter id="blur-${u}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="soft-${u}" x="-40%" y="-30%" width="180%" height="180%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#000" flood-opacity=".5"/></filter>
    <radialGradient id="halo-${u}" cx="50%" cy="52%" r="50%">
      <stop offset="0%" stop-color="${b.glow || b.juice}" stop-opacity=".55"/>
      <stop offset="55%" stop-color="${b.glow || b.juice}" stop-opacity=".16"/>
      <stop offset="100%" stop-color="${b.glow || b.juice}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="glass-${u}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".30"/>
      <stop offset=".18" stop-color="${b.glass}" stop-opacity=".72"/>
      <stop offset=".52" stop-color="${b.glass}" stop-opacity=".48"/>
      <stop offset=".78" stop-color="${b.glass}" stop-opacity=".82"/>
      <stop offset="1" stop-color="#000000" stop-opacity=".30"/>
    </linearGradient>
    <linearGradient id="juice-${u}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${shade(b.juice, 0.18)}" stop-opacity=".66"/>
      <stop offset=".35" stop-color="${b.juice}" stop-opacity=".9"/>
      <stop offset="1" stop-color="${shade(b.juice, -0.35)}" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="cap-${u}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${capDark}"/>
      <stop offset=".18" stop-color="${capColor}"/>
      <stop offset=".38" stop-color="${capLight}"/>
      <stop offset=".56" stop-color="${capColor}"/>
      <stop offset=".8" stop-color="${capLight}"/>
      <stop offset="1" stop-color="${capDark}"/>
    </linearGradient>
    <linearGradient id="label-${u}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${shade(label, 0.3)}"/>
      <stop offset="1" stop-color="${shade(label, -0.08)}"/>
    </linearGradient>
    <linearGradient id="edgeL-${u}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset="1" stop-color="#000" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="edgeR-${u}" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity=".4"/><stop offset="1" stop-color="#000" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="shine-${u}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="clip-${u}"><path d="${bodyPath}"/></clipPath>
  </defs>

  <ellipse cx="180" cy="286" rx="152" ry="196" fill="url(#halo-${u})" filter="url(#glow-${u})"/>
  <ellipse cx="180" cy="449" rx="96" ry="13" fill="#000" opacity=".42" filter="url(#blur-${u})"/>
  <ellipse cx="180" cy="448" rx="58" ry="5" fill="${b.glow || b.juice}" opacity=".28" filter="url(#blur-${u})"/>

  <!-- neck -->
  <rect x="161" y="94" width="38" height="48" rx="3" fill="url(#glass-${u})" stroke="#ffffff" stroke-opacity=".22"/>
  <rect x="156" y="104" width="48" height="6" rx="2" fill="url(#cap-${u})" opacity=".95"/>
  <!-- body -->
  <g filter="url(#soft-${u})">
    <path d="${bodyPath}" fill="url(#glass-${u})"/>
    <g clip-path="url(#clip-${u})">
      <rect x="90" y="${liquidY}" width="180" height="${438 - liquidY}" fill="url(#juice-${u})"/>
      <path d="M90 ${liquidY + 4} Q140 ${liquidY - 4} 180 ${liquidY + 3} T270 ${liquidY + 2} L270 ${liquidY + 12} L90 ${liquidY + 12} Z" fill="${shade(b.juice, 0.28)}" opacity=".45"/>
      <path d="M90 ${liquidY + 3} Q140 ${liquidY - 5} 180 ${liquidY + 2} T270 ${liquidY + 1}" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="1"/>
      <rect x="90" y="130" width="34" height="310" fill="url(#edgeL-${u})"/>
      <rect x="236" y="130" width="34" height="310" fill="url(#edgeR-${u})"/>
      <rect x="124" y="414" width="112" height="18" fill="#fff" opacity=".10"/>
      <rect x="141" y="168" width="9" height="206" rx="4.5" fill="url(#shine-${u})" opacity=".55" filter="url(#blur-${u})"/>
      <rect x="214" y="200" width="4" height="150" rx="2" fill="#fff" opacity=".16" filter="url(#blur-${u})"/>
      <path d="M150 142 Q180 154 210 142 L210 160 Q180 172 150 160 Z" fill="#fff" opacity=".13" filter="url(#blur-${u})"/>
    </g>
    <path d="${bodyPath}" fill="none" stroke="#ffffff" stroke-opacity=".30" stroke-width="1.3"/>
    <path d="${bodyPath}" fill="none" stroke="#000000" stroke-opacity=".22" stroke-width="3" transform="translate(1,1)" clip-path="url(#clip-${u})" opacity=".35"/>
  </g>

  <!-- label -->
  <g>
    <rect x="${L.x}" y="${L.y}" width="${L.w}" height="${L.h}" rx="1.5" fill="url(#label-${u})" stroke="${shade(capColor, -0.1)}" stroke-opacity=".55"/>
    <text x="${L.x + L.w / 2}" y="${L.y + 17}" text-anchor="middle" font-family="Manrope,Arial,sans-serif" font-size="4.6" letter-spacing="1.25" fill="${ink}" opacity=".9">ПОСЛЕ ТЕБЯ</text>
    <line x1="${L.x + 16}" y1="${L.y + 24}" x2="${L.x + L.w - 16}" y2="${L.y + 24}" stroke="${shade(capColor, -0.05)}" stroke-opacity=".55" stroke-width=".7"/>
    ${labelName}
    <text x="${L.x + L.w / 2}" y="${L.y + L.h - 9}" text-anchor="middle" font-family="Manrope,Arial,sans-serif" font-size="3.8" letter-spacing=".9" fill="${ink}" opacity=".72">EXTRAIT · 25%</text>
  </g>

  <!-- cap -->
  <g>
    <rect x="${shape === "tall" ? 158 : 156}" y="48" width="${shape === "tall" ? 44 : 48}" height="46" rx="3.5" fill="url(#cap-${u})"/>
    <rect x="${shape === "tall" ? 158 : 156}" y="48" width="${shape === "tall" ? 44 : 48}" height="4" rx="2" fill="#fff" opacity=".3"/>
    <rect x="${shape === "tall" ? 158 : 156}" y="88" width="${shape === "tall" ? 44 : 48}" height="6" fill="#000" opacity=".2"/>
    <line x1="${shape === "tall" ? 172 : 170}" y1="54" x2="${shape === "tall" ? 172 : 170}" y2="88" stroke="#000" stroke-opacity=".09"/>
    <line x1="${shape === "tall" ? 188 : 190}" y1="54" x2="${shape === "tall" ? 188 : 190}" y2="88" stroke="#000" stroke-opacity=".09"/>
    <rect x="${shape === "tall" ? 154 : 152}" y="94" width="${shape === "tall" ? 52 : 56}" height="8" rx="2" fill="${capDark}"/>
    <rect x="${shape === "tall" ? 154 : 152}" y="94" width="${shape === "tall" ? 52 : 56}" height="2" fill="#fff" opacity=".2"/>
  </g>
</svg>`;
  }

  /* ---------- state ---------- */
  function read(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  }
  function write(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }

  function getCart() { return read(CART_KEY, []); }
  function getFavs() { return read(FAV_KEY, []); }
  function isFav(id) { return getFavs().indexOf(id) > -1; }

  function cartQty() { return getCart().reduce((n, i) => n + i.qty, 0); }
  function cartTotal() { return getCart().reduce((n, i) => n + i.price * i.qty, 0); }

  function saveCart(items) { write(CART_KEY, items); paintCounts(); renderCart(); }

  function addToCart(id, volume, qty) {
    qty = qty || 1;
    const p = byId(id);
    if (!p) return;
    const price = volume === 2 ? (window.SAMPLE_PRICE || 1500) : (volume === 50 ? p.price50 : p.price100);
    const items = getCart();
    const key = id + ":" + volume;
    const found = items.find((i) => i.key === key);
    if (found) found.qty += qty;
    else items.push({ key: key, id: id, volume: volume, qty: qty, price: price });
    saveCart(items);
    toast(volume === 2 ? "Пробник добавлен в корзину" : "Аромат добавлен в корзину");
    setTimeout(openCart, 180);
  }

  function setQty(key, delta) {
    const items = getCart();
    const it = items.find((i) => i.key === key);
    if (!it) return;
    it.qty += delta;
    const next = items.filter((i) => i.qty > 0);
    saveCart(next);
  }

  function removeItem(key) { saveCart(getCart().filter((i) => i.key !== key)); }

  function toggleFav(id) {
    const favs = getFavs();
    const idx = favs.indexOf(id);
    if (idx > -1) favs.splice(idx, 1); else favs.push(id);
    write(FAV_KEY, favs);
    paintFavs();
    document.dispatchEvent(new CustomEvent("favoriteschange"));
    toast(idx > -1 ? "Удалено из избранного" : "Добавлено в избранное");
  }

  function paintCounts() {
    const n = cartQty();
    $$("[data-cart-count]").forEach((el) => { el.textContent = n ? String(n) : ""; el.classList.toggle("has-items", n > 0); });
    const f = getFavs().length;
    $$("[data-fav-count]").forEach((el) => { el.textContent = f ? String(f) : ""; el.classList.toggle("has-items", f > 0); });
  }

  function paintFavs() {
    $$("[data-fav]").forEach((btn) => {
      const on = isFav(btn.dataset.fav);
      btn.classList.toggle("is-fav", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.setAttribute("aria-label", on ? "Убрать из избранного" : "Добавить в избранное");
    });
    paintCounts();
  }

  /* ---------- product card ---------- */
  function productCard(p, opts) {
    opts = opts || {};
    const c = collectionOf(p);
    const badge = p.badge && !opts.hideBadge ? `<span class="card-badge">${esc(p.badge)}</span>` : "";
    return `
<article class="product-card reveal" style="--bg:${p.bottle.bg};--glow:${p.bottle.glow}" data-product="${p.id}">
  <div class="product-media">
    ${badge}
    <button class="fav-btn" type="button" data-fav="${p.id}" aria-pressed="false" aria-label="Добавить в избранное">
      <svg class="icon"><use href="#i-heart"/></svg>
    </button>
    <button class="product-open" type="button" data-open-product="${p.id}" aria-label="Открыть аромат ${esc(p.name)}">
      <span class="bottle-holder photo-holder">${p.photo ? `<img class="product-photo" src="${p.photo}" alt="${esc(p.photoAlt || p.name)}" loading="lazy" style="object-position:${p.photoPos || "50% 50%"}">` : bottleSVG(p, "card-bottle")}</span>
      <span class="quick-view">Быстрый просмотр <svg class="icon"><use href="#i-arrow"/></svg></span>
    </button>
  </div>
  <div class="product-info">
    <p class="product-kicker"><span>${esc(c.roman)}</span> ${esc(c.name)} <span class="sep">·</span> Extrait 25%</p>
    <h3 class="product-name"><button type="button" data-open-product="${p.id}">${esc(p.name)}</button></h3>
    <p class="product-notes">${esc(p.tagline)}</p>
    <p class="product-price">${formatPrice(p.price100)} <span>/ 100 мл</span></p>
  </div>
</article>`;
  }

  function renderProducts(container, list) {
    if (!container) return;
    container.innerHTML = list.map((p) => productCard(p)).join("");
    paintFavs();
    observeReveals(container);
  }

  /* ---------- dialogs ---------- */
  function unlockModal() {
    if (!document.querySelector("dialog[open]")) document.documentElement.classList.remove("modal-open");
  }

  function ensureDialogs() {
    if (!$("#product-dialog")) {
      const d = document.createElement("dialog");
      d.id = "product-dialog";
      d.className = "product-dialog modal";
      d.setAttribute("aria-label", "Карточка аромата");
      d.innerHTML = `<div class="modal-panel" id="product-panel"></div>`;
      document.body.appendChild(d);
      d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
      d.addEventListener("close", () => document.documentElement.classList.remove("modal-open"));
    }
    if (!$("#cart-dialog")) {
      const d = document.createElement("dialog");
      d.id = "cart-dialog";
      d.className = "drawer";
      d.setAttribute("aria-label", "Корзина");
      d.innerHTML = `
        <div class="drawer-panel">
          <header class="drawer-head">
            <div><p class="eyebrow">Ваш выбор</p><h2>Корзина</h2></div>
            <button class="icon-btn" type="button" data-close-dialog aria-label="Закрыть корзину"><svg class="icon"><use href="#i-close"/></svg></button>
          </header>
          <div class="drawer-body" id="cart-body"></div>
          <footer class="drawer-foot" id="cart-foot"></footer>
        </div>`;
      document.body.appendChild(d);
      d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
      d.addEventListener("close", () => document.documentElement.classList.remove("modal-open"));
    }
    if (!$("#search-dialog")) {
      const d = document.createElement("dialog");
      d.id = "search-dialog";
      d.className = "search-dialog modal";
      d.setAttribute("aria-label", "Поиск по коллекции");
      d.innerHTML = `
        <div class="search-panel">
          <div class="search-top">
            <svg class="icon"><use href="#i-search"/></svg>
            <input id="search-input" type="search" placeholder="Аромат, нота или коллекция" autocomplete="off" aria-label="Поиск по коллекции">
            <button class="icon-btn" type="button" data-close-dialog aria-label="Закрыть поиск"><svg class="icon"><use href="#i-close"/></svg></button>
          </div>
          <div class="search-results" id="search-results"></div>
        </div>`;
      document.body.appendChild(d);
      d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
      d.addEventListener("close", () => document.documentElement.classList.remove("modal-open"));
    }
    if (!$("#menu-dialog")) {
      const d = document.createElement("dialog");
      d.id = "menu-dialog";
      d.className = "menu-dialog";
      d.setAttribute("aria-label", "Меню");
      d.innerHTML = `
        <div class="menu-panel">
          <header class="drawer-head">
            <a class="brand" href="index.html"><span class="brand-main">После тебя</span><span class="brand-sub">Parfums de présence</span></a>
            <button class="icon-btn" type="button" data-close-dialog aria-label="Закрыть меню"><svg class="icon"><use href="#i-close"/></svg></button>
          </header>
          <nav class="menu-nav">
            <a href="collection.html">Коллекция <span>12</span></a>
            <a href="index.html#maison">Дом</a>
            <a href="index.html#notes">Ингредиенты</a>
            <a href="index.html#quiz">Подбор аромата</a>
            <a href="index.html#boutique">Бутик</a>
          </nav>
          <div class="menu-foot">
            <p>Санкт-Петербург<br>Большая Конюшенная, 9</p>
            <p>Ежедневно 11:00–21:00<br><a href="tel:+78121234567">+7 812 123-45-67</a></p>
          </div>
        </div>`;
      document.body.appendChild(d);
      d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
      d.addEventListener("close", () => document.documentElement.classList.remove("modal-open"));
    }
    if (!$("#checkout-dialog")) {
      const d = document.createElement("dialog");
      d.id = "checkout-dialog";
      d.className = "checkout-dialog modal";
      d.setAttribute("aria-label", "Оформление заказа");
      d.innerHTML = `<div class="checkout-panel" id="checkout-panel"></div>`;
      document.body.appendChild(d);
      d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
      d.addEventListener("close", () => document.documentElement.classList.remove("modal-open"));
    }
    $$("dialog").forEach((d) => {
      d.addEventListener("click", (e) => { if (e.target.closest("[data-close-dialog]")) d.close(); });
      d.addEventListener("close", () => document.documentElement.classList.remove("modal-open"));
    });
  }

  function show(dialog, focusEl) {
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add("modal-open");
    if (focusEl) setTimeout(() => focusEl.focus(), 40);
  }

  function openCart() {
    renderCart();
    const d = $("#cart-dialog");
    show(d);
  }

  function openSearch() {
    const d = $("#search-dialog");
    const input = $("#search-input");
    if (input) input.value = "";
    show(d, input);
    renderSearch("");
  }

  function openMenu() {
    show($("#menu-dialog"));
  }

  function renderCart() {
    const body = $("#cart-body"), foot = $("#cart-foot");
    if (!body || !foot) return;
    const items = getCart();
    if (!items.length) {
      body.innerHTML = `
        <div class="cart-empty">
          <p class="cart-empty-mark">ПТ</p>
          <h3>В корзине пока тихо</h3>
          <p>Начните с одного из двенадцати следов. Или закажите сет из пяти пробников, чтобы выбрать свой.</p>
          <a class="btn btn-outline" href="collection.html" data-close-dialog>Открыть коллекцию</a>
        </div>`;
      foot.innerHTML = "";
      return;
    }
    body.innerHTML = items.map((i) => {
      const p = byId(i.id);
      if (!p) return "";
      const vol = i.volume === 2 ? "Пробник 2 мл" : `${i.volume} мл`;
      return `
        <div class="cart-item">
          <div class="cart-thumb" style="--bg:${p.bottle.bg};--glow:${p.bottle.glow}">${p.photo ? `<img class="cart-photo" src="${p.photo}" alt="" style="object-position:${p.photoPos || "50% 50%"}">` : bottleSVG(p, "mini-bottle")}</div>
          <div class="cart-item-main">
            <div class="cart-item-top">
              <h3>${esc(p.name)}</h3>
              <button class="remove" type="button" data-remove="${i.key}" aria-label="Удалить ${esc(p.name)}">Удалить</button>
            </div>
            <p class="cart-item-meta">${esc(collectionOf(p).name)} · ${vol}</p>
            <div class="cart-item-bottom">
              <div class="qty" aria-label="Количество">
                <button type="button" data-qty="${i.key}" data-delta="-1" aria-label="Уменьшить количество"><svg class="icon"><use href="#i-minus"/></svg></button>
                <span>${i.qty}</span>
                <button type="button" data-qty="${i.key}" data-delta="1" aria-label="Увеличить количество"><svg class="icon"><use href="#i-plus"/></svg></button>
              </div>
              <p class="cart-price">${formatPrice(i.price * i.qty)}</p>
            </div>
          </div>
        </div>`;
    }).join("");
    const total = cartTotal();
    const samples = items.filter((i) => i.volume === 2).length;
    foot.innerHTML = `
      <div class="cart-line"><span>Доставка и фирменный футляр</span><span>Включено</span></div>
      <div class="cart-line cart-line-total"><span>Итого</span><span>${formatPrice(total)}</span></div>
      <p class="cart-note">${samples ? "Пробники уже в заказе." : "Добавьте два пробника — дом дарит их к каждому заказу."}</p>
      <button class="btn btn-solid btn-wide" type="button" id="checkout-open">Оформить заказ</button>`;
    const co = $("#checkout-open");
    if (co) co.addEventListener("click", openCheckout);
  }

  function openCheckout() {
    const panel = $("#checkout-panel");
    if (!panel) return;
    const items = getCart();
    if (!items.length) return;
    const total = cartTotal();
    panel.innerHTML = `
      <div class="checkout-head">
        <div><p class="eyebrow">Демо-заказ</p><h2>Оформление</h2></div>
        <button class="icon-btn" type="button" data-close-dialog aria-label="Закрыть"><svg class="icon"><use href="#i-close"/></svg></button>
      </div>
      <div class="checkout-grid">
        <form class="checkout-form" id="checkout-form" novalidate>
          <label>Имя и фамилия<input name="name" autocomplete="name" required placeholder="Анна Соколова"></label>
          <label>Телефон<input name="phone" type="tel" autocomplete="tel" required placeholder="+7 900 000-00-00"></label>
          <label>E-mail<input name="email" type="email" autocomplete="email" required placeholder="anna@example.com"></label>
          <label>Город<input name="city" autocomplete="address-level2" required placeholder="Санкт-Петербург"></label>
          <label class="full">Комментарий<textarea name="comment" rows="2" placeholder="Пожелания к заказу, дата, гравировка"></textarea></label>
          <label class="check full"><input type="checkbox" name="gift" checked> <span>Подарочная упаковка и два пробника</span></label>
          <p class="form-note full">Это демонстрационный сайт. Заказ не будет отправлен, оплата не подключена.</p>
          <button class="btn btn-solid btn-wide full" type="submit">Подтвердить заказ · ${formatPrice(total)}</button>
        </form>
        <aside class="checkout-summary">
          <p class="eyebrow">Состав</p>
          ${items.map((i) => { const p = byId(i.id); return p ? `<div class="checkout-row"><span>${esc(p.name)}${i.volume === 2 ? " · пробник" : " · " + i.volume + " мл"} × ${i.qty}</span><span>${formatPrice(i.price * i.qty)}</span></div>` : ""; }).join("")}
          <div class="checkout-row total"><span>Итого</span><span>${formatPrice(total)}</span></div>
          <p class="checkout-small">Доставка по России — 2–4 дня. Курьер в Санкт-Петербурге и Москве — на следующий день.</p>
        </aside>
      </div>`;
    const d = $("#checkout-dialog");
    show(d, $("#checkout-form input"));
    const form = $("#checkout-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const name = (new FormData(form).get("name") || "").trim().split(" ")[0] || "гость";
      panel.innerHTML = `
        <div class="checkout-success">
          <p class="eyebrow">Заказ принят</p>
          <p class="success-mark">ПТ</p>
          <h2>${esc(name)}, спасибо.</h2>
          <p>Мы соберём ваш заказ в фирменный футляр и отправим подтверждение. Это демонстрация — письмо не придёт, но аромат уже мысленно ваш.</p>
          <p class="success-num">Заказ № ПТ-${String(Math.floor(1000 + Math.random() * 9000))}</p>
          <a class="btn btn-solid" href="collection.html">Вернуться к коллекции</a>
        </div>`;
      write(CART_KEY, []);
      paintCounts();
      renderCart();
    });
  }

  function renderSearch(q) {
    const box = $("#search-results");
    if (!box) return;
    const query = q.trim().toLowerCase();
    let list = PRODUCTS;
    if (query) {
      list = PRODUCTS.filter((p) => {
        const c = collectionOf(p);
        const hay = [p.name, p.tagline, p.family, c.name, c.latin, p.notes.top.join(" "), p.notes.heart.join(" "), p.notes.base.join(" ")].join(" ").toLowerCase();
        return hay.indexOf(query) > -1;
      });
    }
    if (!list.length) {
      box.innerHTML = `<p class="search-empty">Ничего не найдено. Попробуйте «уд», «роза» или «тишина».</p>`;
      return;
    }
    box.innerHTML = list.slice(0, 6).map((p) => `
      <button class="search-result" type="button" data-open-product="${p.id}">
        <span class="search-dot" style="background:${p.bottle.glow}"></span>
        <span class="search-result-main"><strong>${esc(p.name)}</strong><small>${esc(collectionOf(p).name)} · ${esc(p.tagline)}</small></span>
        <span class="search-result-price">${formatPrice(p.price100)}</span>
      </button>`).join("");
  }

  function openProduct(id) {
    const p = byId(id);
    if (!p) return;
    const c = collectionOf(p);
    const panel = $("#product-panel");
    $("#product-dialog").setAttribute("aria-label", p.name + " — " + collectionOf(p).name);
    let volume = 100;
    const priceFor = () => volume === 50 ? p.price50 : p.price100;
    panel.innerHTML = `
      <button class="icon-btn modal-close" type="button" data-close-dialog aria-label="Закрыть"><svg class="icon"><use href="#i-close"/></svg></button>
      <div class="product-modal-grid">
        <div class="product-modal-visual" style="--bg:${p.bottle.bg};--glow:${p.bottle.glow}">
          <span class="modal-collection">${esc(c.roman)} · ${esc(c.name)}</span>
          ${p.photo ? `<img class="modal-photo" src="${p.photo}" alt="${esc(p.photoAlt || p.name)}" style="object-position:${p.photoPos || "50% 50%"}">` : bottleSVG(p, "modal-bottle")}
          <span class="modal-caption">${esc(p.name)} · Extrait de Parfum</span>
        </div>
        <div class="product-modal-copy">
          <p class="eyebrow">${esc(c.name)} · ${esc(p.family)}</p>
          <h2>${esc(p.name)}</h2>
          <p class="modal-tagline">${esc(p.tagline)}</p>
          <p class="modal-desc">${esc(p.desc)}</p>
          <div class="notes-grid">
            <div><span>Верх</span><p>${p.notes.top.map(esc).join("<br>")}</p></div>
            <div><span>Сердце</span><p>${p.notes.heart.map(esc).join("<br>")}</p></div>
            <div><span>База</span><p>${p.notes.base.map(esc).join("<br>")}</p></div>
          </div>
          <dl class="specs">
            <div><dt>Концентрация</dt><dd>Extrait de Parfum, 25%</dd></div>
            <div><dt>Стойкость</dt><dd>${esc(p.longevity)}</dd></div>
            <div><dt>Шлейф</dt><dd>${esc(p.sillage)}</dd></div>
            <div><dt>Год</dt><dd>${esc(p.year)}</dd></div>
          </dl>
          <div class="buy-block">
            <div class="volume-row" role="group" aria-label="Объём">
              <button type="button" class="volume-btn" data-volume="50">50 мл</button>
              <button type="button" class="volume-btn is-active" data-volume="100">100 мл</button>
            </div>
            <p class="modal-price" id="modal-price">${formatPrice(p.price100)}</p>
            <div class="buy-actions">
              <button class="btn btn-solid" type="button" id="modal-add">В корзину</button>
              <button class="btn btn-outline" type="button" id="modal-sample">Пробник 2 мл · ${formatPrice(window.SAMPLE_PRICE || 1500)}</button>
            </div>
            <p class="buy-note">Доставка и фирменный футляр включены. Два пробника в подарок.</p>
          </div>
          <button class="fav-inline" type="button" data-fav="${p.id}"><svg class="icon"><use href="#i-heart"/></svg> <span>В избранное</span></button>
        </div>
      </div>`;
    show($("#product-dialog"));
    paintFavs();
    $$(".volume-btn", panel).forEach((btn) => btn.addEventListener("click", () => {
      volume = Number(btn.dataset.volume);
      $$(".volume-btn", panel).forEach((b) => b.classList.toggle("is-active", b === btn));
      $("#modal-price").textContent = formatPrice(priceFor());
    }));
    $("#modal-add").addEventListener("click", () => { $("#product-dialog").close(); addToCart(p.id, volume, 1); });
    $("#modal-sample").addEventListener("click", () => { $("#product-dialog").close(); addToCart(p.id, 2, 1); });
  }

  function toast(message) {
    let box = $("#toast");
    if (!box) { box = document.createElement("div"); box.id = "toast"; box.className = "toast"; box.setAttribute("role", "status"); document.body.appendChild(box); }
    box.textContent = message;
    box.classList.add("is-on");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => box.classList.remove("is-on"), 2800);
  }

  /* ---------- reveal ---------- */
  let observer = null;
  function observeReveals(root) {
    if (!("IntersectionObserver" in window)) { $$(".reveal", root || document).forEach((el) => el.classList.add("in")); return; }
    if (!observer) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); observer.unobserve(en.target); } });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    $$(".reveal:not(.in)", root || document).forEach((el, i) => {
      el.style.setProperty("--d", (i % 6) * 70 + "ms");
      observer.observe(el);
    });
  }

  function initHeader() {
    const header = $("#site-header");
    const onScroll = () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 24);
      header.classList.toggle("is-solid", window.scrollY > window.innerHeight * 0.6);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    $$("[data-open-cart]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); openCart(); }));
    $$("[data-open-search]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); openSearch(); }));
    $$("[data-open-menu]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); openMenu(); }));
    $$("[data-open-quiz]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); const q = $("#quiz"); if (q) q.scrollIntoView({ behavior: "smooth" }); }));

    const searchInput = $("#search-input");
    if (searchInput) searchInput.addEventListener("input", () => renderSearch(searchInput.value));

    document.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-product]");
      if (openBtn) {
        e.preventDefault();
        const host = openBtn.closest("dialog");
        if (host && host.id === "search-dialog") host.close();
        openProduct(openBtn.dataset.openProduct);
        return;
      }
      const favBtn = e.target.closest("[data-fav]");
      if (favBtn) { e.preventDefault(); toggleFav(favBtn.dataset.fav); return; }
      const qtyBtn = e.target.closest("[data-qty]");
      if (qtyBtn) { e.preventDefault(); setQty(qtyBtn.dataset.qty, Number(qtyBtn.dataset.delta)); return; }
      const rm = e.target.closest("[data-remove]");
      if (rm) { e.preventDefault(); removeItem(rm.dataset.remove); return; }
      if (e.target.closest("[data-close-dialog]")) { const d = e.target.closest("dialog"); if (d) d.close(); }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { $$("dialog[open]").forEach((d) => d.close()); }
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); openSearch(); }
    });

    paintCounts();
    paintFavs();
  }

  function initBottles() {
    $$("[data-bottle]").forEach((el) => {
      if (el.querySelector("svg")) return;
      const p = byId(el.dataset.bottle);
      if (p) el.innerHTML = bottleSVG(p, el.dataset.bottleClass || "");
    });
  }

  function initCommon() {
    ensureDialogs();
    initHeader();
    initBottles();
    observeReveals();
    const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
  }

  window.PT = {
    $, $$, esc, formatPrice, byId, collectionOf, notesLine, bottleSVG, productCard, renderProducts,
    openProduct, openCart, openSearch, openMenu, addToCart, toggleFav, isFav, getFavs, getCart,
    toast, observeReveals, initCommon, paintFavs, paintCounts, cartTotal, cartQty
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initCommon);
  else initCommon();
})();
