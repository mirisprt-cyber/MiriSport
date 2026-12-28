// URL de Google Apps Script (Web App /exec)
const SHEET_API_URL = "https://script.google.com/macros/s/AKfycbwmJetlz41jPS1NOX-LB1zzF2DsqvxiUXO9bhzaPWSg5IbMmluhonOaE4qWZ6EOSQZ7Cg/exec";

// Número de WhatsApp (con código de país de El Salvador: 503)
const WHATSAPP_NUMBER = "50376123058";

// Límite base de imágenes (se integrará al Excel y bloqueo al final)
const IMAGE_LIMIT_BASE = 200;
const IMAGE_EXPAND_STEP = 100;
const MAX_IMAGENES_POR_PRODUCTO = 5;

// Todas las tallas que se mostrarán en el modal
const TODAS_LAS_TALLAS = ["XS", "S", "M", "L", "XL"];

// Categorías de respaldo (si Sheets no responde o está vacía)
const CATEGORIAS_FIJAS = [
  { nombre: "CONJUNTOS", imagen: "img/13.jpeg" },
  { nombre: "ENTERIZOS", imagen: "img/96.jpeg" },
  { nombre: "SHORTS", imagen: "img/115.jpeg" },
  { nombre: "TOPS", imagen: "img/118.jpeg" },
  { nombre: "LEGGINGS", imagen: "img/121.jpeg" },
  { nombre: "CALCETAS", imagen: "img/89.jpeg" }
];

// Mapa de respaldo por nombre de color
const COLOR_MAP = {
  "azul": "#0f4bc7",
  "azul cobalto": "#0f4bc7",
  "azul rey": "#0f4bc7",
  "azul eléctrico": "#1b5cff",
  "azul marino": "#24314a",
  "azul acero": "#5d748f",
  "celeste": "#4aa6df",
  "celeste claro": "#a7c8eb",
  "celeste eléctrico": "#169be0",
  "celeste pastel": "#b6cae8",
  "fucsia": "#d62976",
  "fucsia vibrante": "#d61c7c",
  "magenta": "#c91e7a",
  "café chocolate": "#5b3b2c",
  "cafe chocolate": "#5b3b2c",
  "gris": "#55575a",
  "gris grafito": "#55575a",
  "gris topo": "#7b757a",
  "rojo": "#8c1f28",
  "rojo oscuro": "#8c1f28",
  "rojo intenso": "#b81d34",
  "vino / ciruela": "#5d2242",
  "vino / guinda": "#6f2539",
  "vino / berenjena": "#5c1d3d",
  "berenjena": "#432833",
  "morado oscuro": "#4d2859",
  "rosa": "#d96cb8",
  "rosa pastel": "#ebb1c8",
  "rosa bebé": "#f2c6da",
  "rosa chicle": "#f37ec4",
  "amarillo pastel": "#ebd878",
  "amarillo mostaza": "#e8be63",
  "amarillo limón": "#e3d64b",
  "verde menta": "#9bc99b",
  "verde esmeralda": "#235943",
  "verde bosque": "#1b3b2d",
  "verde oliva": "#7c8a5e",
  "coral": "#e17464",
  "terracota": "#b35b52",
  "crema / butter": "#efe4b5",
  "butter": "#f3e5a6",
  "blanco crema": "#f6f5f0",
  "lila pastel": "#b3a5df",
  "blanco": "#f2f3f5",
  "negro": "#1c1d20"
};

function escapeHtml(valor) {
  return String(valor ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizarCategoriaNombre(cat) {
  const limpio = String(cat || "").trim().toUpperCase();
  if (limpio === "CALSETA" || limpio === "CALSETAS") return "CALCETAS";
  return limpio || "GENERAL";
}

function getColorHex(prod) {
  if (prod && /^#[0-9a-fA-F]{3,8}$/.test(String(prod.colorHex || "").trim())) {
    return String(prod.colorHex).trim();
  }
  const key = (prod?.color || "").trim().toLowerCase();
  return COLOR_MAP[key] || "#d96b94";
}

function isAccessoryProduct(prod) {
  const cat = normalizarCategoriaNombre(prod?.categoria);
  return cat.includes("ACCESORIO");
}

function isOneSizeProduct(prod) {
  const cat = normalizarCategoriaNombre(prod?.categoria);
  return cat.includes("CALCETA") || cat.includes("MEDIA") || Boolean(prod?.unitalla);
}

function isOfferProduct(prod) {
  const cat = normalizarCategoriaNombre(prod?.categoria);
  const etq = String(prod?.etiqueta || "").trim().toUpperCase();
  const normal = Number(prod?.precioNormal) || 0;
  const oferta = Number(prod?.precioOferta) || 0;
  const tieneDescuento = oferta > 0 && normal > 0 && oferta < normal;
  return Boolean(prod?.esOferta) || tieneDescuento || etq.includes("OFERTA") || cat.includes("OFERTA");
}

function hasValidPrice(prod) {
  return typeof prod?.precio === "number" && !Number.isNaN(prod.precio) && prod.precio > 0;
}

function formatPrice(precio) {
  const num = Number(precio);
  if (!num || Number.isNaN(num) || num <= 0) return "Consultar precio";
  return `$${num.toFixed(2)}`;
}

function formatPriceHTML(prod) {
  const precio = Number(prod?.precio) || 0;
  const normal = Number(prod?.precioNormal) || 0;
  const oferta = Number(prod?.precioOferta) || 0;

  if (oferta > 0 && normal > oferta) {
    return `<span style="text-decoration:line-through;color:#888;margin-right:6px;">$${normal.toFixed(2)}</span><strong>$${oferta.toFixed(2)}</strong>`;
  }
  if (precio > 0 && normal > precio) {
    return `<span style="text-decoration:line-through;color:#888;margin-right:6px;">$${normal.toFixed(2)}</span><strong>$${precio.toFixed(2)}</strong>`;
  }
  return escapeHtml(formatPrice(precio));
}

function getStockStatus(prod, talla) {
  if (isAccessoryProduct(prod)) {
    return (prod?.etiqueta || "").toUpperCase() === "BAJO PEDIDO"
      ? "BAJO PEDIDO"
      : "DISPONIBLE";
  }
  if (isOneSizeProduct(prod)) {
    return (prod?.etiqueta || "").toUpperCase() === "BAJO PEDIDO"
      ? "BAJO PEDIDO"
      : "UNITALLA";
  }
  const disponibles = Array.isArray(prod?.tallas) ? prod.tallas : [];
  return disponibles.includes(talla) ? "ENTREGA INMEDIATA" : "BAJO PEDIDO";
}

function aplicarLimiteGlobalImagenes(listaProductos, limite = IMAGE_LIMIT_BASE) {
  let usadas = 0;
  return listaProductos.map((p) => {
    const baseImgs = Array.isArray(p?.imagenes) && p.imagenes.length
      ? p.imagenes
      : p?.imagen
        ? [p.imagen]
        : [];

    const limpias = baseImgs
      .map((src) => String(src || "").trim())
      .filter(Boolean)
      .slice(0, MAX_IMAGENES_POR_PRODUCTO);

    const cupo = Math.max(0, limite - usadas);
    const recortadas = limpias.slice(0, cupo);
    usadas += recortadas.length;

    const categoria = normalizarCategoriaNombre(p?.categoria);
    const precioNormal = Number(p?.precioNormal ?? p?.precio) || 0;
    const precioOfertaRaw = Number(p?.precioOferta || 0);
    const tieneDescuento = precioOfertaRaw > 0 && precioNormal > 0 && precioOfertaRaw < precioNormal;
    const precioBase = Number(p?.precio) || precioNormal;
    const precioFinal = tieneDescuento ? precioOfertaRaw : precioBase;

    const esOferta = isOfferProduct({
      ...p,
      categoria,
      precioNormal,
      precioOferta: tieneDescuento ? precioOfertaRaw : null
    });

    let tallas = Array.isArray(p?.tallas) ? p.tallas : [];
    if (isAccessoryProduct({ categoria })) {
      tallas = [];
    } else if (isOneSizeProduct({ categoria })) {
      tallas = ["UNITALLA"];
    }

    return {
      ...p,
      id: Number(p?.id),
      categoria,
      esOferta,
      precio: precioFinal,
      precioNormal,
      precioOferta: tieneDescuento ? precioOfertaRaw : null,
      tallas,
      mostrarTallas: tallas.length > 0,
      imagen: recortadas[0] || "",
      imagenes: recortadas
    };
  });
}

// Base para contador de imágenes (control final + Excel)
function getCatalogImageStats(extraBlocks = 0) {
  const uniqueImages = new Set();

  CATALOGO_PRODUCTOS.forEach((p) => {
    if (p?.imagen) uniqueImages.add(String(p.imagen).trim());
    if (Array.isArray(p?.imagenes)) {
      p.imagenes.forEach((src) => src && uniqueImages.add(String(src).trim()));
    }
  });

  const used = uniqueImages.size;
  const limit = IMAGE_LIMIT_BASE + Math.max(0, Number(extraBlocks) || 0) * IMAGE_EXPAND_STEP;
  const remaining = Math.max(0, limit - used);
  const reachedLimit = used >= limit;

  return { used, limit, remaining, reachedLimit };
}

// Estado global
let CATALOGO_PRODUCTOS = [];
let CATEGORIAS_ACTIVAS = [...CATEGORIAS_FIJAS];
let currentSizeFilter = "TODAS";
let currentCategoryFilter = "TODAS";
let cart = JSON.parse(localStorage.getItem("miriSportCart")) || [];

// Elementos del DOM
const categoriesGrid = document.getElementById("categoriesGrid");
const productsGrid = document.getElementById("productsGrid");
const sizeFilterBtns = document.querySelectorAll(".filter-btn");
const activeCategoryBadge = document.getElementById("activeCategoryBadge");
const activeCategoryText = document.getElementById("activeCategoryText");
const clearCategoryBtn = document.getElementById("clearCategoryBtn");

// Menú
const menuBtn = document.getElementById("menuBtn");
const closeMenuBtn = document.getElementById("closeMenuBtn");
const sideMenu = document.getElementById("sideMenu");
const menuOverlay = document.getElementById("menuOverlay");
const menuLinksContainer = document.getElementById("menuLinks");

// Modal de producto
const productModalOverlay = document.getElementById("productModalOverlay");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalImgWrap = document.querySelector(".modal-img-wrap");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalDesc = document.getElementById("modalDesc");
const modalColor = document.getElementById("modalColor");
const modalColorDot = document.getElementById("modalColorDot");
const modalBadge = document.getElementById("modalBadge");
const modalSizeOptions = document.getElementById("modalSizeOptions");
const modalQtyMinus = document.getElementById("modalQtyMinus");
const modalQtyPlus = document.getElementById("modalQtyPlus");
const modalQtyValue = document.getElementById("modalQtyValue");
const addToCartBtn = document.getElementById("addToCartBtn");

let selectedProduct = null;
let selectedSize = "";
let selectedQty = 1;

// Estado del carrusel dentro del modal
let modalCarouselImages = [];
let modalCarouselIndex = 0;
let modalCarouselTimer = null;

// Carrito
const cartBtn = document.getElementById("cartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

// ==========================================
// CARGA DESDE GOOGLE SHEETS (CON RESPALDO)
// ==========================================
async function cargarCatalogoRemoto() {
  const localFallback = typeof PRODUCTOS !== "undefined" && Array.isArray(PRODUCTOS) ? PRODUCTOS : [];

  if (!SHEET_API_URL || SHEET_API_URL.includes("PEGA_AQUI")) {
    CATALOGO_PRODUCTOS = aplicarLimiteGlobalImagenes(localFallback, IMAGE_LIMIT_BASE);
    CATEGORIAS_ACTIVAS = construirCategoriasFinales([], CATALOGO_PRODUCTOS);
    return;
  }

  try {
    const resp = await fetch(`${SHEET_API_URL}?t=${Date.now()}`, { cache: "no-store" });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();

    const listaRemota = Array.isArray(data)
      ? data
      : Array.isArray(data?.productos)
        ? data.productos
        : [];

    const catsRemotas = Array.isArray(data?.categorias) ? data.categorias : [];
    const limiteRemoto = Number(data?.limiteImagenes) || IMAGE_LIMIT_BASE;

    const baseLista = listaRemota.length ? listaRemota : localFallback;
    CATALOGO_PRODUCTOS = aplicarLimiteGlobalImagenes(baseLista, limiteRemoto);
    CATEGORIAS_ACTIVAS = construirCategoriasFinales(catsRemotas, CATALOGO_PRODUCTOS);
  } catch (err) {
    console.warn("No se pudo leer Google Sheets, usando respaldo local:", err);
    CATALOGO_PRODUCTOS = aplicarLimiteGlobalImagenes(localFallback, IMAGE_LIMIT_BASE);
    CATEGORIAS_ACTIVAS = construirCategoriasFinales([], CATALOGO_PRODUCTOS);
  }
}

function construirCategoriasFinales(catsRemotas, productos) {
  const fallbackImg = {};
  productos.forEach((p) => {
    if (!fallbackImg[p.categoria] && p.imagen) fallbackImg[p.categoria] = p.imagen;
  });

  const mapa = new Map();

  CATEGORIAS_FIJAS.forEach((c) => {
    const nombre = normalizarCategoriaNombre(c.nombre);
    mapa.set(nombre, { nombre, imagen: c.imagen || fallbackImg[nombre] || "" });
  });

  catsRemotas.forEach((c) => {
    const nombre = normalizarCategoriaNombre(typeof c === "string" ? c : c?.nombre);
    if (!nombre || nombre === "TODOS") return;
    const imagen = typeof c === "object" && c?.imagen ? String(c.imagen).trim() : "";
    const prev = mapa.get(nombre);
    mapa.set(nombre, {
      nombre,
      imagen: imagen || prev?.imagen || fallbackImg[nombre] || ""
    });
  });

  productos.forEach((p) => {
    if (!mapa.has(p.categoria)) {
      mapa.set(p.categoria, {
        nombre: p.categoria,
        imagen: fallbackImg[p.categoria] || ""
      });
    }
  });

  if (productos.some((p) => p.esOferta) && !mapa.has("OFERTAS")) {
    mapa.set("OFERTAS", {
      nombre: "OFERTAS",
      imagen: fallbackImg["OFERTAS"] || productos.find((p) => p.esOferta)?.imagen || ""
    });
  }

  return Array.from(mapa.values());
}

// ==========================================
// MENÚ Y CATEGORÍAS
// ==========================================
function renderMenu() {
  if (!menuLinksContainer) return;

  const linksCategorias = CATEGORIAS_ACTIVAS.map(
    (cat) =>
      `<li><a href="#catalogo" class="menu-link" data-cat="${escapeHtml(cat.nombre)}">${escapeHtml(cat.nombre)}</a></li>`
  ).join("");

  menuLinksContainer.innerHTML = `
    <li><a href="#inicio" class="menu-link">Inicio</a></li>
    ${linksCategorias}
  `;

  menuLinksContainer.querySelectorAll(".menu-link").forEach((link) => {
    link.addEventListener("click", () => {
      const cat = link.dataset.cat;
      if (cat) selectCategory(cat);
      closeMenu();
    });
  });
}

function renderCategories() {
  if (!categoriesGrid) return;

  categoriesGrid.innerHTML = CATEGORIAS_ACTIVAS.map((cat) => {
    const hasPhoto = Boolean(cat.imagen);
    const nombreEsc = escapeHtml(cat.nombre);
    return `
      <div class="category-card ${hasPhoto ? "has-photo" : ""}" onclick="selectCategory('${nombreEsc}')">
        ${hasPhoto ? `<img src="${escapeHtml(cat.imagen)}" alt="${nombreEsc}" loading="lazy" />` : ""}
        <span class="category-name">${nombreEsc}</span>
      </div>
    `;
  }).join("");
}

function selectCategory(catName) {
  currentCategoryFilter = normalizarCategoriaNombre(catName || "TODAS");
  if (currentCategoryFilter === "TODAS" || currentCategoryFilter === "GENERAL") {
    currentCategoryFilter = "TODAS";
    activeCategoryBadge?.classList.add("hidden");
  } else {
    if (activeCategoryText) activeCategoryText.textContent = `Categoría: ${currentCategoryFilter}`;
    activeCategoryBadge?.classList.remove("hidden");
  }
  renderProducts();
  document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
}

clearCategoryBtn?.addEventListener("click", () => {
  selectCategory("TODAS");
});

// ==========================================
// RENDERIZAR PRODUCTOS
// ==========================================
function renderProducts() {
  const filtrados = CATALOGO_PRODUCTOS.filter((prod) => {
    const prodCat = normalizarCategoriaNombre(prod.categoria);
    const matchCat =
      currentCategoryFilter === "TODAS" ||
      (currentCategoryFilter === "OFERTAS"
        ? isOfferProduct(prod)
        : prodCat === currentCategoryFilter);

    const matchSize =
      currentSizeFilter === "TODAS" ||
      (isAccessoryProduct(prod) && currentSizeFilter === "TODAS") ||
      (isOneSizeProduct(prod) && currentSizeFilter === "UNITALLA") ||
      (Array.isArray(prod.tallas) && prod.tallas.includes(currentSizeFilter));

    return matchCat && matchSize;
  });

  if (filtrados.length === 0) {
    productsGrid.innerHTML = `<p style="grid-column: 1 / -1; text-align:center; color:#666;">No hay productos con entrega inmediata en esta selección.</p>`;
    return;
  }

  productsGrid.innerHTML = filtrados
    .map((prod, idx) => {
      const esAccesorio = isAccessoryProduct(prod);
      const esCalseta = isOneSizeProduct(prod);
      const actionLabel = esAccesorio
        ? "VER DETALLE"
        : esCalseta
          ? "VER DETALLE (UNITALLA)"
          : "SELECCIONAR TALLA";

      const metaExtra = esAccesorio ? "" : esCalseta ? " · Unitalla" : "";

      return `
      <article class="product-card" style="animation-delay: ${Math.min(idx * 60, 300)}ms;">
        <div class="product-img-box" onclick="openProductModal(${Number(prod.id)})">
          <img src="${escapeHtml(prod.imagen)}" alt="${escapeHtml(prod.nombre)}" loading="lazy" />
        </div>
        <h3 class="product-name">${escapeHtml(prod.nombre)}</h3>
        <p class="product-color">Color: ${escapeHtml(prod.color)}${metaExtra}</p>
        <p class="product-price">${formatPriceHTML(prod)}</p>
        <button class="btn-outline" onclick="openProductModal(${Number(prod.id)})">${actionLabel}</button>
      </article>
    `;
    })
    .join("");
}

// Filtros por talla
sizeFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    sizeFilterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentSizeFilter = btn.dataset.size;
    renderProducts();
  });
});

// ==========================================
// CARRUSEL DEL MODAL
// ==========================================
function getProductImages(prod) {
  if (Array.isArray(prod?.imagenes) && prod.imagenes.length > 0) {
    return prod.imagenes;
  }
  return prod?.imagen ? [prod.imagen] : [];
}

function stopModalCarousel() {
  if (modalCarouselTimer) {
    clearInterval(modalCarouselTimer);
    modalCarouselTimer = null;
  }
}

function startModalCarouselInterval() {
  stopModalCarousel();
  if (modalCarouselImages.length <= 1) return;
  modalCarouselTimer = setInterval(() => {
    modalCarouselIndex = (modalCarouselIndex + 1) % modalCarouselImages.length;
    renderModalCarouselSlide();
  }, 3200);
}

function renderModalCarouselSlide() {
  if (!modalImgWrap || modalCarouselImages.length === 0) return;

  const hasMultiple = modalCarouselImages.length > 1;
  const currentSrc = modalCarouselImages[modalCarouselIndex];

  modalImgWrap.innerHTML = `
    <div class="modal-carousel" id="modalCarousel">
      <img id="modalImg" src="${escapeHtml(currentSrc)}" alt="${escapeHtml(selectedProduct?.nombre || "")}" />
      ${
        hasMultiple
          ? `
        <button type="button" class="carousel-btn prev" aria-label="Foto anterior" onclick="prevModalSlide()">&#8249;</button>
        <button type="button" class="carousel-btn next" aria-label="Foto siguiente" onclick="nextModalSlide()">&#8250;</button>
        <div class="carousel-dots">
          ${modalCarouselImages
            .map(
              (_, i) => `
            <button
              type="button"
              class="carousel-dot ${i === modalCarouselIndex ? "active" : ""}"
              aria-label="Foto ${i + 1}"
              onclick="goToModalSlide(${i})"
            ></button>
          `
            )
            .join("")}
        </div>
      `
          : ""
      }
    </div>
  `;

  const carouselEl = document.getElementById("modalCarousel");
  if (carouselEl && hasMultiple) {
    carouselEl.addEventListener("mouseenter", stopModalCarousel);
    carouselEl.addEventListener("mouseleave", startModalCarouselInterval);
  }
}

function startModalCarousel(prod) {
  modalCarouselImages = getProductImages(prod);
  modalCarouselIndex = 0;
  renderModalCarouselSlide();
  startModalCarouselInterval();
}

function nextModalSlide() {
  if (modalCarouselImages.length <= 1) return;
  modalCarouselIndex = (modalCarouselIndex + 1) % modalCarouselImages.length;
  renderModalCarouselSlide();
  startModalCarouselInterval();
}

function prevModalSlide() {
  if (modalCarouselImages.length <= 1) return;
  modalCarouselIndex =
    (modalCarouselIndex - 1 + modalCarouselImages.length) % modalCarouselImages.length;
  renderModalCarouselSlide();
  startModalCarouselInterval();
}

function goToModalSlide(index) {
  modalCarouselIndex = index;
  renderModalCarouselSlide();
  startModalCarouselInterval();
}

// ==========================================
// MODAL DE PRODUCTO
// ==========================================
function updateModalBadge() {
  if (!selectedProduct || !selectedSize) return;
  const status = getStockStatus(selectedProduct, selectedSize);
  modalBadge.textContent = status;
  modalBadge.classList.toggle("on-order", status === "BAJO PEDIDO");
}

function openProductModal(id) {
  const prod = CATALOGO_PRODUCTOS.find((p) => Number(p.id) === Number(id));
  if (!prod) return;

  selectedProduct = prod;
  const esAccesorio = isAccessoryProduct(prod);
  const esCalseta = isOneSizeProduct(prod);

  selectedSize = esAccesorio
    ? "N/A"
    : esCalseta
      ? "UNITALLA"
      : Array.isArray(prod.tallas) && prod.tallas.length > 0
        ? prod.tallas[0]
        : TODAS_LAS_TALLAS[0];
  selectedQty = 1;

  startModalCarousel(prod);

  modalTitle.textContent = prod.nombre;
  modalPrice.innerHTML = formatPriceHTML(prod);
  modalDesc.textContent = prod.descripcion || "";
  modalColor.textContent = prod.color;

  if (modalColorDot) {
    modalColorDot.style.backgroundColor = getColorHex(prod);
    modalColorDot.classList.remove("animate");
    void modalColorDot.offsetWidth;
    modalColorDot.classList.add("animate");
  }

  modalQtyValue.textContent = selectedQty;

  const sizeBlock = modalSizeOptions?.parentElement;
  if (esAccesorio || esCalseta) {
    if (sizeBlock) sizeBlock.classList.add("hidden");
    modalSizeOptions.innerHTML = "";
  } else {
    if (sizeBlock) sizeBlock.classList.remove("hidden");
    const tallasDisponibles = Array.isArray(prod.tallas) ? prod.tallas : [];
    modalSizeOptions.innerHTML = TODAS_LAS_TALLAS.map((talla) => {
      const isBajoPedido = !tallasDisponibles.includes(talla);
      return `
        <button
          type="button"
          class="size-option-btn ${talla === selectedSize ? "active" : ""} ${
        isBajoPedido ? "size-on-order" : ""
      }"
          onclick="chooseModalSize('${talla}', this)"
        >
          ${talla}
        </button>
      `;
    }).join("");
  }

  updateModalBadge();
  productModalOverlay.classList.add("active");
}

function chooseModalSize(talla, btn) {
  selectedSize = talla;
  document
    .querySelectorAll(".size-option-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  updateModalBadge();
}

function closeProductModal() {
  stopModalCarousel();
  productModalOverlay.classList.remove("active");
}

closeModalBtn?.addEventListener("click", closeProductModal);

productModalOverlay?.addEventListener("click", (e) => {
  if (e.target === productModalOverlay) {
    closeProductModal();
  }
});

modalQtyMinus?.addEventListener("click", () => {
  if (selectedQty > 1) {
    selectedQty--;
    modalQtyValue.textContent = selectedQty;
  }
});

modalQtyPlus?.addEventListener("click", () => {
  selectedQty++;
  modalQtyValue.textContent = selectedQty;
});

// ==========================================
// CARRITO DE COMPRAS
// ==========================================
addToCartBtn?.addEventListener("click", () => {
  if (!selectedProduct || !selectedSize) return;

  const estadoTalla = getStockStatus(selectedProduct, selectedSize);
  const precioFinal = Number(selectedProduct.precio) || 0;
  const precioNormal = Number(selectedProduct.precioNormal) || precioFinal;
  const precioOferta =
    selectedProduct.precioOferta && Number(selectedProduct.precioOferta) < precioNormal
      ? Number(selectedProduct.precioOferta)
      : null;

  const existingIndex = cart.findIndex(
    (item) => item.id === selectedProduct.id && item.talla === selectedSize
  );

  if (existingIndex !== -1) {
    cart[existingIndex].cantidad += selectedQty;
    cart[existingIndex].precio = precioFinal;
    cart[existingIndex].precioNormal = precioNormal;
    cart[existingIndex].precioOferta = precioOferta;
  } else {
    cart.push({
      id: selectedProduct.id,
      nombre: selectedProduct.nombre,
      color: selectedProduct.color,
      precio: precioFinal,
      precioNormal,
      precioOferta,
      imagen: selectedProduct.imagen,
      etiqueta: estadoTalla,
      talla: selectedSize,
      cantidad: selectedQty,
    });
  }

  saveCart();
  renderCart();
  closeProductModal();
  openCart();
});

function saveCart() {
  localStorage.setItem("miriSportCart", JSON.stringify(cart));
}

function renderCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.cantidad, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + (Number(item.precio) || 0) * item.cantidad,
    0
  );

  cartCountEl.textContent = totalItems;
  cartTotalEl.textContent = `$${totalPrice.toFixed(2)}`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-cart">Tu carrito está vacío.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <img src="${escapeHtml(item.imagen)}" alt="${escapeHtml(item.nombre)}" class="cart-item-img" />
        <div class="cart-item-info">
          <span class="cart-item-badge ${
            item.etiqueta === "BAJO PEDIDO" ? "on-order" : ""
          }">${escapeHtml(item.etiqueta)}</span>
          <div class="cart-item-top">
            <span class="cart-item-title">${escapeHtml(item.nombre)}</span>
            <button class="cart-remove" onclick="removeFromCart(${idx})">Quitar</button>
          </div>
          <p class="cart-item-meta">
            Color: ${escapeHtml(item.color)}${item.talla && item.talla !== "N/A" ? ` | Talla: ${escapeHtml(item.talla)}` : ""} — ${formatPriceHTML(item)}
          </p>
          <div class="qty-control">
            <button type="button" onclick="updateCartQty(${idx}, -1)">−</button>
            <span>${item.cantidad}</span>
            <button type="button" onclick="updateCartQty(${idx}, 1)">+</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function updateCartQty(idx, delta) {
  cart[idx].cantidad += delta;
  if (cart[idx].cantidad <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
  renderCart();
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  saveCart();
  renderCart();
}

// Enviar pedido por WhatsApp
checkoutBtn?.addEventListener("click", () => {
  if (cart.length === 0) return;

  let mensaje = "¡Hola *Miri Sport*! Quisiera realizar el siguiente pedido:\n\n";
  let total = 0;

  cart.forEach((item, i) => {
    const precioUnit = Number(item.precio) || 0;
    const precioNormal = Number(item.precioNormal) || 0;
    const subtotal = precioUnit * item.cantidad;
    total += subtotal;
    mensaje += `${i + 1}. *${item.nombre}* (${item.etiqueta})\n`;
    mensaje += `   • Color: ${item.color}\n`;
    if (item.talla && item.talla !== "N/A") {
      mensaje += `   • Talla: ${item.talla}\n`;
    }
    mensaje += `   • Cantidad: ${item.cantidad}\n`;
    if (precioNormal > precioUnit && precioUnit > 0) {
      mensaje += `   • Precio oferta: $${precioUnit.toFixed(2)} (antes $${precioNormal.toFixed(2)})\n`;
    }
    mensaje += `   • Subtotal: ${precioUnit > 0 ? `$${subtotal.toFixed(2)}` : "Consultar precio"}\n\n`;
  });

  mensaje += `*TOTAL: $${total.toFixed(2)}*\n\nQuedo atenta a la confirmación. ¡Gracias!`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
});

// ==========================================
// CONTROLES DE MENÚ Y CARRITO
// ==========================================
function openMenu() {
  sideMenu.classList.add("active");
  menuOverlay.classList.add("active");
}
function closeMenu() {
  sideMenu.classList.remove("active");
  menuOverlay.classList.remove("active");
}

function openCart() {
  cartDrawer.classList.add("active");
  cartOverlay.classList.add("active");
}
function closeCart() {
  cartDrawer.classList.remove("active");
  cartOverlay.classList.remove("active");
}

menuBtn?.addEventListener("click", openMenu);
closeMenuBtn?.addEventListener("click", closeMenu);
menuOverlay?.addEventListener("click", closeMenu);

cartBtn?.addEventListener("click", openCart);
closeCartBtn?.addEventListener("click", closeCart);
cartOverlay?.addEventListener("click", closeCart);

// Inicializar
(async function initApp() {
  await cargarCatalogoRemoto();
  renderMenu();
  renderCategories();
  renderProducts();
  renderCart();
})();
