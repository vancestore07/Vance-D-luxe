/* ============================================================
   Vance D'Luxe — lógica de la página
   (catálogo, filtros, modal de producto, carrito)
   ============================================================ */
(function () {
  "use strict";

  var CFG = window.VANCE_CONFIG;
  var PRODUCTS = window.VANCE_PRODUCTS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var fmt = new Intl.NumberFormat("es-CO", { style: "currency", currency: CFG.currency, maximumFractionDigits: 0 });
  var money = function (n) { return n == null ? null : fmt.format(n); };
  var sizeById = function (id) { return CFG.sizes.filter(function (s) { return s.id === id; })[0]; };
  var productById = function (id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  /* ---------- Estado ---------- */
  var state = { cat: "todos", brand: "todas", q: "", sort: "destacados" };
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem("vance_cart") || "[]").filter(function (l) { return productById(l.id) && sizeById(l.size); }); } catch (e) { cart = []; }
  var saveCart = function () { try { localStorage.setItem("vance_cart", JSON.stringify(cart)); } catch (e) {} };

  /* ---------- Utilidades de interfaz ---------- */
  // Abrir / cerrar ventanas (modal, carrito, avisos) sin saltos:
  //  - se compensa el ancho de la barra de scroll al bloquear la página
  //  - el foco se devuelve sin mover el scroll
  //  - el tiempo de cierre coincide con la animación
  var CLOSE_MS = 480;
  var isOpen = function (o) { return !o.hidden && !o._closing; };
  function lockScroll() {
    if (document.body.classList.contains("no-scroll")) return;
    document.body.classList.add("no-scroll");
  }
  function unlockScroll() {
    if ($$(".overlay").some(isOpen)) return;
    document.body.classList.remove("no-scroll");
  }
  function openOverlay(el, focusSel) {
    clearTimeout(el._t); el._closing = false;
    var act = document.activeElement, host = act && act.closest ? act.closest(".overlay") : null;
    el._ret = host && host._ret ? host._ret : act;
    lockScroll();
    el.hidden = false;
    void el.offsetWidth; // fuerza el primer cuadro para que la animación arranque suave
    requestAnimationFrame(function () { el.classList.add("is-open"); });
    var f = focusSel && $(focusSel, el);
    if (f) setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) {} }, 80);
  }
  function closeOverlay(el) {
    if (el.hidden || el._closing) return;
    el._closing = true;
    el.classList.remove("is-open");
    el._t = setTimeout(function () {
      el.hidden = true; el._closing = false;
      unlockScroll();
    }, CLOSE_MS);
    var r = el._ret; el._ret = null;
    if (r && r.focus && document.body.contains(r) && !r.closest(".overlay")) { try { r.focus({ preventScroll: true }); } catch (e) {} }
  }
  var toastT;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("is-show");
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("is-show"); }, 2600);
  }

  /* ---------- Cabecera ---------- */
  var header = $(".site-header");

  // Mensajes rotativos de la barra superior
  (function () {
    var msgs = $$(".announce__msg"), i = 0;
    if (msgs.length < 2) return;
    setInterval(function () {
      msgs[i].classList.remove("is-active");
      i = (i + 1) % msgs.length;
      msgs[i].classList.add("is-active");
    }, 3800);
  })();

  // Menú de categorías
  function renderCatNav() {
    var html = CFG.categories.map(function (c) {
      return '<li><button data-cat="' + c.id + '" class="' + (state.cat === c.id ? "is-active" : "") + '">' + esc(c.label) + "</button></li>";
    }).join("");
    html += '<li><a href="#formatos">Decants</a></li><li><a href="#nosotros">La casa</a></li>';
    $("#catNav").innerHTML = html;
  }
  function setCategory(id, scroll) {
    state.cat = id; renderCatNav(); renderGrid();
    if (scroll) $("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("#catNav").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-cat]"); if (b) setCategory(b.dataset.cat, true);
  });
  $$(".footer [data-cat]").forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); setCategory(a.dataset.cat, true); });
  });
  $("#searchBtn").addEventListener("click", function () {
    $("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(function () { $("#searchInput").focus(); }, 500);
  });

  /* ---------- Catálogo ---------- */
  var brands = PRODUCTS.map(function (p) { return p.brand; }).filter(function (b, i, a) { return a.indexOf(b) === i; }).sort();
  function renderBrandChips() {
    $("#brandChips").innerHTML = ["todas"].concat(brands).map(function (b) {
      return '<button class="chip ' + (state.brand === b ? "is-active" : "") + '" data-brand="' + esc(b) + '">' + (b === "todas" ? "Todas las marcas" : esc(b)) + "</button>";
    }).join("");
  }
  $("#brandChips").addEventListener("click", function (e) {
    var b = e.target.closest("[data-brand]"); if (!b) return;
    state.brand = b.dataset.brand; renderBrandChips(); renderGrid();
  });
  $("#searchInput").addEventListener("input", function (e) { state.q = e.target.value.trim().toLowerCase(); renderGrid(); });
  $("#sortSelect").addEventListener("change", function (e) { state.sort = e.target.value; renderGrid(); });
  $("#clearFilters").addEventListener("click", function () {
    state = { cat: "todos", brand: "todas", q: "", sort: "destacados" };
    $("#searchInput").value = ""; $("#sortSelect").value = "destacados";
    renderCatNav(); renderBrandChips(); renderGrid();
  });

  function minPrice(p) {
    var v = Object.keys(p.prices).map(function (k) { return p.prices[k]; }).filter(function (x) { return x != null; });
    return v.length ? Math.min.apply(null, v) : null;
  }

  function cardHTML(p, i) {
    var fp = p.prices.full;
    var price = fp != null ? "<small>Frasco " + esc(p.fullSize) + "</small> · <strong>" + money(fp) + "</strong>" : "<small>Precio por definir</small>";
    var chips = CFG.sizes.map(function (s) { return "<span>" + esc(s.short) + "</span>"; }).join("");
    return '<button class="card" data-id="' + p.id + '" style="animation-delay:' + (i * 70) + 'ms" aria-label="Ver ' + esc(p.name) + '">' +
      '<div class="card__media">' +
      (p.badge ? '<span class="card__badge">' + esc(p.badge) + "</span>" : "") +
      '<img src="' + p.image + '" alt="' + esc(p.brand + " " + p.name) + '" loading="lazy">' +
      '<span class="card__quick">Elegir formato</span></div>' +
      '<div class="card__info"><p class="card__brand">' + esc(p.brand) + "</p>" +
      '<h3 class="card__name">' + esc(p.name) + "</h3>" +
      '<div class="card__sizes">' + chips + "</div>" +
      '<p class="card__price">' + price + "</p></div></button>";
  }

  function filtered() {
    var list = PRODUCTS.filter(function (p) {
      if (state.cat !== "todos" && p.tags.indexOf(state.cat) === -1) return false;
      if (state.brand !== "todas" && p.brand !== state.brand) return false;
      if (state.q && (p.name + " " + p.brand + " " + p.family + " " + p.notes.join(" ")).toLowerCase().indexOf(state.q) === -1) return false;
      return true;
    });
    if (state.sort === "nombre") list.sort(function (a, b) { return a.name.localeCompare(b.name, "es"); });
    if (state.sort === "marca") list.sort(function (a, b) { return a.brand.localeCompare(b.brand, "es") || a.name.localeCompare(b.name, "es"); });
    return list;
  }

  function renderGrid() {
    var list = filtered();
    $("#grid").innerHTML = list.map(cardHTML).join("");
    $("#empty").hidden = list.length > 0;
    $("#resultCount").textContent = list.length + (list.length === 1 ? " perfume" : " perfumes");
  }
  $("#grid").addEventListener("click", function (e) {
    var c = e.target.closest(".card"); if (c) openProduct(c.dataset.id);
  });

  /* ---------- Hero (carrusel) ---------- */
  (function () {
    var slides = $("#heroSlides"), dots = $("#heroDots"), cap = $("#heroCaption"), cur = 0, timer;
    slides.innerHTML = PRODUCTS.map(function (p, i) {
      return '<div class="hero__slide' + (i === 0 ? " is-active" : "") + '" data-id="' + p.id + '"><img src="' + p.image + '" alt="' + esc(p.brand + " " + p.name) + '"></div>';
    }).join("");
    dots.innerHTML = PRODUCTS.map(function (p, i) {
      return '<button role="tab" aria-label="' + esc(p.name) + '" class="' + (i === 0 ? "is-active" : "") + '" data-i="' + i + '"></button>';
    }).join("");
    function show(i) {
      cur = (i + PRODUCTS.length) % PRODUCTS.length;
      $$(".hero__slide", slides).forEach(function (s, k) { s.classList.toggle("is-active", k === cur); });
      $$("button", dots).forEach(function (d, k) { d.classList.toggle("is-active", k === cur); });
      cap.innerHTML = "<b>" + esc(PRODUCTS[cur].brand) + "</b> " + esc(PRODUCTS[cur].name);
    }
    function auto() { clearInterval(timer); timer = setInterval(function () { show(cur + 1); }, 4500); }
    dots.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { show(+b.dataset.i); auto(); } });
    slides.addEventListener("click", function (e) { var s = e.target.closest(".hero__slide"); if (s) openProduct(s.dataset.id); });
    cap.addEventListener("click", function () { openProduct(PRODUCTS[cur].id); });
    cap.style.cursor = "pointer";
    show(0); auto();
  })();

  /* ---------- Modal de producto ---------- */
  var pm = { product: null, size: "d5", qty: 1 };
  function sizeNode(p, s) {
    var price = p.prices[s.id];
    return '<button class="size ' + (pm.size === s.id ? "is-active" : "") + '" data-size="' + s.id + '" role="radio" aria-checked="' + (pm.size === s.id) + '">' +
      '<span class="size__label">' + esc(s.id === "full" ? "Frasco " + p.fullSize : s.short) + "</span>" +
      '<span class="size__hint">' + esc(s.id === "full" ? "Frasco original" : "Decant · " + s.hint.toLowerCase()) + "</span>" +
      '<span class="size__price ' + (price == null ? "is-tbd" : "") + '">' + (price == null ? "Precio por definir" : money(price)) + "</span></button>";
  }
  function renderModalBody() {
    var p = pm.product, price = p.prices[pm.size];
    var total = price == null ? "Por definir" : money(price * pm.qty);
    $("#pmBody").innerHTML =
      '<p class="pm__brand">' + esc(p.brand) + "</p>" +
      '<h2 class="pm__name" id="pmName">' + esc(p.name) + "</h2>" +
      '<p class="pm__conc">' + esc(p.concentration) + " · " + esc(p.family) + "</p>" +
      '<p class="pm__desc">' + esc(p.description) + "</p>" +
      '<div class="pm__notes">' + p.notes.map(function (n) { return "<span>" + esc(n) + "</span>"; }).join("") + "</div>" +
      '<div><p class="pm__label">Elige tu formato</p><div class="sizes" role="radiogroup" aria-label="Formato">' +
      CFG.sizes.map(function (s) { return sizeNode(p, s); }).join("") + "</div></div>" +
      '<div class="buyrow"><div class="qty"><button data-q="-1" aria-label="Menos">−</button><span id="pmQty">' + pm.qty + '</span><button data-q="1" aria-label="Más">+</button></div>' +
      '<button class="btn btn--dark" id="pmAdd">Agregar al carrito</button></div>' +
      '<p class="pm__total">Total: <b>' + total + "</b></p>";
  }
  function openProduct(id, size) {
    var p = productById(id); if (!p) return;
    var firstPriced = CFG.sizes.filter(function (z) { return p.prices[z.id] != null; })[0];
    pm = { product: p, size: size || (firstPriced ? firstPriced.id : "d5"), qty: 1 };
    $("#pmMedia").innerHTML = (p.badge ? '<span class="card__badge">' + esc(p.badge) + "</span>" : "") + '<img src="' + p.image + '" alt="' + esc(p.brand + " " + p.name) + '">';
    renderModalBody();
    openOverlay($("#productOverlay"), "#productClose");
  }
  $("#pmBody").addEventListener("click", function (e) {
    var s = e.target.closest("[data-size]"), q = e.target.closest("[data-q]");
    if (s) { pm.size = s.dataset.size; renderModalBody(); }
    else if (q) { pm.qty = Math.min(20, Math.max(1, pm.qty + (+q.dataset.q))); renderModalBody(); }
    else if (e.target.closest("#pmAdd")) {
      addToCart(pm.product.id, pm.size, pm.qty);
      closeOverlay($("#productOverlay"));
      setTimeout(openCart, 160);
    }
  });
  $("#productClose").addEventListener("click", function () { closeOverlay($("#productOverlay")); });
  $("#productOverlay").addEventListener("mousedown", function (e) { if (e.target === this) closeOverlay(this); });

  /* ---------- Carrito ---------- */
  function addToCart(id, size, qty) {
    var l = cart.filter(function (x) { return x.id === id && x.size === size; })[0];
    if (l) l.qty = Math.min(20, l.qty + qty); else cart.push({ id: id, size: size, qty: qty });
    saveCart(); renderCart();
    var c = $("#cartCount"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
  }
  function renderCart() {
    var count = cart.reduce(function (a, l) { return a + l.qty; }, 0);
    var badge = $("#cartCount"); badge.textContent = count; badge.hidden = count === 0;

    var items = $("#cartItems"), foot = $("#cartFoot");
    if (!cart.length) {
      items.innerHTML = '<div class="drawer__empty"><p>Tu carrito está vacío.</p><button class="btn btn--ghost" id="cartBrowse">Explorar perfumes</button></div>';
      foot.innerHTML = ""; foot.hidden = true; return;
    }
    foot.hidden = false;
    var tbd = false, sum = 0;
    items.innerHTML = cart.map(function (l, i) {
      var p = productById(l.id), s = sizeById(l.size), pr = p.prices[l.size];
      if (pr == null) tbd = true; else sum += pr * l.qty;
      return '<div class="line" style="--i:' + i + '"><div class="line__img"><img src="' + p.image + '" alt=""></div><div>' +
        '<p class="line__brand">' + esc(p.brand) + '</p><p class="line__name">' + esc(p.name) + "</p>" +
        '<p class="line__size">' + esc(l.size === "full" ? "Frasco " + p.fullSize : s.label) + "</p>" +
        '<div class="line__ctrl"><div class="qty"><button data-i="' + i + '" data-d="-1" aria-label="Menos">−</button><span>' + l.qty + '</span><button data-i="' + i + '" data-d="1" aria-label="Más">+</button></div>' +
        '<button class="line__rm" data-rm="' + i + '">Quitar</button></div></div>' +
        '<p class="line__price ' + (pr == null ? "is-tbd" : "") + '">' + (pr == null ? "Por definir" : money(pr * l.qty)) + "</p></div>";
    }).join("");
    foot.innerHTML =
      '<div class="subtotal"><span>Subtotal</span><b>' + (tbd ? (sum ? money(sum) + " + por definir" : "Por definir") : money(sum)) + "</b></div>" +
      '<p class="drawer__note">Envíos a todo Colombia. El costo de envío se confirma al finalizar el pedido.</p>' +
      '<button class="btn btn--dark btn--block" id="checkoutBtn">Finalizar pedido</button>';
  }
  function openCart() {
    var box = $("#cartItems"); box.classList.add("enter");
    setTimeout(function () { box.classList.remove("enter"); }, 900);
    openOverlay($("#cartOverlay"), "#cartClose");
  }
  $("#cartBtn").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", function () { closeOverlay($("#cartOverlay")); });
  $("#cartOverlay").addEventListener("mousedown", function (e) { if (e.target === this) closeOverlay(this); });
  $("#cartItems").addEventListener("click", function (e) {
    var d = e.target.closest("[data-d]"), rm = e.target.closest("[data-rm]");
    if (d) { var l = cart[+d.dataset.i]; l.qty += +d.dataset.d; if (l.qty < 1) cart.splice(+d.dataset.i, 1); if (l && l.qty > 20) l.qty = 20; saveCart(); renderCart(); }
    else if (rm) { cart.splice(+rm.dataset.rm, 1); saveCart(); renderCart(); }
    else if (e.target.closest("#cartBrowse")) { closeOverlay($("#cartOverlay")); setTimeout(function () { $("#catalogo").scrollIntoView({ behavior: "smooth" }); }, 400); }
  });
  $("#cartFoot").addEventListener("click", function (e) {
    if (!e.target.closest("#checkoutBtn")) return;
    var num = (CFG.whatsappNumber || "").replace(/\D/g, "");
    if (!num) { openOverlay($("#noticeOverlay"), "#noticeClose"); return; }
    var lines = cart.map(function (l) {
      var p = productById(l.id), s = sizeById(l.size), pr = p.prices[l.size];
      return "• " + l.qty + " x " + p.brand + " " + p.name + " (" + (l.size === "full" ? "Frasco " + p.fullSize : s.label) + ")" + (pr != null ? " — " + money(pr * l.qty) : "");
    });
    var msg = "Hola, quiero hacer este pedido en " + CFG.brandName + ":\n" + lines.join("\n");
    window.open("https://wa.me/" + num + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });
  // Enlaces directos a WhatsApp (flotante y pie de página)
  (function () {
    var n = (CFG.whatsappNumber || "").replace(/\D/g, "");
    var url = n ? "https://wa.me/" + n + "?text=" + encodeURIComponent("Hola, quiero información sobre los perfumes de " + CFG.brandName) : "";
    ["waFloat", "footWa"].forEach(function (id) {
      var el = document.getElementById(id); if (!el) return;
      if (url) el.href = url; else el.hidden = true;
    });
  })();
  $("#noticeClose").addEventListener("click", function () { closeOverlay($("#noticeOverlay")); });
  $("#noticeOverlay").addEventListener("mousedown", function (e) { if (e.target === this) closeOverlay(this); });

  // Esc cierra el overlay superior
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var open = $$(".overlay").filter(isOpen);
    if (open.length) closeOverlay(open[open.length - 1]);
  });

  /* ---------- Detalle de formatos (decants) ---------- */
  function openFormat(id) {
    var sz = sizeById(id); if (!sz) return;
    var ico = $('.format[data-size="' + id + '"] .format__ico');
    $("#fmArt").innerHTML = (ico ? ico.outerHTML : "") + "<b>" + esc(id === "full" ? "100 ml" : sz.short) + "</b><span>" + esc(sz.tag) + "</span>";
    var rows = PRODUCTS.map(function (p) {
      var pr = p.prices[id];
      return '<button class="fm__row" data-pid="' + p.id + '"><span class="fm__thumb"><img src="' + p.image + '" alt=""></span>' +
        "<span><small>" + esc(p.brand) + "</small><strong>" + esc(p.name) + "</strong></span>" +
        '<span class="fm__price ' + (pr == null ? "is-tbd" : "") + '">' + (pr == null ? "Precio por definir" : money(pr)) + "</span></button>";
    }).join("");
    $("#fmBody").innerHTML =
      '<p class="pm__brand">Formato</p><h2 class="pm__name" id="fmTitle">' + esc(sz.title) + "</h2>" +
      '<p class="pm__desc">' + esc(sz.text) + "</p>" +
      '<div class="fm__stats"><div class="fm__stat"><small>Rinde</small><b>' + esc(sz.sprays) + '</b></div><div class="fm__stat"><small>Duración</small><b>' + esc(sz.uses) + '</b></div><div class="fm__stat"><small>Ideal para</small><b>' + esc(sz.ideal) + "</b></div></div>" +
      '<div><p class="pm__label">Elige el perfume en este formato</p><div class="fm__list">' + rows + "</div></div>" +
      '<p class="pm__total">Rocíos y usos aproximados (≈ 3 rocíos por uso).</p>';
    openOverlay($("#formatOverlay"), "#formatClose");
    $("#formatOverlay")._fmt = id;
  }
  $$(".format[data-size]").forEach(function (b) { b.addEventListener("click", function () { openFormat(b.dataset.size); }); });
  $("#fmBody").addEventListener("click", function (e) {
    var r = e.target.closest("[data-pid]"); if (!r) return;
    var size = $("#formatOverlay")._fmt;
    closeOverlay($("#formatOverlay"));
    setTimeout(function () { openProduct(r.dataset.pid, size); }, 400);
  });
  $("#formatClose").addEventListener("click", function () { closeOverlay($("#formatOverlay")); });
  $("#formatOverlay").addEventListener("mousedown", function (e) { if (e.target === this) closeOverlay(this); });

  /* ---------- Redes sociales ---------- */
  (function () {
    var S = CFG.social || {}, out = "";
    var ig = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg>';
    var tk = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.3 2.3 1.7 3.8 4 4v3.1c-1.5 0-2.9-.4-4-1.2v6.2a5.9 5.9 0 1 1-5.9-5.9c.3 0 .6 0 .9.1v3.2a2.8 2.8 0 1 0 1.9 2.6V3h3.1Z"/></svg>';
    var clean = function (u) { return String(u || "").replace(/^@/, "").trim(); };
    if (clean(S.instagram)) out += '<a class="social" href="https://www.instagram.com/' + encodeURIComponent(clean(S.instagram)) + '" target="_blank" rel="noopener">' + ig + "<span>@" + esc(clean(S.instagram)) + "</span></a>";
    if (clean(S.tiktok)) out += '<a class="social" href="https://www.tiktok.com/@' + encodeURIComponent(clean(S.tiktok)) + '" target="_blank" rel="noopener">' + tk + "<span>@" + esc(clean(S.tiktok)) + "</span></a>";
    var box = $("#socials"); if (box) { if (out) box.innerHTML = out; else box.closest(".footer__col").hidden = true; }
  })();

  /* ---------- Animación de entrada ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (en) {
    en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("is-in"); io.unobserve(x.target); } });
  }, { threshold: .12 }) : null;
  $$(".reveal").forEach(function (el, i) { if (io) { el.style.transitionDelay = (i % 4) * 90 + "ms"; io.observe(el); } else el.classList.add("is-in"); });

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Inicio ---------- */
  renderCatNav(); renderBrandChips(); renderGrid(); renderCart();
})();
