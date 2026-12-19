/* =========================================
   ATELIER — SHOPPING APPLICATION
   Vanilla JavaScript / LocalStorage
========================================= */

/* =========================================
   01. PRODUCT DATA
========================================= */

const products = [
    {
        id: 1,
        brand: "ATELIER ESSENTIALS",
        name: "Classic White Cotton Tee",
        price: 799,
        mrp: 1299,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=750&q=85",
        badge: "BESTSELLER",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
        id: 2,
        brand: "ATELIER ESSENTIALS",
        name: "Essential Black Oversized Tee",
        price: 999,
        mrp: 1599,
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=750&q=85",
        badge: "NEW",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 3,
        brand: "URBAN THEORY",
        name: "Premium Graphic T-Shirt",
        price: 899,
        mrp: 1399,
        image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=750&q=85",
        badge: "",
        sizes: ["M", "L", "XL", "XXL"]
    },
    {
        id: 4,
        brand: "ATELIER STUDIO",
        name: "Relaxed Fit Grey Tee",
        price: 749,
        mrp: 1199,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=750&q=85",
        badge: "SALE",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 5,
        brand: "URBAN THEORY",
        name: "Vintage Washed T-Shirt",
        price: 1099,
        mrp: 1799,
        image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=750&q=85",
        badge: "TRENDING",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
        id: 6,
        brand: "ATELIER ESSENTIALS",
        name: "Everyday White Tee",
        price: 699,
        mrp: 1099,
        image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=750&q=85",
        badge: "",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 7,
        brand: "STREET CULTURE",
        name: "Oversized Streetwear Tee",
        price: 949,
        mrp: 1499,
        image: "https://images.unsplash.com/photo-1627225924765-552d49cf47ad?auto=format&fit=crop&w=750&q=85",
        badge: "NEW",
        sizes: ["M", "L", "XL", "XXL"]
    },
    {
        id: 8,
        brand: "ATELIER STUDIO",
        name: "Minimal Cotton T-Shirt",
        price: 849,
        mrp: 1299,
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=750&q=85",
        badge: "",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 9,
        brand: "STREET CULTURE",
        name: "Typography Print Tee",
        price: 999,
        mrp: 1699,
        image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=750&q=85",
        badge: "POPULAR",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
        id: 10,
        brand: "ATELIER ESSENTIALS",
        name: "Classic Casual Tee",
        price: 1199,
        mrp: 1899,
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=750&q=85",
        badge: "PREMIUM",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 11,
        brand: "URBAN THEORY",
        name: "Relaxed Graphic Tee",
        price: 899,
        mrp: 1499,
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=750&q=85",
        badge: "SALE",
        sizes: ["M", "L", "XL"]
    },
    {
        id: 12,
        brand: "ATELIER STUDIO",
        name: "Essential Everyday Tee",
        price: 799,
        mrp: 1299,
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=750&q=85",
        badge: "",
        sizes: ["S", "M", "L", "XL", "XXL"]
    }
];


/* =========================================
   02. DOM REFERENCES
========================================= */

const productGrid = document.getElementById("productGrid");
const sortSelect = document.getElementById("sortProducts");
const productCount = document.getElementById("productCount");

const cartPageElement = document.getElementById("cartPage");
const cartItemsElement = document.getElementById("cartItems");
const cartContentElement = document.getElementById("cartContent");
const emptyCartElement = document.getElementById("emptyCart");
const deliveryMessageElement = document.getElementById("deliveryMessage");
const categorySection = document.getElementById("categorySection");
const collectionSection = document.getElementById("mens-tshirts");
const couponPage = document.getElementById("couponPage");
const productFeedback = document.getElementById("productFeedback");


/* =========================================
   03. UTILITY FUNCTIONS
========================================= */

const currencyFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
});

function formatPrice(amount) {
    return currencyFormatter.format(Number(amount) || 0);
}

function calculateDiscount(price, mrp) {
    if (!mrp || mrp <= 0) return 0;
    return Math.round(((mrp - price) / mrp) * 100);
}

function getProductById(productId) {
    return products.find(product => product.id === Number(productId));
}


/* =========================================
   04. CART STORAGE
========================================= */

const CART_STORAGE_KEY = "atelierCart";

function getCart() {
    try {
        const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");

        if (!Array.isArray(savedCart)) return [];

        // Keep only valid cart entries. This also protects the UI
        // if an old or malformed value exists in LocalStorage.
        return savedCart.filter(item => {
            const product = getProductById(item.productId);
            return product &&
                product.sizes.includes(item.size) &&
                Number.isInteger(item.quantity) &&
                item.quantity > 0;
        });
    } catch (error) {
        console.error("Could not read the saved cart:", error);
        return [];
    }
}

function saveCart(cart) {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
        updateBagCount();
    } catch (error) {
        console.error("Could not save the cart:", error);
        showProductFeedback("Unable to save your bag. Please check browser storage.");
    }
}

function updateBagCount() {
    const bagCount = document.querySelector(".bag-count");
    const bagLink = document.querySelector(".bag-icon");
    if (!bagCount) return;

    const totalItems = getCart().reduce((total, item) => total + item.quantity, 0);
    bagCount.textContent = totalItems;

    if (bagLink) {
        bagLink.setAttribute(
            "aria-label",
            `Shopping bag, ${totalItems} ${totalItems === 1 ? "item" : "items"}`
        );
    }
}


/* =========================================
   05. PRODUCT LISTING & SORTING
========================================= */

function getSortedProducts() {
    const brand = document.getElementById("filterBrand") ? document.getElementById("filterBrand").value : "all";
    const query = (document.getElementById("searchProducts") ? document.getElementById("searchProducts").value : "").trim().toLowerCase();
    const displayedProducts = products.filter(p =>
        (brand === "all" || p.brand === brand) && `${p.name} ${p.brand}`.toLowerCase().includes(query));
    const sortValue = sortSelect ? sortSelect.value : "featured";

    switch (sortValue) {
        case "price-low":
            displayedProducts.sort((a, b) => a.price - b.price);
            break;
        case "price-high":
            displayedProducts.sort((a, b) => b.price - a.price);
            break;
        case "discount":
            displayedProducts.sort((a, b) =>
                calculateDiscount(b.price, b.mrp) - calculateDiscount(a.price, a.mrp)
            );
            break;
        default:
            // Keep the original order for Featured.
            break;
    }

    return displayedProducts;
}

function renderProducts() {
    if (!productGrid) return;

    if (productsLoading) {
        productGrid.innerHTML = Array(8).fill('<div class="product-skeleton"></div>').join("");
        return;
    }

    const displayedProducts = getSortedProducts();

    if (displayedProducts.length === 0) {
        if (productCount) productCount.textContent = "0 PRODUCTS";
        productGrid.innerHTML = `<div class="grid-empty"><h3>No pieces found.</h3><p>Nothing matches that search or brand.</p><button type="button" class="flow-btn" data-flow="clearFilters">CLEAR FILTERS</button></div>`;
        return;
    }

    if (productCount) {
        productCount.textContent = `${displayedProducts.length} PRODUCTS`;
    }

    productGrid.innerHTML = displayedProducts.map(product => {
        const discount = calculateDiscount(product.price, product.mrp);
        const badgeMarkup = product.badge
            ? `<span class="product-badge ${product.badge === "SALE" ? "sale" : ""}">${product.badge}</span>`
            : "";

        const sizesMarkup = product.sizes.map(size => `
            <button
                type="button"
                class="size-option"
                data-size="${size}"
                aria-pressed="false"
                aria-label="Select size ${size}">
                ${size}
            </button>
        `).join("");

        return `
            <article class="product-card" data-product-id="${product.id}">
                <div class="product-media">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    ${badgeMarkup}

                    <div class="quick-shop">
                        <span class="quick-shop-label">CHOOSE YOUR SIZE</span>
                        <div class="size-options">${sizesMarkup}</div>
                        <button type="button" class="add-to-bag" disabled>
                            SELECT A SIZE
                        </button>
                    </div>
                </div>

                <div class="product-details">
                    <p class="product-brand">${product.brand}</p>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-pricing">
                        <span class="product-price">${formatPrice(product.price)}</span>
                        <span class="product-mrp">${formatPrice(product.mrp)}</span>
                        <span class="product-discount">${discount}% OFF</span>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}


/* =========================================
   06. PRODUCT INTERACTIONS
========================================= */

function handleProductGridClick(event) {
    const sizeButton = event.target.closest(".size-option");

    if (sizeButton) {
        const productCard = sizeButton.closest(".product-card");
        if (!productCard) return;

        productCard.querySelectorAll(".size-option").forEach(button => {
            button.classList.remove("is-selected");
            button.setAttribute("aria-pressed", "false");
        });

        sizeButton.classList.add("is-selected");
        sizeButton.setAttribute("aria-pressed", "true");
        productCard.dataset.selectedSize = sizeButton.dataset.size;

        const addButton = productCard.querySelector(".add-to-bag");
        addButton.disabled = false;
        addButton.textContent = `ADD SIZE ${sizeButton.dataset.size}`;
        return;
    }

    const addButton = event.target.closest(".add-to-bag");
    if (!addButton) return;

    const productCard = addButton.closest(".product-card");
    if (!productCard) return;

    const productId = Number(productCard.dataset.productId);
    const selectedSize = productCard.dataset.selectedSize;
    const product = getProductById(productId);

    if (!product || !selectedSize) {
        showProductFeedback("Please choose a size first.");
        return;
    }

    const cart = getCart();
    const existingItem = cart.find(item =>
        item.productId === productId && item.size === selectedSize
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            productId,
            size: selectedSize,
            quantity: 1
        });
    }

    saveCart(cart);
    showProductFeedback(`${product.name} · Size ${selectedSize} added to your bag.`);

    addButton.textContent = "ADDED ✓";
    window.setTimeout(() => {
        if (addButton.isConnected) {
            addButton.textContent = `ADD SIZE ${selectedSize}`;
        }
    }, 1200);
}

let feedbackTimer;

function showProductFeedback(message, withUndo = false) {
    if (!productFeedback) return;

    productFeedback.textContent = message;
    if (withUndo) {
        const undo = document.createElement("button");
        undo.type = "button"; undo.className = "undo-btn"; undo.dataset.flow = "undo"; undo.textContent = "UNDO";
        productFeedback.append(undo);
    }
    productFeedback.classList.add("show");

    window.clearTimeout(feedbackTimer);
    feedbackTimer = window.setTimeout(() => {
        productFeedback.classList.remove("show");
    }, withUndo ? 5000 : 2400);
}


/* =========================================
   07. CART RENDERING
========================================= */

function renderCart() {
    if (!cartItemsElement || !cartContentElement || !emptyCartElement) return;

    const cart = getCart();
    const detailedCart = cart.map(item => ({
        ...item,
        product: getProductById(item.productId)
    })).filter(item => item.product);

    const itemCount = detailedCart.reduce((total, item) => total + item.quantity, 0);
    const countLabel = document.getElementById("cartItemCountLabel");

    if (countLabel) {
        countLabel.textContent = `${itemCount} ${itemCount === 1 ? "PIECE" : "PIECES"}`;
    }

    if (detailedCart.length === 0) {
        cartContentElement.hidden = true;
        emptyCartElement.hidden = false;
        if (deliveryMessageElement) deliveryMessageElement.hidden = true;
        resetCartSummary();
        return;
    }

    cartContentElement.hidden = false;
    emptyCartElement.hidden = true;
    if (deliveryMessageElement) deliveryMessageElement.hidden = false;

    cartItemsElement.innerHTML = detailedCart.map(item => {
        const product = item.product;
        const lineTotal = product.price * item.quantity;

        return `
            <article class="cart-item" data-product-id="${product.id}" data-size="${item.size}">
                <div class="cart-product">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        class="cart-product-image"
                        loading="lazy">
                    <div class="cart-product-info">
                        <p class="cart-product-brand">${product.brand}</p>
                        <h3 class="cart-product-name">${product.name}</h3>
                        <label class="cart-size-label">Size
                            <select class="cart-size-select" data-product-id="${product.id}" data-size="${item.size}" aria-label="Change size for ${product.name}">
                                ${product.sizes.map(s => `<option ${s === item.size ? "selected" : ""}>${s}</option>`).join("")}
                            </select></label>
                        <p class="cart-product-price">${formatPrice(product.price)} each</p>
                        <button
                            type="button"
                            class="remove-item"
                            data-cart-action="remove"
                            data-product-id="${product.id}"
                            data-size="${item.size}">
                            REMOVE
                        </button>
                    </div>
                </div>

                <div class="cart-quantity" aria-label="Quantity controls for ${product.name}, size ${item.size}">
                    <button
                        type="button"
                        aria-label="Decrease quantity"
                        data-cart-action="decrease"
                        data-product-id="${product.id}"
                        data-size="${item.size}">−</button>
                    <span aria-live="polite">${item.quantity}</span>
                    <button
                        type="button"
                        aria-label="Increase quantity"
                        data-cart-action="increase"
                        data-product-id="${product.id}"
                        data-size="${item.size}">+</button>
                </div>

                <div class="cart-line-total">${formatPrice(lineTotal)}</div>
            </article>
        `;
    }).join("");

    calculateCartPrices(detailedCart);
}


/* =========================================
   08. CART PRICE CALCULATIONS
========================================= */

function calculateCartPrices() {
    const { totalMrp, subtotal, productDiscount, coupon, couponDiscount, deliveryFee, totalPayable } = computeTotals();
    renderCouponBox(coupon, couponDiscount, productDiscount + couponDiscount);

    document.getElementById("cartMrp").textContent = formatPrice(totalMrp);
    document.getElementById("cartProductDiscount").textContent = `-${formatPrice(productDiscount)}`;
    document.getElementById("cartSubtotal").textContent = formatPrice(subtotal);
    document.getElementById("cartCouponDiscount").textContent = `-${formatPrice(couponDiscount)}`;
    document.getElementById("cartDelivery").textContent = deliveryFee === 0
        ? "FREE"
        : formatPrice(deliveryFee);
    document.getElementById("cartTotal").textContent = formatPrice(totalPayable);

    if (deliveryMessageElement) {
        if (deliveryFee === 0) {
            deliveryMessageElement.textContent = "✓ You have unlocked complimentary delivery.";
            deliveryMessageElement.classList.add("unlocked");
        } else {
            const remaining = 1000 - subtotal;
            deliveryMessageElement.textContent = `Add ${formatPrice(remaining)} more to unlock complimentary delivery.`;
            deliveryMessageElement.classList.remove("unlocked");
        }
    }
}

function resetCartSummary() {
    const zeroFields = [
        "cartMrp",
        "cartSubtotal",
        "cartCouponDiscount",
        "cartTotal"
    ];

    zeroFields.forEach(id => {
        const element = document.getElementById(id);
        if (element) element.textContent = formatPrice(0);
    });

    const discount = document.getElementById("cartProductDiscount");
    if (discount) discount.textContent = `-${formatPrice(0)}`;

    const delivery = document.getElementById("cartDelivery");
    if (delivery) delivery.textContent = formatPrice(0);
}


/* =========================================
   09. CART INTERACTIONS
========================================= */

function handleCartClick(event) {
    const button = event.target.closest("[data-cart-action]");
    if (!button) return;

    const action = button.dataset.cartAction;
    const productId = Number(button.dataset.productId);
    const size = button.dataset.size;
    const cart = getCart();

    const itemIndex = cart.findIndex(item =>
        item.productId === productId && item.size === size
    );

    if (itemIndex === -1) return;

    if (action === "increase") {
        cart[itemIndex].quantity += 1;
    } else if (action === "decrease") {
        cart[itemIndex].quantity = Math.max(1, cart[itemIndex].quantity - 1);
    } else if (action === "remove") {
        lastRemoved = { item: cart[itemIndex], index: itemIndex };
        cart.splice(itemIndex, 1);
        showProductFeedback("Removed from your bag.", true);
    } else {
        return;
    }

    saveCart(cart);
    renderCart();
}


/* =========================================
   10. SIMPLE HASH-BASED NAVIGATION
========================================= */

function handlePageNavigation() {
    const route = window.location.hash || "#home";
    const pages = { "#cart": cartPageElement, "#coupons": couponPage, "#checkout": checkoutPage, "#success": successPage };
    const isHomePage = !pages[route];

    categorySection.hidden = !isHomePage;
    collectionSection.hidden = !isHomePage;
    Object.entries(pages).forEach(([hash, el]) => { el.hidden = hash !== route; });

    if (route === "#cart") renderCart();
    else if (route === "#coupons") renderCouponPage();
    else if (route === "#checkout") renderCheckout();
    else if (route === "#success") renderSuccess();

    if (!isHomePage) {
        window.scrollTo({ top: 0, behavior: "auto" });
    } else if (route === "#shop") {
        window.requestAnimationFrame(() => collectionSection.scrollIntoView({ behavior: "smooth", block: "start" }));
    } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // Close the mobile menu after navigation.
    const mobileMenu = document.querySelector(".mobile-menu");
    if (mobileMenu) mobileMenu.open = false;
}


/* =========================================
   12. COUPONS, FILTERS & PRICING (shared by every screen)
========================================= */

const COUPONS = [
    { code: "FLAT200", title: "Flat ₹200 off", desc: "₹200 off on bags of ₹1,499 or more.", type: "flat", value: 200, minOrder: 1499, expiry: "2027-03-31" },
    { code: "WELCOME15", title: "15% off, up to ₹300", desc: "A first-order welcome: 15% off your subtotal.", type: "pct", value: 15, cap: 300, minOrder: 999, expiry: "2027-02-28" },
    { code: "BIG500", title: "Flat ₹500 off", desc: "Stock up and save on bags above ₹3,000.", type: "flat", value: 500, minOrder: 3000, expiry: "2027-06-30" },
    { code: "EXTRA10", title: "10% off, up to ₹150", desc: "A little extra on any bag of ₹500 or more.", type: "pct", value: 10, cap: 150, minOrder: 500, expiry: "2027-01-31" },
    { code: "FESTIVE99", title: "Flat ₹99 off", desc: "A festive offer that has already ended.", type: "flat", value: 99, minOrder: 0, expiry: "2026-11-30" }
];
const COUPON_KEY = "atelierCoupon";
const ORDER_KEY = "atelierOrder";
let productsLoading = true;
let lastRemoved = null;

const checkoutPage = document.getElementById("checkoutPage");
const successPage = document.getElementById("successPage");

const getCouponCode = () => localStorage.getItem(COUPON_KEY);
const clearCoupon = () => localStorage.removeItem(COUPON_KEY);
const formatDate = iso => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const escapeHtml = text => String(text).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Returns a reason string if the coupon cannot be used, or "" if it can.
function couponIssue(coupon, subtotal) {
    if (coupon.expiry < new Date().toISOString().slice(0, 10)) return `Expired on ${formatDate(coupon.expiry)}`;
    if (subtotal < coupon.minOrder) return `Add ${formatPrice(coupon.minOrder - subtotal)} more to unlock`;
    return "";
}

function couponValue(coupon, subtotal) {
    const amount = coupon.type === "flat" ? coupon.value : Math.min(Math.round(subtotal * coupon.value / 100), coupon.cap);
    return Math.min(amount, subtotal);
}

// One function decides every total, so the bag, coupons, checkout and success always agree.
function computeTotals() {
    let totalMrp = 0, subtotal = 0, count = 0;
    getCart().forEach(item => {
        const product = getProductById(item.productId);
        totalMrp += product.mrp * item.quantity;
        subtotal += product.price * item.quantity;
        count += item.quantity;
    });

    let coupon = COUPONS.find(c => c.code === getCouponCode()) || null;
    if (coupon && couponIssue(coupon, subtotal)) {
        clearCoupon();
        showProductFeedback(`${coupon.code} was removed: your bag no longer qualifies.`);
        coupon = null;
    }

    const couponDiscount = coupon ? couponValue(coupon, subtotal) : 0;
    const deliveryFee = subtotal === 0 || subtotal > 999 ? 0 : 49;
    return {
        count, totalMrp, subtotal, coupon, couponDiscount, deliveryFee,
        productDiscount: totalMrp - subtotal,
        totalPayable: subtotal - couponDiscount + deliveryFee
    };
}

function renderCouponBox(coupon, discount, saved) {
    const box = document.getElementById("couponBox");
    if (box) {
        box.innerHTML = coupon
            ? `<div><strong>${coupon.code} applied</strong><p>You save ${formatPrice(discount)}</p></div>
               <button type="button" class="coupon-remove" data-flow="removeCoupon">REMOVE</button>`
            : `<div><strong>Something extra?</strong><p>Apply a little more savings.</p></div><a href="#coupons">FIND OFFERS ↗</a>`;
    }
    const note = document.getElementById("savingNote");
    if (note) note.textContent = saved > 0 ? `✦ You're saving ${formatPrice(saved)} on this order` : "";
}

const stepsHtml = active => `<div class="cart-steps" aria-label="Checkout progress">${["01 BAG", "02 COUPONS", "03 CHECKOUT"]
    .map((label, i) => `<span class="${i + 1 === active ? "active-step" : ""}">${label}</span>`).join("")}</div>`;

const flowHeading = (crumb, eyebrow, title, sub, backLink) => `
    <div class="cart-breadcrumb">${crumb}</div>
    <div class="cart-heading"><div><p class="cart-eyebrow">${eyebrow}</p><h1>${title}<span>.</span></h1><p class="cart-subtitle">${sub}</p></div>
    <div class="cart-heading-meta"><a href="${backLink[0]}" class="continue-link">${backLink[1]}</a></div></div>`;

function changeCartSize(productId, oldSize, newSize) {
    const cart = getCart();
    const item = cart.find(i => i.productId === productId && i.size === oldSize);
    if (!item) return;
    const twin = cart.find(i => i !== item && i.productId === productId && i.size === newSize);
    if (twin) { twin.quantity += item.quantity; cart.splice(cart.indexOf(item), 1); } else { item.size = newSize; }
    saveCart(cart);
    renderCart();
}

/* ---------- 03 coupons screen ---------- */

function renderCouponPage(message = "") {
    const t = computeTotals();
    if (!t.count) { window.location.hash = "#cart"; return; }

    const rows = COUPONS.map(coupon => ({ coupon, issue: couponIssue(coupon, t.subtotal) }));
    const usable = rows.filter(r => !r.issue);
    const best = usable.length
        ? usable.reduce((a, b) => couponValue(b.coupon, t.subtotal) > couponValue(a.coupon, t.subtotal) ? b : a).coupon
        : null;

    const card = ({ coupon, issue }) => `
        <article class="offer-card ${issue ? "is-off" : ""}">
            ${best && coupon === best ? '<span class="offer-best">BEST OFFER</span>' : ""}
            <div class="offer-top"><span class="offer-code">${coupon.code}</span>
                <button type="button" class="text-btn" data-flow="copy" data-v="${coupon.code}">COPY CODE</button></div>
            <h3>${coupon.title}</h3><p>${coupon.desc}</p>
            <details><summary>TERMS</summary><p>Minimum order ${formatPrice(coupon.minOrder)} · valid till ${formatDate(coupon.expiry)} · one coupon per order.</p></details>
            ${issue
                ? `<p class="offer-why">✕ ${issue}</p>`
                : `<button type="button" class="flow-btn" data-flow="apply" data-v="${coupon.code}">${getCouponCode() === coupon.code ? "APPLIED ✓" : `APPLY · SAVE ${formatPrice(couponValue(coupon, t.subtotal))}`}</button>`}
        </article>`;

    couponPage.innerHTML = `
        ${flowHeading("ATELIER / OFFERS", "ATELIER / SAVINGS", "Find your offer", `Your bag subtotal is ${formatPrice(t.subtotal)}. One coupon at a time.`, ["#cart", "← BACK TO BAG"])}
        ${stepsHtml(2)}
        <div class="code-form"><label for="couponInput" class="visually-hidden">Coupon code</label>
            <input id="couponInput" placeholder="ENTER COUPON CODE" autocomplete="off" aria-describedby="couponError">
            <button type="button" class="flow-btn" data-flow="manual">APPLY</button></div>
        <p class="flow-err" id="couponError" role="alert">${message}</p>
        <h2 class="offer-heading">AVAILABLE (${usable.length})</h2>
        <div class="offer-grid">${usable.map(card).join("") || "<p>Nothing unlocked yet. Add more to your bag.</p>"}</div>
        <h2 class="offer-heading">UNAVAILABLE</h2>
        <div class="offer-grid">${rows.filter(r => r.issue).map(card).join("")}</div>`;
}

/* =========================================
   13. CHECKOUT & PAYMENT (all mocked: nothing is stored or sent)
========================================= */

const BANKS = ["HDFC Bank", "SBI", "ICICI Bank", "Axis Bank", "Kotak", "Bank of Baroda", "PNB", "Canara Bank", "Yes Bank", "IDFC First"];
const validators = {
    upi: v => /^[\w.-]{2,}@[a-z]{2,}$/i.test(v) ? "" : "Enter a valid UPI ID, like name@bank",
    num: v => v.replace(/\s/g, "").length === 16 ? "" : "Card number must be 16 digits",
    exp: v => {
        const m = v.match(/^(\d\d)\/(\d\d)$/);
        if (!m || +m[1] < 1 || +m[1] > 12) return "Use the format MM/YY";
        const now = new Date(), yy = now.getFullYear() % 100;
        return +m[2] > yy || (+m[2] === yy && +m[1] >= now.getMonth() + 1) ? "" : "This card has expired";
    },
    cvv: v => /^\d{3}$/.test(v) ? "" : "CVV is 3 digits",
    name: v => v.trim().length >= 3 ? "" : "Enter the name on the card"
};
const cardBrand = n => {
    n = n.replace(/\s/g, "");
    if (/^4/.test(n)) return "VISA";
    if (/^(5[1-5]|2[2-7])/.test(n)) return "MASTERCARD";
    if (/^(60|65|81|82|508)/.test(n)) return "RUPAY";
    return "";
};

const pay = {
    method: localStorage.getItem("atelierPayMethod") || "upi",
    f: {}, busy: false, error: "", addNew: false, addrIndex: 0,
    addresses: JSON.parse(localStorage.getItem("atelierAddresses") || "null") ||
        [{ name: "Aarav Sharma", line: "12, Gandhi Road, Nashik, Maharashtra", pin: "422001" }]
};

function isPaymentValid() {
    const f = pay.f;
    if (pay.method === "upi") return !!f.app || !validators.upi(f.upi || "");
    if (pay.method === "card") return ["num", "exp", "cvv", "name"].every(k => !validators[k](f[k] || ""));
    if (pay.method === "nb") return !!f.bank;
    return computeTotals().totalPayable < 5000;
}

function renderCheckout() {
    const t = computeTotals();
    if (!t.count) { window.location.hash = "#cart"; return; }
    const f = pay.f;
    const methods = [["upi", "UPI"], ["card", "CARD"], ["nb", "NET BANKING"], ["cod", "CASH ON DELIVERY"]];
    const panels = {
        upi: `<div class="chip-row">${["Google Pay", "PhonePe", "Paytm"].map(a => `<button type="button" class="chip-btn" data-flow="upiapp" data-v="${a}" aria-pressed="${f.app === a}">${a}</button>`).join("")}</div>
              <div class="flow-field"><label for="upiId">OR ENTER UPI ID</label><input id="upiId" data-f="upi" value="${escapeHtml(f.upi || "")}" placeholder="name@bank" autocomplete="off"><span class="flow-err" id="e-upi"></span></div>`,
        card: `<p class="pay-note">Demo only. Use a fake number. Nothing is stored.</p>
              <div class="flow-field"><label for="cardNum">CARD NUMBER <b id="cardBrand"></b></label><input id="cardNum" data-f="num" inputmode="numeric" autocomplete="off" placeholder="1234 5678 9012 3456" value="${escapeHtml(f.num || "")}"><span class="flow-err" id="e-num"></span></div>
              <div class="two-col"><div class="flow-field"><label for="cardExp">EXPIRY</label><input id="cardExp" data-f="exp" inputmode="numeric" autocomplete="off" placeholder="MM/YY" value="${escapeHtml(f.exp || "")}"><span class="flow-err" id="e-exp"></span></div>
              <div class="flow-field"><label for="cardCvv">CVV</label><input id="cardCvv" data-f="cvv" type="password" inputmode="numeric" autocomplete="off" placeholder="•••" value="${escapeHtml(f.cvv || "")}"><span class="flow-err" id="e-cvv"></span></div></div>
              <div class="flow-field"><label for="cardName">NAME ON CARD</label><input id="cardName" data-f="name" autocomplete="off" value="${escapeHtml(f.name || "")}"><span class="flow-err" id="e-name"></span></div>`,
        nb: `<div class="chip-row">${BANKS.slice(0, 4).map(b => `<button type="button" class="chip-btn" data-flow="bank" data-v="${b}" aria-pressed="${f.bank === b}">${b}</button>`).join("")}</div>
             <div class="flow-field"><label for="bankList">ALL BANKS</label><select id="bankList" data-f="bank"><option value="">Select your bank</option>${BANKS.map(b => `<option ${f.bank === b ? "selected" : ""}>${b}</option>`).join("")}</select></div>`,
        cod: t.totalPayable < 5000
            ? `<p>Pay in cash when your order arrives. Please keep ${formatPrice(t.totalPayable)} ready.</p>`
            : `<p class="flow-err">Cash on delivery is only available for orders under ₹5,000.</p>`
    };

    checkoutPage.innerHTML = `
        ${flowHeading("ATELIER / CHECKOUT", "ATELIER / ALMOST THERE", "Checkout", "Calm, secure and mocked: no real payment is made.", ["#coupons", "← BACK TO OFFERS"])}
        ${stepsHtml(3)}
        <div class="cart-layout"><div class="checkout-main">
            <section class="flow-box" aria-labelledby="addrHead"><h2 id="addrHead">DELIVER TO</h2>
                ${pay.addresses.map((a, i) => `<label class="addr-option"><input type="radio" name="addr" data-flow="addr" data-v="${i}" ${i === pay.addrIndex ? "checked" : ""}><span><b>${escapeHtml(a.name)}</b><br>${escapeHtml(a.line)} – ${escapeHtml(a.pin)}</span></label>`).join("")}
                ${pay.addNew
                    ? `<div class="flow-field"><input id="newName" placeholder="Full name" aria-label="Full name"></div><div class="flow-field"><input id="newLine" placeholder="Address" aria-label="Address"></div><div class="flow-field"><input id="newPin" placeholder="6-digit PIN" inputmode="numeric" aria-label="PIN code"></div><button type="button" class="flow-btn" data-flow="saveAddr">SAVE ADDRESS</button> <span class="flow-err" id="addrErr"></span>`
                    : `<button type="button" class="text-btn" data-flow="newAddr">+ ADD A NEW ADDRESS</button>`}</section>
            <section class="flow-box" aria-labelledby="payHead"><h2 id="payHead">PAYMENT</h2>
                <div class="pay-tabs" role="tablist">${methods.map(([k, l]) => `<button type="button" role="tab" class="pay-tab ${pay.method === k ? "is-on" : ""}" aria-selected="${pay.method === k}" data-flow="method" data-v="${k}">${l}</button>`).join("")}</div>
                ${panels[pay.method]}<p class="flow-err" id="payError" role="alert">${pay.error}</p></section></div>
            <aside class="cart-summary stick"><div class="summary-topline"><span>ATELIER / ORDER SUMMARY</span><span>03</span></div><h2>Your final<br>amount.</h2>
                <div class="summary-row"><span>Items (${t.count})</span><span>${formatPrice(t.subtotal)}</span></div>
                ${t.coupon ? `<div class="summary-row discount-row"><span>Coupon ${t.coupon.code}</span><span>-${formatPrice(t.couponDiscount)}</span></div>` : ""}
                <div class="summary-row"><span>Delivery</span><span>${t.deliveryFee ? formatPrice(t.deliveryFee) : "FREE"}</span></div>
                <div class="summary-divider"></div>
                <div class="summary-total"><strong>Amount payable</strong><strong>${formatPrice(t.totalPayable)}</strong></div>
                <button type="button" class="checkout-button pay-button" id="payButton" data-flow="pay"></button>
                <p class="secure-note">🔒 MOCK CHECKOUT · NO REAL PAYMENT</p></aside></div>`;
    refreshPayment();
}

// Updates errors and the Pay button without re-rendering, so typing keeps its focus.
function refreshPayment() {
    const button = document.getElementById("payButton");
    if (!button) return;
    ["upi", "num", "exp", "cvv", "name"].forEach(k => {
        const el = document.getElementById("e-" + k);
        if (el) el.textContent = pay.f[k] ? validators[k](pay.f[k]) : "";
    });
    const brand = document.getElementById("cardBrand");
    if (brand) brand.textContent = cardBrand(pay.f.num || "");
    document.querySelectorAll('[data-flow="upiapp"]').forEach(b => b.setAttribute("aria-pressed", pay.f.app === b.dataset.v));
    button.disabled = pay.busy || !isPaymentValid();
    button.textContent = pay.busy ? "PROCESSING…" : `PAY ${formatPrice(computeTotals().totalPayable)}`;
}

function startPayment() {
    if (pay.busy || !isPaymentValid()) return;   // double taps are blocked here
    pay.busy = true; pay.error = ""; refreshPayment();
    localStorage.setItem("atelierPayMethod", pay.method);

    setTimeout(() => {
        if (pay.method === "upi" && (pay.f.upi || "").toLowerCase() === "fail@upi") {
            pay.busy = false;
            pay.error = "Payment failed: your bank declined the request. Please retry or choose another method.";
            renderCheckout();
            return;
        }
        const t = computeTotals();
        const label = {
            upi: "UPI", nb: `Net Banking · ${pay.f.bank}`, cod: "Cash on Delivery",
            card: `${cardBrand(pay.f.num || "") || "Card"} ending ${(pay.f.num || "").replace(/\s/g, "").slice(-4)}`
        }[pay.method];
        localStorage.setItem(ORDER_KEY, JSON.stringify({
            id: "AT" + Date.now().toString().slice(-8), amount: t.totalPayable, method: label,
            placedAt: new Date().toISOString(), eta: new Date(Date.now() + 4 * 864e5).toISOString(),
            items: getCart().map(i => ({ name: getProductById(i.productId).name, size: i.size, quantity: i.quantity }))
        }));
        pay.busy = false; pay.f = {};
        window.location.hash = "#success";
    }, 1800);
}

/* =========================================
   14. SUCCESS SCREEN
========================================= */

function renderSuccess() {
    const order = JSON.parse(localStorage.getItem(ORDER_KEY) || "null");
    if (!order) { window.location.hash = "#home"; return; }
    const when = new Date(order.placedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
    successPage.innerHTML = `<div class="success-wrap"><div class="success-tick" aria-hidden="true">✓</div>
        <p class="cart-eyebrow">ATELIER / ORDER CONFIRMED</p><h1>Thank you<span>.</span></h1><p class="cart-subtitle">Your order is placed and being prepared with care.</p>
        <div class="flow-box receipt">
            ${[["Order ID", order.id], ["Amount paid", formatPrice(order.amount)], ["Payment method", escapeHtml(order.method)], ["Placed on", when], ["Estimated delivery", new Date(order.eta).toLocaleDateString("en-IN", { dateStyle: "full" })]]
                .map(([k, v]) => `<div class="summary-row"><span>${k}</span><span>${v}</span></div>`).join("")}
            <h2>YOUR PIECES</h2>${order.items.map(i => `<div class="summary-row"><span>${escapeHtml(i.name)} · ${i.size} × ${i.quantity}</span></div>`).join("")}</div>
        <button type="button" class="flow-btn" data-flow="done">CONTINUE SHOPPING</button></div>`;
}

/* =========================================
   15. EVENTS FOR THE NEW SCREENS
========================================= */

const flowActions = {
    removeCoupon: () => { clearCoupon(); renderCart(); },
    apply: code => { localStorage.setItem(COUPON_KEY, code); window.location.hash = "#cart"; },
    manual: () => {
        const raw = document.getElementById("couponInput").value.trim().toUpperCase();
        const coupon = COUPONS.find(c => c.code === raw);
        if (!raw) return renderCouponPage("Please enter a coupon code.");
        if (!coupon) return renderCouponPage("That code doesn't exist. Check the spelling and try again.");
        const issue = couponIssue(coupon, computeTotals().subtotal);
        if (issue) return renderCouponPage(`${coupon.code} can't be used yet: ${issue.toLowerCase()}.`);
        flowActions.apply(coupon.code);
    },
    copy: code => { navigator.clipboard && navigator.clipboard.writeText(code); showProductFeedback(`Code ${code} copied.`); },
    undo: () => {
        if (!lastRemoved) return;
        const cart = getCart();
        cart.splice(lastRemoved.index, 0, lastRemoved.item);
        lastRemoved = null; saveCart(cart); renderCart();
        productFeedback.classList.remove("show");
    },
    clearFilters: () => { document.getElementById("filterBrand").value = "all"; document.getElementById("searchProducts").value = ""; renderProducts(); },
    method: m => { pay.method = m; pay.error = ""; renderCheckout(); },
    upiapp: a => { pay.f.app = a; pay.f.upi = ""; document.getElementById("upiId").value = ""; refreshPayment(); },
    bank: b => { pay.f.bank = b; renderCheckout(); },
    addr: i => { pay.addrIndex = +i; },
    newAddr: () => { pay.addNew = true; renderCheckout(); },
    saveAddr: () => {
        const name = document.getElementById("newName").value.trim(), line = document.getElementById("newLine").value.trim(), pin = document.getElementById("newPin").value.trim();
        if (name.length < 2 || line.length < 5 || !/^\d{6}$/.test(pin)) { document.getElementById("addrErr").textContent = "Fill every field; PIN must be 6 digits."; return; }
        pay.addresses.push({ name, line, pin }); pay.addrIndex = pay.addresses.length - 1;
        localStorage.setItem("atelierAddresses", JSON.stringify(pay.addresses));
        pay.addNew = false; renderCheckout();
    },
    pay: startPayment,
    done: () => {   // "Continue shopping" clears the bag, as the brief asks
        saveCart([]); clearCoupon(); localStorage.removeItem(ORDER_KEY);
        window.location.hash = "#home";
    }
};

function initFlow() {
    const brandSelect = document.getElementById("filterBrand");
    [...new Set(products.map(p => p.brand))].forEach(b => brandSelect.add(new Option(b, b)));
    brandSelect.addEventListener("change", renderProducts);
    document.getElementById("searchProducts").addEventListener("input", renderProducts);
    setTimeout(() => { productsLoading = false; renderProducts(); }, 600);   // skeleton loaders first

    cartItemsElement.addEventListener("change", e => {
        const select = e.target.closest(".cart-size-select");
        if (select) changeCartSize(Number(select.dataset.productId), select.dataset.size, select.value);
    });

    document.addEventListener("click", e => {
        const el = e.target.closest("[data-flow]");
        if (el && flowActions[el.dataset.flow]) flowActions[el.dataset.flow](el.dataset.v, el);
    });
    document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "couponInput") flowActions.manual(); });

    document.addEventListener("change", e => {
        if (e.target.dataset.f === "bank") { pay.f.bank = e.target.value; refreshPayment(); }
    });
    document.addEventListener("input", e => {
        const key = e.target.dataset.f;
        if (!key || key === "bank") return;
        let v = e.target.value;
        if (key === "num") { v = v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim(); e.target.value = v; }
        if (key === "exp") { v = v.replace(/\D/g, "").slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2); e.target.value = v; }
        if (key === "cvv") { v = v.replace(/\D/g, "").slice(0, 3); e.target.value = v; }
        pay.f[key] = v;
        if (key === "upi") pay.f.app = "";
        refreshPayment();
    });
}

/* =========================================
   11. APPLICATION INITIALIZATION
========================================= */

function initializeApp() {
    const requiredElements = [
        productGrid,
        sortSelect,
        cartPageElement,
        cartItemsElement,
        cartContentElement,
        emptyCartElement,
        categorySection,
        collectionSection,
        couponPage
    ];

    if (requiredElements.some(element => !element)) {
        console.error("ATELIER could not start: one or more required HTML elements are missing.");
        return;
    }

    renderProducts();
    updateBagCount();

    sortSelect.addEventListener("change", renderProducts);
    initFlow();
    productGrid.addEventListener("click", handleProductGridClick);
    cartItemsElement.addEventListener("click", handleCartClick);
    window.addEventListener("hashchange", handlePageNavigation);

    // Keep the bag count updated if the cart changes in another browser tab.
    window.addEventListener("storage", event => {
        if (event.key === CART_STORAGE_KEY) {
            updateBagCount();
            if (window.location.hash === "#cart") renderCart();
        }
    });

    handlePageNavigation();
}

initializeApp();
