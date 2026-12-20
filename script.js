// ==========================================
// CONFIGURACIÓN PRINCIPAL
// ==========================================
// Catálogo de Productos (Puedes agregar, editar o eliminar productos aquí)
const products = [
    {
        id: 1,
        name: "Gleame Vasscuelow",
        shortFunction: "Suplemento líquido para la circulación, salud cardiovascular y energía física.",
        benefits: ["Estimula el flujo sanguíneo", "Fortalece el corazón", "Apoya el rendimiento físico", "Reduce la inflamación", "Cuida las arterias"],
        description: "Gleame Vasscuelow es un suplemento líquido formulado con extractos naturales como pimienta de cayena, espino, remolacha, cúrcuma y vitaminas K2/D3. Este producto apoya eficazmente la circulación sanguínea, fortalece la salud cardiovascular y aumenta el rendimiento físico diario. Sus componentes botánicos mejoran la oxigenación de los tejidos y reducen la inflamación arterial de forma limpia. Al ser elaborado con productos naturales, promueve el bienestar del corazón sin químicos ni añadidos sintéticos.",
        price: 29.99,
        promoPrice: 24.99,
        images: [
            "./files/GleameVasscuelow.jpg",
            "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85"
        ],
        video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    },
    {
        id: 2,
        name: "Genius Drops - Lingo Leap",
        shortFunction: "Gotas infantiles para el desarrollo neurológico, cognitivo y del lenguaje.",
        benefits: ["Estimula el habla", "Mejora la concentración y la memoria", "Calma la hiperactividad", "Apoya el sistema nervioso"],
        description: "Lingo Leap es una fórmula líquida que estimula el desarrollo del habla, la concentración y la memoria en niños desde los 2 años. Contiene extractos botánicos de Ginkgo Biloba, Bacopa Monnieri, Manzanilla y Gotu Kola, ideales para reducir la hiperactividad. Este suplemento es completamente libre de azúcares, colorantes y conservantes artificiales. Al estar elaborado con productos naturales, brinda un soporte suave y seguro para el sistema nervioso infantil.",
        price: 27.99,
        promoPrice: 24.99,
        images: [
            "./files/GeniusDrops.jpg",
            "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=700&q=85"
        ],
        video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    },
    {
        id: 3,
        name: "Para Patrol - JoySpring",
        shortFunction: "Gotas herbales para la limpieza digestiva y salud intestinal infantil.",
        benefits: ["Alivia molestias intestinales", "Equilibra la flora digestiva", "Reduce la fatiga", "Aporta hidratación natural"],
        description: "Para Patrol es un suplemento herbal en gotas diseñado para brindar una limpieza digestiva suave y restaurar la flora intestinal en niños. Su combinación de extractos de plantas medicinales, glicerina vegetal y sabor natural a frambuesa facilita su consumo diario. Es un producto vegano, libre de gluten, azúcar y aditivos artificiales. Gracias a que es elaborado con productos naturales, ayuda a calmar malestares estomacales cuidando la salud infantil.",
        price: 28.99,
        images: [
            "./files/ParaPatrol.jpg",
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
        name: "Calmify - JoySpring",
        shortFunction: "Suplemento líquido de magnesio y hierbas para relajación y enfoque infantil.",
        benefits: ["Promueve la calma sin somnolencia", "Disminuye el estrés", "Mejora la atención", "Relaja la musculatura"],
        description: "Calmify combina magnesio de alta absorción con flores de manzanilla, menta verde y pasiflora para favorecer el enfoque y la tranquilidad infantil. Está formulado especialmente para niños a partir de los 3 años que experimentan momentos de inquietud o estrés. Es un suplemento vegano, sin azúcar ni gluten, fácil de mezclar con alimentos o bebidas. Elaborado con productos naturales, apoya el sistema nervioso central de forma sutil y segura.",
        price: 24.99,
        promoPrice: 21.99,
        images: [
            "./files/Calmify.jpg",
            "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85&sat=-35",
            "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=700&q=85"
        ],
        video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    },
    {
        id: 5,
        name: "Colágeno Puro",
        shortFunction: "Suplemento alimenticio para el cuidado integral de piel, cabello, uñas y articulaciones.",
        benefits: ["Otorga firmeza a la piel", "Fortalece uñas y cabello", "Regenera tejidos conectivos", "Mejora la movilidad"],
        description: "Este suplemento contiene colágeno puro de origen natural, diseñado para incorporarse fácilmente en tu rutina diaria de nutrición y cuidado personal. Es una fórmula limpia, libre de gluten, sin azúcares añadidos ni lácteos, apta para personas con sensibilidades alimentarias. Aporta la estructura necesaria para mantener una piel firme, un cabello fuerte y articulaciones flexibles. Elaborado con productos naturales, promueve la regeneración celular y la salud articular integral.",
        price: 32.99,
        images: [
            "./files/Colageno.jpg",
            "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1589003077984-894e133dabad?auto=format&fit=crop&w=700&q=85",
            "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85&sat=-35",
            "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?auto=format&fit=crop&w=700&q=85&sat=-30"
        ],
        video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    },
    {
        id: 6,
        name: "Joint Health",
        shortFunction: "Cápsulas para la protección, nutrición y regeneración de las articulaciones.",
        benefits: ["Calma el dolor y la rigidez", "Reduce la inflamación", "Repara cartílagos", "Combate el daño oxidativo"],
        description: "Joint Health es un complejo articular formulado con glucosamina, MSM, cúrcuma y colágeno para recuperar la movilidad y flexibilidad locomotoras. Ayuda a reparar el cartílago desgastado, disminuir la inflamación tras el ejercicio y proteger los tejidos del estrés oxidativo. Sus cápsulas proporcionan nutrientes clave para mantener ligamentos y tendones en óptimas condiciones. Desarrollado con productos naturales, es la solución ideal para proteger el sistema articular diariamente.",
        price: 36.99,
        promoPrice: 32.99,
        images: ["./files/JointHealth.jpg","https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1471943311424-646960669fbc?auto=format&fit=crop&w=700&q=85"],
        video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    },
    {
        id: 7,
        name: "NEURAZENX",
        shortFunction: "Soporte liposomal antioxidante para la salud y protección del sistema nervioso.",
        benefits: ["Alivia molestias nerviosas", "Reduce el estrés oxidativo", "Combate la inflamación", "Optimiza la absorción"],
        description: "NEURAZENX es una avanzada fórmula liposomal que ayuda a mitigar sensaciones de hormigueo, ardor y fatiga en las terminaciones nerviosas. Incorpora piperina para maximizar la absorción de sus activos y ácido alfa lipoico para reducir el daño celular. Su tecnología liposomal minimiza cualquier tipo de irritación digestiva al consumirlo. Elaborado con productos naturales, es un potente antioxidante enfocado en proteger el sistema nervioso del envejecimiento.",
        price: 39.99,
        images: ["./files/Neurazenx.jpg","https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=700&q=85"],
        video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    },
    {
        id: 8,
        name: "Proteína Natural",
        shortFunction: "Suplemento nutricional para la recuperación muscular y el mantenimiento físico.",
        benefits: ["Repara las fibras musculares", "Favorece el aumento de masa magra", "Genera saciedad", "Aporta energía vital"],
        description: "La proteína es un nutriente fundamental que sirve para reparar los tejidos musculares y apoyar la síntesis proteica después de hacer ejercicio. Aporta un perfil completo de aminoácidos necesarios para fortalecer la masa muscular magra y mantener el tono corporal. Además, contribuye a la saciedad, ayudando a controlar el apetito a lo largo del día. Elaborada con productos naturales, es el aliado perfecto para la nutrición física diaria.",
        price: 34.99,
        promoPrice: 30.99,
        images: ["./files/Proteina.jpg","https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=85"],
        video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    },
    {
        id: 9,
        name: "Creatina Pura",
        shortFunction: "Suplemento de fuerza, rendimiento explosivo y volumen muscular.",
        benefits: ["Incrementa la fuerza máxima", "Retrasa la fatiga", "Mejora la potencia", "Apoya la función cerebral"],
        description: "La creatina es un compuesto orgánico que sirve para reponer las reservas de energía ATP en los músculos durante entrenamientos intensos. Ayuda a aumentar la fuerza, mejorar la potencia explosiva y retrasar la aparición del cansancio físico en cada sesión. Adicionalmente, promueve la hidratación celular muscular y brinda valiosos beneficios a la función cognitiva. Elaborada con productos naturales, optimiza el rendimiento deportivo de forma segura y eficaz.",
        price: 31.99,
        images: ["./files/Creatina.jpg","https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=700&q=85"],
        video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    },
    {
        id: 10,
        name: "Carbohidrato Energético",
        shortFunction: "Suplemento de recarga energética y reposición de glucógeno.",
        benefits: ["Brinda energía sostenida", "Evita el desgaste muscular", "Optimiza la resistencia", "Acelera la recuperación"],
        description: "Este suplemento de carbohidratos sirve para proporcionar combustible inmediato y constante al cuerpo durante la actividad física prolongada. Ayuda a reponer rápidamente las reservas de glucógeno gastadas en los músculos, evitando el cansancio y el catabolismo. Es fundamental para mantener niveles óptimos de glucosa y maximizar el rendimiento durante entrenamientos exigentes. Elaborado con productos naturales, asegura una digestión ligera y rápida absorción energética.",
        price: 26.99,
        promoPrice: 23.99,
        images: ["./files/Carbohidrato.jpg","https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=85"],
        video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    },
    {
        id: 11,
        name: "Magnesio + Colágeno",
        shortFunction: "Suplemento dual para el cuidado articular, relajación muscular y salud de la piel.",
        benefits: ["Previene calambres", "Mejora la elasticidad de tejidos", "Fortalece huesos", "Promueve el descanso reparador"],
        description: "Esta sinergia combina el mineral esencial magnesio con proteína de colágeno para brindar un cuidado integral a músculos, articulaciones y piel. El magnesio contribuye a la relajación muscular y reduce el cansancio, mientras el colágeno regenera los cartílagos y fortalece los tejidos. Es la fórmula ideal para prevenir calambres musculares y mantener la elasticidad corporal durante la actividad física. Elaborado con productos naturales, promueve el bienestar musculoesquelético y un descanso saludable.",
        price: 35.99,
        images: ["./files/Magnesio.jpg","https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=700&q=85"],
        video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    },
    {
        id: 12,
        name: "Super Liver",
        shortFunction: "Gotas líquidas para la desintoxicación hepática y soporte diario del hígado.",
        benefits: ["Depura toxinas del hígado", "Mejora la digestión", "Protege contra el daño oxidativo", "Promueve la vitalidad"],
        description: "Super Liver es un suplemento líquido formulado para brindar un soporte hepático integral y promover la desintoxicación diaria. Combina extractos botánicos potentes como diente de león, cúrcuma y jengibre para optimizar la función de filtrado del hígado. Ayuda a mejorar la digestión de las grasas, proteger las células hepáticas y reducir la inflamación sistémica. Elaborado con productos naturales, es una alternativa suave y efectiva para limpiar el organismo sin químicos nocivos.",
        price: 29.99,
        promoPrice: 26.99,
        images: ["./files/SuperLiver.jpg","https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=700&q=85"],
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
                <p class="product-desc">${product.shortFunction}</p>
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
                <div class="detail-benefits">
                    <h3>Beneficios</h3>
                    <ul>
                        ${product.benefits.map(benefit => `<li><i class="fas fa-check" aria-hidden="true"></i>${benefit}</li>`).join("")}
                    </ul>
                </div>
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