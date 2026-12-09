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
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "Nails Fungus",
        description: "Crema tópica para combatir la infección y fortalecer las uñas.",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "Neurax",
        description: "Suplemento natural para mejorar la función cognitiva y la memoria.",
        price: 55.00,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "Mochila Ejecutiva Impermeable",
        description: "Compartimento acolchado para laptop de 15.6 pulgadas y puerto USB.",
        price: 38.00,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "Altavoz Bluetooth Portátil",
        description: "Sonido envolvente 360°, bajos profundos y resistencia a salpicaduras.",
        price: 32.00,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=500&q=80"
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
    renderCarousel();
    initCarouselControls();
    updateGuideDisplay();
    
    document.getElementById("confirm-order-btn").addEventListener("click", handleConfirmOrder);
});

// ==========================================
// NAVEGACIÓN ENTRE PANTALLAS (HOME / ABOUT US)
// ==========================================
function initNavigation() {
    const btnHome = document.getElementById("btn-home");
    const btnAbout = document.getElementById("btn-about");
    const viewHome = document.getElementById("view-home");
    const viewAbout = document.getElementById("view-about");

    btnHome.addEventListener("click", () => {
        btnHome.classList.add("active");
        btnAbout.classList.remove("active");
        viewHome.classList.add("active");
        viewAbout.classList.remove("active");
    });

    btnAbout.addEventListener("click", () => {
        btnAbout.classList.add("active");
        btnHome.classList.remove("active");
        viewAbout.classList.add("active");
        viewHome.classList.remove("active");
    });
}

// ==========================================
// RENDERIZADO DEL CARRUSEL Y CONTROL DE CANTIDAD
// ==========================================
function renderCarousel() {
    const track = document.getElementById("product-carousel");
    track.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-desc">${product.description}</p>
            <p class="product-cart-status" id="cart-status-${product.id}" aria-live="polite" hidden></p>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            
            <div class="card-actions">
                <div class="qty-selector">
                    <button type="button" class="qty-btn" onclick="changeCardQty(${product.id}, -1)">-</button>
                    <span class="qty-value" id="qty-${product.id}">0</span>
                    <button type="button" class="qty-btn" onclick="changeCardQty(${product.id}, 1)">+</button>
                </div>
                <button type="button" class="btn-add-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Agregar al carrito
                </button>
            </div>
        `;
        track.appendChild(card);
    });
}

function initCarouselControls() {
    const track = document.getElementById("product-carousel");
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");

    prevBtn.addEventListener("click", () => {
        track.scrollBy({ left: -300, behavior: "smooth" });
    });

    nextBtn.addEventListener("click", () => {
        track.scrollBy({ left: 300, behavior: "smooth" });
    });
}

// Modifica el contador visual de la tarjeta (mínimo 0)
window.changeCardQty = function(productId, delta) {
    const qtySpan = document.getElementById(`qty-${productId}`);
    let currentQty = parseInt(qtySpan.textContent);
    currentQty = Math.max(0, currentQty + delta);
    qtySpan.textContent = currentQty;
};

// ==========================================
// LÓGICA DEL CARRITO DE COMPRAS
// ==========================================
window.addToCart = function(productId) {
    const qtySpan = document.getElementById(`qty-${productId}`);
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
            price: product.price,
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
        const status = document.getElementById(`cart-status-${product.id}`);
        const cartItem = cart.find(item => item.id === product.id);
        status.hidden = !cartItem;
        status.textContent = cartItem ? `Has agregado ${cartItem.quantity} al carrito.` : "";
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
        return `${index + 1}. ${item.name}\n   Cantidad: ${item.quantity} | P. unitario: $${item.price.toFixed(2)} | Subtotal: $${subtotal.toFixed(2)}`;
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