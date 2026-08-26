/* ==========================================================================
   VERTICAL EXPRESSION — script.js
   ==========================================================================
   CONFIGURACIÓN RÁPIDA
   Edita estos valores con tus datos reales antes de publicar el sitio.
   ========================================================================== */
const CONFIG = {
  // Número de WhatsApp en formato internacional, SOLO dígitos (sin +, espacios ni guiones)
  // Ejemplo Colombia: código país 57 + número de 10 dígitos
  whatsappNumber: "573000000000",

  // Texto de dirección física, se muestra en la tarjeta de contacto
  addressText: "Calle 100 # 15-20, Bogotá, Colombia",

  // Mensaje por defecto al hacer clic en "Escríbenos directo"
  defaultMessage: "Hola Vertical Expression, quiero información sobre sus servicios.",
};

/* ---- Catálogo de productos personalizados ---- */
const PRODUCTS = [
  {
    id: "camisetas",
    name: "Camisetas personalizadas",
    desc: "Estampado o bordado con tu logo, en los colores de tu marca.",
    price: "Desde $18.000 / unidad",
    icon: `<path d="M16 4l6 4-3 5-3-2v23H16V11l-3 2-3-5 6-4a6 6 0 006 0z"/>`
  },
  {
    id: "tazas",
    name: "Tazas y termos",
    desc: "Ideales para regalos corporativos y kits de bienvenida.",
    price: "Desde $14.000 / unidad",
    icon: `<path d="M8 10h18v14a6 6 0 01-6 6H14a6 6 0 01-6-6V10z"/><path d="M26 14h4a4 4 0 010 8h-4"/>`
  },
  {
    id: "libretas",
    name: "Libretas y agendas",
    desc: "Portada personalizada, papel de calidad, tamaño a elección.",
    price: "Desde $12.500 / unidad",
    icon: `<rect x="8" y="6" width="24" height="30" rx="2"/><path d="M14 6v30"/>`
  },
  {
    id: "bolsas",
    name: "Bolsas ecológicas",
    desc: "Tela o material reciclado, impresas con tu identidad visual.",
    price: "Desde $9.000 / unidad",
    icon: `<path d="M10 14h20l-2 22H12z"/><path d="M14 14v-4a6 6 0 0112 0v4"/>`
  },
  {
    id: "gorras",
    name: "Gorras bordadas",
    desc: "Bordado de alta densidad, varios colores de tela.",
    price: "Desde $22.000 / unidad",
    icon: `<path d="M6 24a14 14 0 0128 0z"/><path d="M4 24h30a4 4 0 004-4"/>`
  },
  {
    id: "kits",
    name: "Kits de bienvenida",
    desc: "Combo armado para nuevos empleados o eventos: elige piezas.",
    price: "Cotización a medida",
    icon: `<rect x="6" y="14" width="28" height="20" rx="2"/><path d="M6 20h28M20 14v20"/><path d="M14 14v-2a6 6 0 0112 0v2"/>`
  },
  {
    id: "pop",
    name: "Señalética & display POP",
    desc: "Exhibidores, señalización interna y material de punto de venta.",
    price: "Cotización a medida",
    icon: `<rect x="8" y="8" width="24" height="16" rx="1"/><path d="M14 30h12M20 24v6"/>`
  },
  {
    id: "empaques",
    name: "Empaques personalizados",
    desc: "Cajas, etiquetas y bolsas de producto con tu marca aplicada.",
    price: "Cotización a medida",
    icon: `<path d="M6 14l14-6 14 6-14 6z"/><path d="M6 14v14l14 6 14-6V14"/><path d="M20 20v14"/>`
  },
];

/* ---- Proyectos de muestra (reemplaza por tus casos reales) ---- */
const PROJECTS = [
  { tag: "Branding", title: "Identidad — Café Altura", gradient: ["#D8FF4F", "#1A1030"] },
  { tag: "Campaña", title: "Lanzamiento — Rueda Urbana", gradient: ["#FF5D73", "#1A1030"] },
  { tag: "Producto", title: "Merch corporativo — Norteño S.A.", gradient: ["#F6F2E9", "#251A44"] },
  { tag: "Empaques", title: "Línea de empaque — Terra Natural", gradient: ["#D8FF4F", "#FF5D73"] },
  { tag: "Exteriores", title: "Valla & POP — Banco Vértice", gradient: ["#251A44", "#D8FF4F"] },
  { tag: "Evento", title: "Kit de feria — ExpoIndustria", gradient: ["#FF5D73", "#F6F2E9"] },
];

/* ==========================================================================
   Utilidades WhatsApp
   ========================================================================== */
function waLink(message){
  const base = `https://wa.me/${CONFIG.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/* ==========================================================================
   Init
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  renderProducts();
  renderGallery();
  initBlinds();
  initHeaderScroll();
  initRail();
  initNavToggle();
  initReveal();
  initQuoteCart();
  initContactForm();
  initBulkCta();
  initToTop();
  document.getElementById("year").textContent = new Date().getFullYear();
});

function applyConfig(){
  const formatted = "+" + CONFIG.whatsappNumber.replace(/(\d{2})(\d{3})(\d{3})(\d{4})/, "$1 $2 $3 $4");
  document.getElementById("whatsappNumberLabel").textContent = formatted;
  document.getElementById("whatsappDirect").href = waLink(CONFIG.defaultMessage);
  document.getElementById("footerWhatsapp").href = waLink(CONFIG.defaultMessage);
  document.getElementById("addressLabel").textContent = CONFIG.addressText;
}

/* ==========================================================================
   Intro blinds
   ========================================================================== */
function initBlinds(){
  const blinds = document.getElementById("blinds");
  document.body.style.overflow = "hidden";
  setTimeout(() => {
    blinds.style.display = "none";
    document.body.style.overflow = "";
  }, 950);
}

/* ==========================================================================
   Header hide-on-scroll
   ========================================================================== */
function initHeaderScroll(){
  const header = document.getElementById("siteHeader");
  let lastY = window.scrollY;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (y > lastY && y > 140) header.classList.add("is-hidden");
    else header.classList.remove("is-hidden");
    lastY = y;
  }, { passive: true });
}

/* ==========================================================================
   Vertical rail: active section + scroll progress
   ========================================================================== */
function initRail(){
  const sections = ["inicio","que-hacemos","productos","proyectos","contacto"]
    .map(id => document.getElementById(id)).filter(Boolean);
  const railLinks = document.querySelectorAll("[data-rail]");
  const progress = document.getElementById("railProgress");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        railLinks.forEach(l => l.classList.remove("is-active"));
        const active = document.querySelector(`[data-rail][href="#${entry.target.id}"]`);
        if (active) active.classList.add("is-active");
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => observer.observe(s));

  window.addEventListener("scroll", () => {
    const doc = document.documentElement;
    const pct = (doc.scrollTop) / (doc.scrollHeight - doc.clientHeight) * 100;
    progress.style.height = Math.min(100, Math.max(0, pct)) + "%";
  }, { passive: true });
}

/* ==========================================================================
   Mobile nav toggle
   ========================================================================== */
function initNavToggle(){
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}

/* ==========================================================================
   Reveal on scroll
   ========================================================================== */
function initReveal(){
  const items = document.querySelectorAll("[data-reveal]");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(el => observer.observe(el));
}

/* ==========================================================================
   Products render
   ========================================================================== */
function renderProducts(){
  const grid = document.getElementById("productGrid");
  grid.innerHTML = PRODUCTS.map(p => `
    <div class="product-card">
      <div class="product-card__art" style="background:${cardBackground(p.id)}">
        <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p.icon}</svg>
      </div>
      <div class="product-card__body">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-card__foot">
          <span class="product-card__price">${p.price}</span>
          <button class="product-card__add" data-id="${p.id}" data-name="${p.name}">Agregar</button>
        </div>
      </div>
    </div>
  `).join("");

  grid.querySelectorAll(".product-card__add").forEach(btn => {
    btn.addEventListener("click", () => {
      addToCart(btn.dataset.id, btn.dataset.name);
      btn.textContent = "Agregado ✓";
      btn.classList.add("is-added");
      setTimeout(() => { btn.textContent = "Agregar"; btn.classList.remove("is-added"); }, 1400);
    });
  });
}

function cardBackground(seed){
  const palettes = [
    "linear-gradient(135deg, #ECE4D3, #D8FF4F33)",
    "linear-gradient(135deg, #ECE4D3, #FF5D7333)",
    "linear-gradient(135deg, #F6F2E9, #ECE4D3)",
  ];
  let hash = 0;
  for (const ch of seed) hash += ch.charCodeAt(0);
  return palettes[hash % palettes.length];
}

/* ==========================================================================
   Gallery render (placeholder art — swap for real photos, see README)
   ========================================================================== */
function renderGallery(){
  const grid = document.getElementById("galleryGrid");
  grid.innerHTML = PROJECTS.map(p => `
    <div class="gallery-card">
      <div class="gallery-card__pattern" style="background:linear-gradient(155deg, ${p.gradient[0]}, ${p.gradient[1]});"></div>
      <div class="gallery-card__overlay">
        <span>${p.tag}</span>
        <h3>${p.title}</h3>
      </div>
    </div>
  `).join("");
}

/* ==========================================================================
   Quote cart (pedido / cotización vía WhatsApp)
   ========================================================================== */
let cart = [];

function addToCart(id, name){
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, name, qty: 1 });
  renderCart();
  const panel = document.getElementById("quoteCart");
  panel.classList.add("is-open");
  clearTimeout(panel._closeTimer);
  panel._closeTimer = setTimeout(() => panel.classList.remove("is-open"), 3200);
}

function renderCart(){
  const list = document.getElementById("quoteCartList");
  const empty = document.getElementById("quoteCartEmpty");
  const count = document.getElementById("quoteCartCount");
  const total = cart.reduce((n, i) => n + i.qty, 0);
  count.textContent = total;

  if (cart.length === 0){
    list.innerHTML = "";
    empty.style.display = "block";
  } else {
    empty.style.display = "none";
    list.innerHTML = cart.map(item => `
      <li>
        <span>${item.name} × ${item.qty}</span>
        <button data-remove="${item.id}" aria-label="Quitar ${item.name}">Quitar</button>
      </li>
    `).join("");
    list.querySelectorAll("[data-remove]").forEach(btn => {
      btn.addEventListener("click", () => {
        cart = cart.filter(i => i.id !== btn.dataset.remove);
        renderCart();
      });
    });
  }
}

function initQuoteCart(){
  const toggle = document.getElementById("quoteCartToggle");
  const panel = document.getElementById("quoteCart");
  toggle.addEventListener("click", () => {
    panel.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(panel.classList.contains("is-open")));
  });
  document.addEventListener("click", (e) => {
    if (!panel.contains(e.target)) panel.classList.remove("is-open");
  });

  document.getElementById("quoteCartSend").addEventListener("click", (e) => {
    e.preventDefault();
    if (cart.length === 0){
      window.open(waLink("Hola Vertical Expression, quiero armar un pedido de productos personalizados."), "_blank");
      return;
    }
    const lines = cart.map(i => `• ${i.name} × ${i.qty}`).join("\n");
    const message = `Hola Vertical Expression, quiero cotizar este pedido:\n${lines}\n\n¿Me ayudan con precio y tiempos de entrega?`;
    window.open(waLink(message), "_blank");
  });
}

/* ==========================================================================
   Bulk / corporate CTA
   ========================================================================== */
function initBulkCta(){
  document.getElementById("bulkQuoteBtn").addEventListener("click", (e) => {
    e.preventDefault();
    const message = "Hola Vertical Expression, represento a una empresa y necesito cotizar producción de productos personalizados por volumen. ¿Podemos hablar de cantidades y precios escalonados?";
    window.open(waLink(message), "_blank");
  });
}

/* ==========================================================================
   Contact form → WhatsApp
   ========================================================================== */
function initContactForm(){
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get("name")?.trim();
    const company = data.get("company")?.trim();
    const type = data.get("type");
    const message = data.get("message")?.trim();

    let text = `Hola Vertical Expression, soy ${name}`;
    if (company) text += ` de ${company}`;
    text += `.\nMotivo: ${type}.\nMensaje: ${message}`;

    window.open(waLink(text), "_blank");
  });
}

/* ==========================================================================
   Back to top
   ========================================================================== */
function initToTop(){
  const btn = document.getElementById("toTop");
  window.addEventListener("scroll", () => {
    btn.classList.toggle("is-visible", window.scrollY > 600);
  }, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}
