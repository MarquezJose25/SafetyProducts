// ==========================================
// CONFIGURACIÓN PRINCIPAL
// ==========================================
// Catálogo de Productos (Puedes agregar, editar o eliminar productos aquí)
const products = [
    {
        id: 1,
        name: "Yeast Infection",
        description: "Tratamiento oral para aliviar la irritación y el picor.",
        price: 19.99,
        promoPrice: 17.99,
        images: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85"
        ],
        video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    },
    {
        id: 2,
        name: "Nails Fungus",
        description: "Crema tópica para combatir la infección y fortalecer las uñas.",
        price: 19.99,
        promoPrice: 17.99,
        images: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=700&q=85"
        ],
        video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    },
    {
        id: 3,
        name: "Neurax",
        description: "Suplemento natural para mejorar la función cognitiva y la memoria.",
        price: 55.00,
        images: [
            "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1471943311424-646960669fbc?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=700&q=85"
        ],
        video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    },
    {
        id: 4,
        name: "Mochila Ejecutiva Impermeable",
        description: "Compartimento acolchado para laptop de 15.6 pulgadas y puerto USB.",
        price: 38.00,
        promoPrice: 34.00,
        images: [
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85&sat=-35",
            "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=700&q=85"
        ],
        video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    },
    {
        id: 5,
        name: "Altavoz Bluetooth Portátil",
        description: "Sonido envolvente 360°, bajos profundos y resistencia a salpicaduras.",
        price: 32.00,
        images: [
            "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1589003077984-894e133dabad?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85&sat=-35",
            "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?auto=format&fit=crop&w=700&q=85&sat=-30"
        ],
        video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    }
];

// Estado de la aplicación
let cart = []; // Almacena { id, name, price, quantity }
let guideCounter = parseInt(localStorage.getItem("orderGuideCounter")) || 1;

// ==========================================
// INICIALIZACIÓN
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initCompanyFactInteractions();
    renderCarousel();
    renderCatalog();
    initCarouselControls();
    initProductInteractions();
    updateGuideDisplay();
    
    document.getElementById("confirm-order-btn").addEventListener("click", handleConfirmOrder);
});

// ==========================================
// NAVEGACIÓN ENTRE VISTAS
// ==========================================
function initNavigation() {
    const navigation = {
        "btn-home": "view-home",
        "btn-catalog": "view-catalog",
        "btn-about": "view-about"
    };

    Object.entries(navigation).forEach(([buttonId, viewId]) => {
        document.getElementById(buttonId).addEventListener("click", () => showView(viewId, buttonId));
    });
}

function showView(viewId, activeButtonId = "") {
    document.querySelectorAll(".view-section").forEach(view => {
        view.classList.toggle("active", view.id === viewId);
    });
    document.querySelectorAll(".nav-btn").forEach(button => {
        button.classList.toggle("active", button.id === activeButtonId);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function initCompanyFactInteractions() {
    document.querySelectorAll(".company-fact").forEach(fact => {
        fact.addEventListener("pointerenter", () => {
            fact.open = true;
        });

        fact.addEventListener("pointerleave", () => {
            if (fact.dataset.pinned !== "true" && !fact.contains(document.activeElement)) {
                fact.open = false;
            }
        });

        fact.addEventListener("focusin", () => {
            fact.open = true;
        });

        fact.addEventListener("focusout", event => {
            if (fact.dataset.pinned !== "true" && !fact.contains(event.relatedTarget)) {
                fact.open = false;
            }
        });

        fact.querySelector("summary").addEventListener("click", event => {
            event.preventDefault();
            const shouldOpen = fact.dataset.pinned === "true" ? !fact.open : true;
            fact.open = shouldOpen;
            fact.dataset.pinned = String(shouldOpen);
        });
    });
}

// ==========================================
// RENDERIZADO DEL CARRUSEL Y CONTROL DE CANTIDAD
// ==========================================
function renderCarousel() {
    const carouselDefinitions = [
        { trackId: "product-carousel", products, scope: "home" },
        { trackId: "promotions-carousel", products: products.filter(product => product.promoPrice), scope: "promotion" },
        { trackId: "best-sellers-carousel", products: [3, 5, 4].map(id => products.find(product => product.id === id)), scope: "best-seller" }
    ];

    carouselDefinitions.forEach(({ trackId, products: carouselProducts, scope }) => {
        const track = document.getElementById(trackId);
        track.innerHTML = carouselProducts.map(product => renderProductCard(product, scope)).join("");
    });
}

function renderCatalog() {
    document.getElementById("catalog-grid").innerHTML = products
        .map(product => renderProductCard(product, "catalog"))
        .join("");
}

function renderProductCard(product, scope) {
    const media = product.images.map((image, index) => `
        <div class="media-slide${index === 0 ? " active" : ""}" data-media-index="${index}">
            <img src="${image}" alt="${product.name}, imagen ${index + 1}" loading="lazy">
        </div>
    `).join("");
    const videoIndex = product.images.length;

    return `
        <article class="product-card" data-product-card="${product.id}" tabindex="0" role="link" aria-label="Ver detalles de ${product.name}">
            <div class="card-gallery media-gallery" data-gallery-index="0">
                ${media}
                <div class="media-slide" data-media-index="${videoIndex}">
                    <video src="${product.video}" poster="${product.images[0]}" controls muted playsinline preload="none" aria-label="Video de ${product.name}"></video>
                    <span class="video-mark"><i class="fas fa-play" aria-hidden="true"></i> Video</span>
                </div>
                <button class="gallery-arrow gallery-prev" type="button" data-media-step="-1" aria-label="Medio anterior"><i class="fas fa-chevron-left" aria-hidden="true"></i></button>
                <button class="gallery-arrow gallery-next" type="button" data-media-step="1" aria-label="Medio siguiente"><i class="fas fa-chevron-right" aria-hidden="true"></i></button>
                <span class="gallery-count">1 / 6</span>
            </div>
            <div class="product-card-content">
                ${product.promoPrice ? `<span class="product-offer-badge">Promoción</span>` : ""}
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <p class="product-cart-status" data-cart-status="${product.id}" aria-live="polite" hidden></p>
                <div class="product-price">
                    ${product.promoPrice ? `<span class="product-price-previous">$${product.price.toFixed(2)}</span>` : ""}
                    <span>$${getProductPrice(product).toFixed(2)}</span>
                </div>
                <div class="card-actions">
                    <div class="qty-selector">
                        <button type="button" class="qty-btn" onclick="changeCardQty(${product.id}, -1, '${scope}-qty-${product.id}')" aria-label="Reducir cantidad">-</button>
                        <span class="qty-value" id="${scope}-qty-${product.id}">0</span>
                        <button type="button" class="qty-btn" onclick="changeCardQty(${product.id}, 1, '${scope}-qty-${product.id}')" aria-label="Aumentar cantidad">+</button>
                    </div>
                    <button type="button" class="btn-add-cart" onclick="addToCart(${product.id}, '${scope}-qty-${product.id}')">
                        <i class="fas fa-cart-plus" aria-hidden="true"></i> Agregar al carrito
                    </button>
                </div>
            </div>
        </article>
    `;
}

function renderProductDetail(product) {
    const mediaSlides = product.images.map((image, index) => `
        <div class="detail-media-slide${index === 0 ? " active" : ""}" data-detail-media="${index}">
            <img src="${image}" alt="${product.name}, imagen ${index + 1}">
        </div>
    `).join("");
    const videoIndex = product.images.length;
    const thumbnails = product.images.map((image, index) => `
        <button type="button" class="detail-thumbnail${index === 0 ? " active" : ""}" data-detail-index="${index}" aria-label="Ver imagen ${index + 1}">
            <img src="${image}" alt="" loading="lazy">
        </button>
    `).join("");

    document.getElementById("product-detail").innerHTML = `
        <button type="button" class="back-link" data-back-to-catalog><i class="fas fa-arrow-left" aria-hidden="true"></i> Volver al catálogo</button>
        <div class="detail-layout">
            <div class="detail-gallery">
                <div class="detail-media-stage">
                    ${mediaSlides}
                    <div class="detail-media-slide" data-detail-media="${videoIndex}">
                        <video src="${product.video}" poster="${product.images[0]}" controls playsinline preload="metadata" aria-label="Video de ${product.name}"></video>
                    </div>
                </div>
                <div class="detail-thumbnails" aria-label="Galería de medios">
                    ${thumbnails}
                    <button type="button" class="detail-thumbnail video-thumbnail" data-detail-index="${videoIndex}" aria-label="Ver video del producto">
                        <img src="${product.images[0]}" alt="" loading="lazy"><span><i class="fas fa-play" aria-hidden="true"></i> Video</span>
                    </button>
                </div>
            </div>
            <div class="detail-copy">
                <p class="eyebrow">DETALLE DEL PRODUCTO</p>
                <h1>${product.name}</h1>
                <p class="detail-price">
                    ${product.promoPrice ? `<del>$${product.price.toFixed(2)}</del> ` : ""}$${getProductPrice(product).toFixed(2)}
                </p>
                <p class="detail-description">${product.description}</p>
                <div class="detail-assurance"><i class="fas fa-check-circle" aria-hidden="true"></i> Entrega coordinada y atención personalizada</div>
                <div class="detail-actions">
                    <div class="qty-selector">
                        <button type="button" class="qty-btn" onclick="changeCardQty(${product.id}, -1, 'detail-qty-${product.id}')" aria-label="Reducir cantidad">-</button>
                        <span class="qty-value" id="detail-qty-${product.id}">0</span>
                        <button type="button" class="qty-btn" onclick="changeCardQty(${product.id}, 1, 'detail-qty-${product.id}')" aria-label="Aumentar cantidad">+</button>
                    </div>
                    <button type="button" class="btn-add-cart" onclick="addToCart(${product.id}, 'detail-qty-${product.id}')"><i class="fas fa-cart-plus" aria-hidden="true"></i> Agregar al carrito</button>
                </div>
            </div>
        </div>
    `;
}

function initProductInteractions() {
    document.addEventListener("click", event => {
        const stepButton = event.target.closest("[data-media-step]");
        if (stepButton) {
            const gallery = stepButton.closest(".media-gallery");
            const count = gallery.querySelectorAll(".media-slide").length;
            const current = Number(gallery.dataset.galleryIndex || 0);
            setCardGallerySlide(gallery, (current + Number(stepButton.dataset.mediaStep) + count) % count);
            return;
        }

        const detailThumbnail = event.target.closest("[data-detail-index]");
        if (detailThumbnail) {
            setDetailMedia(Number(detailThumbnail.dataset.detailIndex));
            return;
        }

        if (event.target.closest("[data-back-to-catalog]")) {
            showView("view-catalog", "btn-catalog");
            return;
        }

        if (event.target.closest(".media-gallery video")) return;

        const card = event.target.closest("[data-product-card]");
        if (card && !event.target.closest("button")) {
            openProductDetail(Number(card.dataset.productCard));
        }
    });

    document.addEventListener("keydown", event => {
        const card = event.target.closest("[data-product-card]");
        if (card && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            openProductDetail(Number(card.dataset.productCard));
        }
    });
}

function setCardGallerySlide(gallery, index) {
    gallery.dataset.galleryIndex = index;
    gallery.querySelectorAll(".media-slide").forEach(slide => {
        slide.classList.toggle("active", Number(slide.dataset.mediaIndex) === index);
    });
    gallery.querySelector(".gallery-count").textContent = `${index + 1} / 6`;
}

function setDetailMedia(index) {
    document.querySelectorAll("[data-detail-media]").forEach(slide => {
        slide.classList.toggle("active", Number(slide.dataset.detailMedia) === index);
        const video = slide.querySelector("video");
        if (video && !slide.classList.contains("active")) video.pause();
    });
    document.querySelectorAll("[data-detail-index]").forEach(thumbnail => {
        thumbnail.classList.toggle("active", Number(thumbnail.dataset.detailIndex) === index);
    });
}

function openProductDetail(productId) {
    const product = products.find(item => item.id === productId);
    if (!product) return;
    renderProductDetail(product);
    showView("view-product", "btn-catalog");
}

function initCarouselControls() {
    const carouselControls = [
        { trackId: "product-carousel", prevId: "prev-btn", nextId: "next-btn" },
        { trackId: "promotions-carousel", prevId: "promotions-prev-btn", nextId: "promotions-next-btn" },
        { trackId: "best-sellers-carousel", prevId: "best-sellers-prev-btn", nextId: "best-sellers-next-btn" }
    ];

    carouselControls.forEach(({ trackId, prevId, nextId }) => {
        const track = document.getElementById(trackId);
        document.getElementById(prevId).addEventListener("click", () => {
            track.scrollBy({ left: -300, behavior: "smooth" });
        });
        document.getElementById(nextId).addEventListener("click", () => {
            track.scrollBy({ left: 300, behavior: "smooth" });
        });
    });
}

function getProductPrice(product) {
    return product.promoPrice ?? product.price;
}

// Modifica el contador visual de la tarjeta (mínimo 0)
window.changeCardQty = function(productId, delta, quantityId = `home-qty-${productId}`) {
    const qtySpan = document.getElementById(quantityId);
    if (!qtySpan) return;
    let currentQty = parseInt(qtySpan.textContent);
    currentQty = Math.max(0, currentQty + delta);
    qtySpan.textContent = currentQty;
};

// ==========================================
// LÓGICA DEL CARRITO DE COMPRAS
// ==========================================
window.addToCart = function(productId, quantityId = `home-qty-${productId}`) {
    const qtySpan = document.getElementById(quantityId);
    if (!qtySpan) return;
    const selectedQty = parseInt(qtySpan.textContent);

    if (selectedQty <= 0) {
        alert("Por favor, selecciona una cantidad mayor a 0 antes de agregar.");
        return;
    }

    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += selectedQty;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: getProductPrice(product),
            quantity: selectedQty
        });
    }

    // Reiniciar el contador de la tarjeta a 0 después de agregar
    qtySpan.textContent = "0";
    renderCartSummary();
};

window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    renderCartSummary();
};

function renderCartSummary() {
    const tbody = document.getElementById("cart-items-body");
    const totalEl = document.getElementById("cart-total-amount");
    tbody.innerHTML = "";

    products.forEach(product => {
        const statuses = document.querySelectorAll(`[data-cart-status="${product.id}"]`);
        const cartItem = cart.find(item => item.id === product.id);
        statuses.forEach(status => {
            status.hidden = !cartItem;
            status.textContent = cartItem ? `Has agregado ${cartItem.quantity} al carrito.` : "";
        });
    });

    if (cart.length === 0) {
        tbody.innerHTML = `
            <tr class="empty-cart-msg">
                <td colspan="5">Aún no has agregado productos al carrito.</td>
            </tr>
        `;
        totalEl.textContent = "$0.00";
        return;
    }

    let grandTotal = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        grandTotal += subtotal;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${item.name}</td>
            <td><strong>${item.quantity}</strong></td>
            <td>$${item.price.toFixed(2)}</td>
            <td>$${subtotal.toFixed(2)}</td>
            <td>
                <button type="button" class="btn-remove-item" onclick="removeFromCart(${item.id})" title="Eliminar">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    totalEl.textContent = `$${grandTotal.toFixed(2)}`;
}

// ==========================================
// GENERACIÓN DE NÚMERO DE GUÍA INCREMENTAL
// ==========================================
function formatGuideNumber(num) {
    return `GUIA-${String(num).padStart(4, "0")}`;
}

function updateGuideDisplay() {
    document.getElementById("display-guide-number").textContent = formatGuideNumber(guideCounter);
}

// ==========================================
// CONFIRMACIÓN Y ENVÍO DEL PEDIDO POR WHATSAPP
// ==========================================
function handleConfirmOrder() {
    // 1. Validar que existan productos en el carrito
    if (cart.length === 0) {
        alert("Tu carrito está vacío. Agrega al menos un producto para confirmar el pedido.");
        return;
    }

    // 2. Validar campos del formulario
    const form = document.getElementById("customer-form");
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const fullname = document.getElementById("fullname").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const mainStreet = document.getElementById("main-street").value.trim();
    const houseNumber = document.getElementById("house-number").value.trim();
    const secStreet = document.getElementById("sec-street").value.trim();
    const reference = document.getElementById("reference").value.trim();

    // 3. Obtener número de guía actual e incrementar para el siguiente pedido
    const currentGuide = formatGuideNumber(guideCounter);
    guideCounter++;
    localStorage.setItem("orderGuideCounter", guideCounter);
    updateGuideDisplay();

    // 4. Preparar el pedido en un mensaje ordenado para WhatsApp
    const totalAmount = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const itemsText = cart.map((item, index) => {
        const subtotal = item.price * item.quantity;
        return `${index + 1}. ${item.name}\n   Cantidad: ${item.quantity}`;
    }).join("\n\n");

    const message = [
        `*NUEVO PEDIDO - ${currentGuide}*`,
        `Fecha: ${new Date().toLocaleString("es-EC")}`,
        "",
        "*DATOS DEL CLIENTE*",
        `Nombre: ${fullname}`,
        `Teléfono: ${phone}`,
        "",
        "*DIRECCIÓN DE ENTREGA*",
        `Calle principal: ${mainStreet}`,
        `Casa/Lote: ${houseNumber}`,
        `Calle secundaria: ${secStreet}`,
        `Referencia: ${reference}`,
        "",
        "*DETALLE DEL PEDIDO*",
        itemsText,
        "",
        `*TOTAL A PAGAR: $${totalAmount.toFixed(2)}*`
    ].join("\n");

    const whatsappUrl = `https://wa.me/593960423735?text=${encodeURIComponent(message)}`;

    // 5. Abrir WhatsApp con el pedido listo para revisar y enviar
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    // 6. Limpiar carrito y formulario tras procesar
    cart = [];
    renderCartSummary();
    form.reset();
}