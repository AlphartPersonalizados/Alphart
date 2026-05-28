const WHATSAPP_PEDIDOS_URL = "https://wa.me/message/RFY3EHKULJS5H1";
const WHATSAPP_NUMERO_DIRECTO = ""; // Ejemplo: "595XXXXXXXXX" para usar https://wa.me/595XXXXXXXXX?text=...

const catalogoCategorias = [
  {
    id: "accesorios-escolar",
    nombre: "Accesorios & Escolar",
    descripcion: "Detalles utiles, escolares y de uso diario listos para personalizar.",
    icono: "fa-solid fa-school",
    fallback: "AE",
  },
  {
    id: "bebes-infantil",
    nombre: "Bebés & Infantil",
    descripcion: "Productos tiernos para bebés, niños y regalos especiales.",
    icono: "fa-solid fa-baby",
    fallback: "BI",
  },
  {
    id: "deco-hogar",
    nombre: "Deco & Hogar",
    descripcion: "Objetos decorativos para convertir recuerdos en piezas unicas.",
    icono: "fa-solid fa-house-chimney",
    fallback: "DH",
  },
  {
    id: "mascotas",
    nombre: "Mascotas",
    descripcion: "Accesorios personalizados para identificar y mimar a tu mejor compania.",
    icono: "fa-solid fa-paw",
    fallback: "M",
  },
  {
    id: "ropa-textil",
    nombre: "Ropa & Textil",
    descripcion: "Prendas y textiles personalizados para vestir ideas con estilo.",
    icono: "fa-solid fa-shirt",
    fallback: "RT",
  },
  {
    id: "tazas-bazar",
    nombre: "Tazas & Bazar",
    descripcion: "Tazas y articulos de bazar para regalos, marcas y momentos especiales.",
    icono: "fa-solid fa-mug-hot",
    fallback: "TB",
  },
  {
    id: "tecno",
    nombre: "Tecno",
    descripcion: "Complementos para escritorio y tecnologia con diseno personalizado.",
    icono: "fa-solid fa-computer-mouse",
    fallback: "T",
  },
];

const catalogoProductos = [
  {
    id: "billetera-sublimable",
    categoriaId: "accesorios-escolar",
    categoriaNombre: "Accesorios & Escolar",
    nombre: "Billetera sublimable",
    descripcion: "Moderna, compacta y práctica. Ideal para llevar tarjetas, documentos y billetes con un diseño totalmente personalizado.",
    imagen: "assets/Productos/Accesorios & Escolar/billetera_sublimable.png",
    precio: "55.000 Gs.",
  },
  {
    id: "boligrafo-tinta-negra",
    categoriaId: "accesorios-escolar",
    categoriaNombre: "Accesorios & Escolar",
    nombre: "Bolígrafo tinta negra",
    descripcion: "Un detalle útil y elegante para el día a día. Escritura suave, trazo limpio y diseño listo para personalizar.",
    imagen: "assets/Productos/Accesorios & Escolar/boligrafo_tinta_negra.png",
    precio: "18.500 Gs.",
  },
  {
    id: "cartuchera-neceser-tela",
    categoriaId: "accesorios-escolar",
    categoriaNombre: "Accesorios & Escolar",
    nombre: "Cartuchera neceser tela",
    descripcion: "Práctica, espaciosa y versátil. Perfecta para útiles escolares, maquillaje, accesorios o elementos personales.",
    imagen: "assets/Productos/Accesorios & Escolar/cartuchera_neceser_tela.jpg",
    precio: "20.000 Gs.",
  },
  {
    id: "llavero-metalico-doble-faz",
    categoriaId: "accesorios-escolar",
    categoriaNombre: "Accesorios & Escolar",
    nombre: "Llavero metálico doble faz",
    descripcion: "Resistente, elegante y personalizable de ambos lados. Ideal para llevar fotos, nombres, frases o diseños especiales.",
    imagen: "assets/Productos/Accesorios & Escolar/llavero_metalico_doble_faz.png",
    precio: "30.000 Gs.",
  },
  {
    id: "llavero-rectangular-curvo",
    categoriaId: "accesorios-escolar",
    categoriaNombre: "Accesorios & Escolar",
    nombre: "Llavero rectangular curvo",
    descripcion: "Diseño moderno con acabado metálico y bordes suaves. Un regalo sencillo, útil y con mucho estilo.",
    imagen: "assets/Productos/Accesorios & Escolar/llavero_rectangular_curvo.jpeg",
    precio: "20.000 Gs.",
  },
  {
    id: "llavero-redondo",
    categoriaId: "accesorios-escolar",
    categoriaNombre: "Accesorios & Escolar",
    nombre: "Llavero redondo",
    descripcion: "Clásico, práctico y perfecto para personalizar con logos, iniciales, fotos o diseños creativos.",
    imagen: "assets/Productos/Accesorios & Escolar/llavero_redondo.jpeg",
    precio: "20.000 Gs.",
  },
  {
    id: "lonchera-termica",
    categoriaId: "accesorios-escolar",
    categoriaNombre: "Accesorios & Escolar",
    nombre: "Lonchera térmica",
    descripcion: "Cómoda y funcional. Ayuda a conservar los alimentos frescos o calientes por más tiempo, ideal para el colegio, trabajo o paseos.",
    imagen: "assets/Productos/Accesorios & Escolar/lonchera_termica.png",
    precio: "55.000 Gs.",
  },
  {
    id: "merendero-escolar-rigido",
    categoriaId: "accesorios-escolar",
    categoriaNombre: "Accesorios & Escolar",
    nombre: "Merendero escolar rígido",
    descripcion: "Resistente, fácil de limpiar y perfecto para los más chicos. Protege la merienda y acompaña la rutina escolar con estilo.",
    imagen: "assets/Productos/Accesorios & Escolar/merendero_escolar_rigido.png",
    precio: "90.000 Gs.",
  },
  {
    id: "babero-blanco-sublimable",
    categoriaId: "bebes-infantil",
    categoriaNombre: "Bebés & Infantil",
    nombre: "Babero blanco sublimable",
    descripcion: "Suave, cómodo y delicado para el bebé. Se puede personalizar con nombre, dibujos tiernos o diseños especiales.",
    imagen: "assets/Productos/Bebés & Infantil/babero_blanco_sublimable.jpg",
    precio: "30.000 Gs.",
  },
  {
    id: "body-bebe-poliester",
    categoriaId: "bebes-infantil",
    categoriaNombre: "Bebés & Infantil",
    nombre: "Body bebé poliéster",
    descripcion: "Prenda fresca, cómoda y delicada. Ideal para personalizar con frases, nombres, fechas especiales o diseños infantiles.",
    imagen: "assets/Productos/Bebés & Infantil/body_bebe_poliester.jpg",
    precio: "45.000 Gs.",
  },
  {
    id: "chupete-premium",
    categoriaId: "bebes-infantil",
    categoriaNombre: "Bebés & Infantil",
    nombre: "Chupete premium",
    descripcion: "Un detalle único, tierno y elegante para bebés. Perfecto para sesiones de fotos, regalos especiales o recuerdos personalizados.",
    imagen: "assets/Productos/Bebés & Infantil/chupete_premium.png",
    precio: "50.000 Gs.",
  },
  {
    id: "almohada-sublimada-a4",
    categoriaId: "deco-hogar",
    categoriaNombre: "Deco & Hogar",
    nombre: "Almohada sublimada A4",
    descripcion: "Suave, decorativa y especial para personalizar con fotos, frases o diseños familiares. Ideal para regalar o decorar tu espacio.",
    imagen: "assets/Productos/Deco & Hogar/almohada_sublimada_a4.jpeg",
    precio: "60.000 Gs.",
  },
  {
    id: "azulejo-decorativo-15x15",
    categoriaId: "deco-hogar",
    categoriaNombre: "Deco & Hogar",
    nombre: "Azulejo decorativo 15x15",
    descripcion: "Convierte tus mejores recuerdos en una pieza decorativa brillante y duradera. Ideal para fotos familiares, frases, homenajes o regalos especiales.",
    imagen: "assets/Productos/Deco & Hogar/azulejo_decorativo_15x15.jpeg",
    precio: "45.000 Gs.",
  },
  {
    id: "azulejo-decorativo-20x20",
    categoriaId: "deco-hogar",
    categoriaNombre: "Deco & Hogar",
    nombre: "Azulejo decorativo 20x20",
    descripcion: "Convierte tus mejores recuerdos en una pieza decorativa brillante y duradera. Ideal para fotos familiares, frases, homenajes o regalos especiales.",
    imagen: "assets/Productos/Deco & Hogar/azulejo_decorativo_20x20.jpeg",
    precio: "50.000 Gs.",
  },
  {
    id: "azulejo-decorativo-20x25",
    categoriaId: "deco-hogar",
    categoriaNombre: "Deco & Hogar",
    nombre: "Azulejo decorativo 20x25",
    descripcion: "Convierte tus mejores recuerdos en una pieza decorativa brillante y duradera. Ideal para fotos familiares, frases, homenajes o regalos especiales.",
    imagen: "assets/Productos/Deco & Hogar/azulejo_decorativo_20x25.jpeg",
    precio: "60.000 Gs.",
  },
  {
    id: "rompecabezas-a4",
    categoriaId: "deco-hogar",
    categoriaNombre: "Deco & Hogar",
    nombre: "Rompecabezas A4",
    descripcion: "Un regalo original, divertido e interactivo. Personalízalo con la imagen que quieras y disfrutá armándolo en familia.",
    imagen: "assets/Productos/Deco & Hogar/rompecabezas_a4.jpg",
    precio: "30.000 Gs.",
  },
  {
    id: "placa-mascota-gato",
    categoriaId: "mascotas",
    categoriaNombre: "Mascotas",
    nombre: "Placa mascota gato",
    descripcion: "Liviana, cómoda y con un diseño tierno para identificar a tu michi con estilo.",
    imagen: "assets/Productos/Mascotas/placa_mascota_gato.png",
    precio: "30.000 Gs.",
  },
  {
    id: "placa-mascota-grande",
    categoriaId: "mascotas",
    categoriaNombre: "Mascotas",
    nombre: "Placa mascota grande",
    descripcion: "Ideal para perros medianos y grandes. Resistente y con espacio para colocar nombre y número de contacto.",
    imagen: "assets/Productos/Mascotas/placa_mascota_grande.png",
    precio: "30.000 Gs.",
  },
  {
    id: "placa-mascota-hueso",
    categoriaId: "mascotas",
    categoriaNombre: "Mascotas",
    nombre: "Placa mascota hueso",
    descripcion: "Diseño clásico en forma de huesito. Una opción linda, práctica y segura para identificar a tu mejor amigo.",
    imagen: "assets/Productos/Mascotas/placa_mascota_hueso.jpeg",
    precio: "30.000 Gs.",
  },
  {
    id: "remera-algodon-normal",
    categoriaId: "ropa-textil",
    categoriaNombre: "Ropa & Textil",
    nombre: "Remera algodón normal",
    descripcion: "Cómoda, fresca y perfecta para el uso diario. Ideal para personalizar con frases, logos, fotos o diseños únicos.",
    imagen: "assets/Productos/Ropa & Textil/remera_algodon_normal.jpg",
    precio: "75.000 Gs.",
  },
  {
    id: "remera-algodon-oversize",
    categoriaId: "ropa-textil",
    categoriaNombre: "Ropa & Textil",
    nombre: "Remera algodón oversize",
    descripcion: "Estilo moderno, urbano y en tendencia. Su calce amplio la hace cómoda y perfecta para looks casuales personalizados.",
    imagen: "assets/Productos/Ropa & Textil/remera_algodon_oversize.jpg",
    precio: "150.000 Gs. Promo: 3x400.000 Gs.",
  },
  {
    id: "taza-premium-color",
    categoriaId: "tazas-bazar",
    categoriaNombre: "Tazas & Bazar",
    nombre: "Taza premium color",
    descripcion: "Taza de cerámica con interior y asa de color. Ideal para combinar con diseños llamativos, nombres, frases o fotos.",
    imagen: "assets/Productos/Tazas&Bazar/taza_premium_color.jpg",
    precio: "25.000 Gs.",
  },
  {
    id: "taza-premium-corazon",
    categoriaId: "tazas-bazar",
    categoriaNombre: "Tazas & Bazar",
    nombre: "Taza premium corazón",
    descripcion: "Romántica y especial, con asa en forma de corazón. Perfecta para aniversarios, San Valentín, cumpleaños o regalos de pareja.",
    imagen: "assets/Productos/Tazas&Bazar/taza_premium_corazon.jpg",
    precio: "25.000 Gs.",
  },
  {
    id: "taza-tradicional",
    categoriaId: "tazas-bazar",
    categoriaNombre: "Tazas & Bazar",
    nombre: "Taza tradicional",
    descripcion: "La clásica taza blanca de cerámica. Ideal para empresas, regalos personalizados, fotos familiares, frases o detalles especiales.",
    imagen: "assets/Productos/Tazas&Bazar/taza_tradicional.jpg",
    precio: "20.000 Gs.",
  },
  {
    id: "mousepad-textil-rectangular",
    categoriaId: "tecno",
    categoriaNombre: "Tecno",
    nombre: "Mousepad textil rectangular",
    descripcion: "Cómodo, suave y práctico para el uso diario. Personaliza tu escritorio con fotos, logos, frases o diseños únicos.",
    imagen: "assets/Productos/Tecno/mousepad_textil_rectangular.jpg",
    precio: "20.000 Gs.",
  },
  {
    id: "mousepad-textil-redondo",
    categoriaId: "tecno",
    categoriaNombre: "Tecno",
    nombre: "Mousepad textil redondo",
    descripcion: "Formato moderno y compacto. Ideal para oficinas, escritorios pequeños o regalos personalizados.",
    imagen: "assets/Productos/Tecno/mousepad_textil_redondo.jpg",
    precio: "20.000 Gs.",
  },
];

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const revealItems = document.querySelectorAll(".reveal");
const homeCategories = document.querySelector("#homeCategories");
const catalogSection = document.querySelector("#catalogo");
const catalogContent = document.querySelector("#catalogContent");
const catalogTitle = document.querySelector("#catalogTitle");
const catalogDescription = document.querySelector("#catalogDescription");
const catalogBreadcrumb = document.querySelector("#catalogBreadcrumb");
const productModal = document.querySelector("#productModal");
const modalProductMedia = document.querySelector("#modalProductMedia");
const modalProductCategory = document.querySelector("#modalProductCategory");
const modalProductTitle = document.querySelector("#modalProductTitle");
const modalProductPrice = document.querySelector("#modalProductPrice");
const modalProductDescription = document.querySelector("#modalProductDescription");
const modalWhatsAppLink = document.querySelector("#modalWhatsAppLink");
const modalCloseButton = productModal.querySelector(".modal-close");

if ("fonts" in document) {
  document.fonts.ready.then(() => {
    const hasFontAwesome = [...document.fonts].some((font) =>
      font.family.toLowerCase().includes("font awesome")
    );

    document.documentElement.classList.toggle("fa-ready", hasFontAwesome);
  });
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getCategoria(categoriaId) {
  return catalogoCategorias.find((categoria) => categoria.id === categoriaId);
}

function getProductosPorCategoria(categoriaId) {
  return catalogoProductos.filter((producto) => producto.categoriaId === categoriaId);
}

function crearIconoCategoria(categoria) {
  return `<i class="${escapeHTML(categoria.icono)}" data-fallback="${escapeHTML(categoria.fallback)}" aria-hidden="true"></i>`;
}

function crearLinkWhatsApp(producto) {
  const mensaje = encodeURIComponent(
    `Hola, quiero hacer un pedido del producto: ${producto.nombre}. Precio: ${producto.precio}. Quiero personalizarlo.`
  );

  if (WHATSAPP_NUMERO_DIRECTO) {
    return `https://wa.me/${WHATSAPP_NUMERO_DIRECTO}?text=${mensaje}`;
  }

  return WHATSAPP_PEDIDOS_URL;
}

function renderHomeCategories() {
  homeCategories.innerHTML = catalogoCategorias
    .map(
      (categoria) => `
        <a href="#categoria-${escapeHTML(categoria.id)}" class="category-card glass-shell">
          ${crearIconoCategoria(categoria)}
          <span class="category-card-text">
            <span>${escapeHTML(categoria.nombre)}</span>
            <small>${escapeHTML(categoria.descripcion)}</small>
          </span>
        </a>
      `
    )
    .join("");
}

function renderCategorias() {
  catalogTitle.textContent = "Elegí una categoría";
  catalogDescription.textContent =
    "Explorá productos personalizados por categoría y hacé tu pedido directo por WhatsApp.";
  catalogBreadcrumb.hidden = true;
  catalogBreadcrumb.innerHTML = "";

  catalogContent.innerHTML = `
    <div class="catalog-category-grid">
      ${catalogoCategorias
        .map((categoria) => {
          const cantidad = getProductosPorCategoria(categoria.id).length;

          return `
            <a class="catalog-category-card glass-shell" href="#categoria-${escapeHTML(categoria.id)}">
              <span class="catalog-card-top">
                <span class="catalog-icon ${escapeHTML(categoria.icono)}" data-fallback="${escapeHTML(categoria.fallback)}" aria-hidden="true"></span>
                <span class="catalog-count">${cantidad} ${cantidad === 1 ? "producto" : "productos"}</span>
              </span>
              <span>
                <h3>${escapeHTML(categoria.nombre)}</h3>
                <p>${escapeHTML(categoria.descripcion)}</p>
              </span>
              <span class="catalog-card-action">
                Ver categoría
                <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </span>
            </a>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderProductosPorCategoria(categoriaId) {
  const categoria = getCategoria(categoriaId);

  if (!categoria) {
    renderCategorias();
    return;
  }

  const productos = getProductosPorCategoria(categoriaId);

  catalogTitle.textContent = categoria.nombre;
  catalogDescription.textContent = categoria.descripcion;
  catalogBreadcrumb.hidden = false;
  catalogBreadcrumb.innerHTML = `
    <a class="back-link" href="#catalogo">
      <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
      Volver al catálogo
    </a>
  `;

  if (!productos.length) {
    catalogContent.innerHTML = `
      <div class="empty-state">
        Todavía no hay productos cargados en esta categoría.
      </div>
    `;
    return;
  }

  catalogContent.innerHTML = `
    <div class="product-grid">
      ${productos
        .map(
          (producto) => `
            <article class="product-card glass-shell">
              <div class="product-media">
                <button class="product-media-button" type="button" data-product-view="${escapeHTML(producto.id)}" aria-label="Ver ${escapeHTML(producto.nombre)} en grande">
                  <img src="${escapeHTML(producto.imagen)}" alt="${escapeHTML(producto.nombre)}" loading="lazy" data-product-image>
                </button>
              </div>
              <div class="product-body">
                <div>
                  <h3>${escapeHTML(producto.nombre)}</h3>
                  <p class="product-price">${escapeHTML(producto.precio)}</p>
                  <p class="product-description">${escapeHTML(producto.descripcion)}</p>
                </div>
                <div class="product-actions">
                  <button class="secondary-action" type="button" data-product-view="${escapeHTML(producto.id)}">
                    <i class="fa-solid fa-magnifying-glass-plus" aria-hidden="true"></i>
                    Ver producto
                  </button>
                  <a class="whatsapp-action" href="${escapeHTML(crearLinkWhatsApp(producto))}" target="_blank" rel="noopener noreferrer">
                    <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
                    Hacer pedido
                  </a>
                </div>
              </div>
            </article>
          `
        )
        .join("")}
    </div>
  `;

  prepararImagenesConFallback(catalogContent);
}

function prepararImagenesConFallback(scope) {
  scope.querySelectorAll("img[data-product-image]").forEach((img) => {
    img.addEventListener("error", () => manejarErrorImagen(img), { once: true });
  });
}

function manejarErrorImagen(img) {
  const media = img.closest(".product-media, .modal-media");

  if (!media) {
    return;
  }

  media.classList.add("is-missing");
  media.querySelector(".product-media-button")?.remove();
  img.remove();
}

function abrirModalProducto(productoId) {
  const producto = catalogoProductos.find((item) => item.id === productoId);

  if (!producto) {
    return;
  }

  modalProductMedia.classList.remove("is-missing");
  modalProductMedia.innerHTML = `
    <img src="${escapeHTML(producto.imagen)}" alt="${escapeHTML(producto.nombre)}" data-product-image>
  `;
  prepararImagenesConFallback(modalProductMedia);

  modalProductCategory.textContent = producto.categoriaNombre;
  modalProductTitle.textContent = producto.nombre;
  modalProductPrice.textContent = producto.precio;
  modalProductDescription.textContent = producto.descripcion;
  modalWhatsAppLink.href = crearLinkWhatsApp(producto);

  productModal.classList.add("is-open");
  productModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modalCloseButton.focus();
}

function cerrarModalProducto() {
  productModal.classList.remove("is-open");
  productModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function scrollAlCatalogo() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  requestAnimationFrame(() => {
    catalogSection.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  });
}

function manejarRutas() {
  const hash = decodeURIComponent(window.location.hash || "#inicio").replace("#", "");

  if (hash === "catalogo") {
    renderCategorias();
    scrollAlCatalogo();
    return;
  }

  if (hash.startsWith("categoria-")) {
    renderProductosPorCategoria(hash.replace("categoria-", ""));
    scrollAlCatalogo();
    return;
  }

  if (hash === "inicio" || !hash) {
    renderCategorias();
  }
}

function closeMenu() {
  menuToggle.classList.remove("is-open");
  navLinks.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.classList.toggle("is-open");
  navLinks.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    closeMenu();
  }
});

catalogContent.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-product-view]");

  if (viewButton) {
    abrirModalProducto(viewButton.dataset.productView);
  }
});

productModal.addEventListener("click", (event) => {
  if (event.target.closest("[data-modal-close]")) {
    cerrarModalProducto();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && productModal.classList.contains("is-open")) {
    cerrarModalProducto();
  }
});

window.addEventListener("hashchange", manejarRutas);

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

renderHomeCategories();
renderCategorias();
manejarRutas();
