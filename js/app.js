// FastFood Delivery - Main Application JavaScript (SEO Optimized)

let cart = JSON.parse(localStorage.getItem('fastfood_cart')) || [];

function saveCart() {
    localStorage.setItem('fastfood_cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('#cart-count').forEach(el => {
        el.textContent = count;
        el.setAttribute('aria-label', count + ' itens no carrinho');
    });
}

function formatPrice(price) {
    return 'R$ ' + price.toFixed(2).replace('.', ',');
}

function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'alert');
    toast.innerHTML = '<i class="fas fa-check-circle text-green-400 mr-2" aria-hidden="true"></i>' + message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function addToCart(dishId) {
    const dish = dishes.find(d => d.id === dishId);
    if (!dish) return;
    const existing = cart.find(item => item.id === dishId);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ id: dishId, name: dish.name, price: dish.price, qty: 1, image: dish.image, restaurantId: dish.restaurantId });
    }
    saveCart();
    showToast(dish.name + ' adicionado ao carrinho!');
}

function removeFromCart(dishId) {
    cart = cart.filter(item => item.id !== dishId);
    saveCart();
    if (document.getElementById('cart-content')) renderCartPage();
    if (document.getElementById('checkout-summary')) renderCheckout();
    if (document.getElementById('mini-cart')) renderMiniCart();
}

function updateQty(dishId, delta) {
    const item = cart.find(i => i.id === dishId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(dishId);
        return;
    }
    saveCart();
    if (document.getElementById('cart-content')) renderCartPage();
    if (document.getElementById('checkout-summary')) renderCheckout();
    if (document.getElementById('mini-cart')) renderMiniCart();
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getDeliveryFee() {
    if (cart.length === 0) return 0;
    const restaurant = restaurants.find(r => r.id === cart[0].restaurantId);
    return restaurant ? restaurant.deliveryFee : 5.99;
}

// ========== SEO HELPER FUNCTIONS ==========

/**
 * Updates the page title dynamically with the restaurant name for better SEO
 */
function updateSEOTitle(restaurantName) {
    document.title = restaurantName + ' - Cardápio e Delivery | FastFood';
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', restaurantName + ' | FastFood Delivery');
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', restaurantName + ' | FastFood Delivery');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', 'Peça delivery do ' + restaurantName + '. Cardápio completo com entrega rápida pelo FastFood Delivery.');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', 'Peça delivery do ' + restaurantName + '. Cardápio completo com entrega rápida.');
}

/**
 * Updates the restaurant Schema.org JSON-LD dynamically
 */
function updateRestaurantSchema(restaurant) {
    const schemaEl = document.getElementById('restaurant-schema');
    if (!schemaEl || !restaurant) return;
    const schema = {
        "@context": "https://schema.org",
        "@type": "Restaurant",
        "name": restaurant.name,
        "url": "https://www.fastfood.com/pages/restaurant.html?id=" + restaurant.id,
        "image": restaurant.image,
        "servesCuisine": restaurant.category || "Variada",
        "description": restaurant.description,
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": String(restaurant.rating),
            "reviewCount": "100"
        },
        "hasMenu": {
            "@type": "Menu",
            "name": "Cardápio do " + restaurant.name,
            "hasMenuSection": [{
                "@type": "MenuSection",
                "name": "Pratos",
                "hasMenuItem": dishes.filter(d => d.restaurantId === restaurant.id).map(d => ({
                    "@type": "MenuItem",
                    "name": d.name,
                    "description": d.description,
                    "offers": {
                        "@type": "Offer",
                        "price": String(d.price),
                        "priceCurrency": "BRL"
                    }
                }))
            }]
        }
    };
    schemaEl.textContent = JSON.stringify(schema);
}

/**
 * Generates SEO-optimized alt text for images
 */
function seoAlt(context, name, extra) {
    const parts = [name];
    if (extra) parts.push(extra);
    parts.push(context);
    return parts.join(' - ');
}

// ========== RENDER FUNCTIONS ==========

function renderCategories() {
    const container = document.getElementById('categories');
    if (!container) return;
    container.innerHTML = categories.map((cat, i) => `
        <div class="category-item bg-white rounded-2xl shadow-md p-4 text-center cursor-pointer fade-in" role="listitem" style="animation-delay:${i*0.05}s"
            onclick="window.location.href='pages/restaurants.html?cat=${cat.id}'">
            <img src="${cat.image}" alt="${cat.name} - Delivery de comida ${cat.name} no FastFood" title="Pedir ${cat.name} para delivery" width="64" height="64" class="w-16 h-16 rounded-full mx-auto mb-3 object-cover" loading="lazy">
            <span class="text-sm font-medium text-dark">${cat.name}</span>
        </div>
    `).join('');
}

function renderFeaturedRestaurants() {
    const container = document.getElementById('featured-restaurants');
    if (!container) return;
    container.innerHTML = restaurants.slice(0, 3).map((r, i) => `
        <div class="restaurant-card bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer fade-in" role="listitem" style="animation-delay:${i*0.1}s"
            onclick="window.location.href='pages/restaurant.html?id=${r.id}'">
            <div class="img-overlay h-48">
                <img src="${r.image}" alt="${r.name} - Delivery ${r.category || 'restaurante'} no FastFood" title="Pedir delivery do ${r.name}" width="400" height="192" class="w-full h-full object-cover" loading="lazy">
            </div>
            <div class="p-5">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-bold text-lg text-dark">${r.name}</h3>
                    <span class="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-sm font-semibold flex items-center gap-1" aria-label="Avaliação ${r.rating} de 5">
                        <i class="fas fa-star text-xs" aria-hidden="true"></i>${r.rating}
                    </span>
                </div>
                <p class="text-gray-500 text-sm mb-3">${r.description}</p>
                <div class="flex justify-between text-sm text-gray-500">
                    <span><i class="fas fa-clock mr-1" aria-hidden="true"></i>${r.deliveryTime}</span>
                    <span><i class="fas fa-motorcycle mr-1" aria-hidden="true"></i>${formatPrice(r.deliveryFee)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function renderPopularDishes() {
    const container = document.getElementById('popular-dishes');
    if (!container) return;
    const popular = [dishes[0], dishes[4], dishes[8], dishes[12]];
    container.innerHTML = popular.map((d, i) => {
        const restaurant = restaurants.find(r => r.id === d.restaurantId);
        return `
        <div class="dish-card bg-white rounded-2xl shadow-lg overflow-hidden fade-in" role="listitem" style="animation-delay:${i*0.1}s">
            <div class="img-overlay h-40">
                <img src="${d.image}" alt="${d.name} - Delivery do ${restaurant ? restaurant.name : 'restaurante'} no FastFood" title="Pedir ${d.name} para delivery" width="400" height="160" class="w-full h-full object-cover" loading="lazy">
            </div>
            <div class="p-4">
                <h3 class="font-bold text-dark mb-1">${d.name}</h3>
                <p class="text-gray-500 text-xs mb-3 line-clamp-2">${d.description}</p>
                <div class="flex justify-between items-center">
                    <span class="font-bold text-primary text-lg">${formatPrice(d.price)}</span>
                    <button onclick="addToCart(${d.id})" class="bg-dark text-white w-10 h-10 rounded-full hover:bg-primary transition flex items-center justify-center" aria-label="Adicionar ${d.name} ao carrinho">
                        <i class="fas fa-plus" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
        </div>
    `;}).join('');
}

function renderRestaurantList(filterCat, search) {
    const container = document.getElementById('restaurant-list');
    if (!container) return;
    const effectiveCat = filterCat || 'all';
    const effectiveSearch = search || '';
    let filtered = restaurants;
    if (effectiveCat !== 'all') filtered = filtered.filter(r => r.category === effectiveCat);
    if (effectiveSearch) filtered = filtered.filter(r => r.name.toLowerCase().includes(effectiveSearch.toLowerCase()));
    
    container.innerHTML = filtered.map((r, i) => `
        <div class="restaurant-card bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer fade-in" role="listitem" style="animation-delay:${i*0.05}s"
            onclick="window.location.href='restaurant.html?id=${r.id}'">
            <div class="img-overlay h-48">
                <img src="${r.image}" alt="${r.name} - Delivery ${r.category || 'restaurante'} no FastFood" title="Pedir delivery do ${r.name}" width="400" height="192" class="w-full h-full object-cover" loading="lazy">
            </div>
            <div class="p-5">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-bold text-lg text-dark">${r.name}</h3>
                    <span class="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-sm font-semibold flex items-center gap-1" aria-label="Avaliação ${r.rating} de 5">
                        <i class="fas fa-star text-xs" aria-hidden="true"></i>${r.rating}
                    </span>
                </div>
                <p class="text-gray-500 text-sm mb-3">${r.description}</p>
                <div class="flex justify-between text-sm text-gray-500">
                    <span><i class="fas fa-clock mr-1" aria-hidden="true"></i>${r.deliveryTime}</span>
                    <span><i class="fas fa-motorcycle mr-1" aria-hidden="true"></i>${formatPrice(r.deliveryFee)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function filterByCategory(cat) {
    renderRestaurantList(cat);
}

function filterRestaurants() {
    const search = document.getElementById('restaurant-search').value;
    renderRestaurantList('all', search);
}

function renderRestaurantDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id')) || 1;
    const r = restaurants.find(rest => rest.id === id);
    if (!r) return;
    
    // Update SEO meta dynamically
    updateSEOTitle(r.name);
    updateRestaurantSchema(r);
    
    // Update breadcrumb
    const breadcrumbName = document.getElementById('breadcrumb-restaurant-name');
    if (breadcrumbName) breadcrumbName.textContent = r.name;
    
    // Update header section
    const header = document.getElementById('restaurant-header');
    if (header) {
        header.innerHTML = `
            <div class="relative h-64">
                <img src="${r.banner}" alt="Banner do restaurante ${r.name} no FastFood Delivery" title="${r.name} - Delivery" width="1200" height="256" class="w-full h-full object-cover">
                <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div class="absolute bottom-0 left-0 right-0 p-6 max-w-7xl mx-auto">
                    <div class="flex items-end gap-4">
                        <img src="${r.logo}" alt="Logo do ${r.name}" title="${r.name}" width="80" height="80" class="w-20 h-20 rounded-xl border-4 border-white shadow-lg object-cover">
                        <div class="text-white">
                            <h1 class="text-3xl font-bold">${r.name}</h1>
                            <p class="text-gray-200">${r.description}</p>
                            <div class="flex gap-4 mt-2 text-sm" aria-label="Informações do restaurante">
                                <span><i class="fas fa-star text-yellow-400 mr-1" aria-hidden="true"></i>${r.rating}</span>
                                <span><i class="fas fa-clock mr-1" aria-hidden="true"></i>${r.deliveryTime}</span>
                                <span><i class="fas fa-motorcycle mr-1" aria-hidden="true"></i>${formatPrice(r.deliveryFee)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    // Update page-level elements for the new HTML structure
    const nameEl = document.getElementById('restaurant-name');
    if (nameEl) nameEl.textContent = r.name;
    
    const cuisineEl = document.getElementById('restaurant-cuisine');
    if (cuisineEl) cuisineEl.textContent = r.category || '';
    
    const ratingEl = document.getElementById('restaurant-rating');
    if (ratingEl) {
        ratingEl.innerHTML = '<i class="fas fa-star text-yellow-300" aria-hidden="true"></i><span>' + r.rating + '</span>';
    }
    
    const deliveryTimeEl = document.getElementById('restaurant-delivery-time');
    if (deliveryTimeEl) deliveryTimeEl.innerHTML = '<i class="fas fa-clock mr-1" aria-hidden="true"></i>' + r.deliveryTime;
    
    const descEl = document.getElementById('restaurant-description');
    if (descEl) descEl.textContent = r.description;
    
    const imgEl = document.getElementById('restaurant-image');
    if (imgEl) {
        imgEl.src = r.image;
        imgEl.alt = 'Foto do restaurante ' + r.name + ' no FastFood Delivery';
        imgEl.title = r.name + ' - Delivery';
    }
    
    const menu = document.getElementById('menu-items');
    if (menu) {
        const items = dishes.filter(d => d.restaurantId === id);
        menu.innerHTML = items.map((d, i) => `
            <div class="bg-white rounded-2xl shadow-md p-4 flex gap-4 fade-in" role="listitem" style="animation-delay:${i*0.05}s">
                <img src="${d.image}" alt="${d.name} - Prato do ${r.name} para delivery" title="Pedir ${d.name}" width="112" height="112" class="w-28 h-28 rounded-xl object-cover flex-shrink-0" loading="lazy">
                <div class="flex-1 flex flex-col justify-between">
                    <div>
                        <h3 class="font-bold text-dark text-lg">${d.name}</h3>
                        <p class="text-gray-500 text-sm">${d.description}</p>
                    </div>
                    <div class="flex justify-between items-center mt-2">
                        <span class="font-bold text-primary text-xl">${formatPrice(d.price)}</span>
                        <button onclick="addToCart(${d.id})" class="bg-dark text-white px-5 py-2 rounded-full hover:bg-primary transition font-medium" aria-label="Adicionar ${d.name} ao carrinho">
                            <i class="fas fa-plus mr-1" aria-hidden="true"></i>Adicionar
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    renderMiniCart();
}

function renderMiniCart() {
    const container = document.getElementById('mini-cart');
    if (!container) return;
    if (cart.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-sm">Seu carrinho está vazio</p>';
    } else {
        container.innerHTML = cart.map(item => `
            <div class="flex justify-between items-center py-2 border-b border-gray-100">
                <div>
                    <p class="font-medium text-sm">${item.name}</p>
                    <p class="text-gray-500 text-xs">${item.qty}x ${formatPrice(item.price)}</p>
                </div>
                <span class="font-semibold">${formatPrice(item.price * item.qty)}</span>
            </div>
        `).join('');
    }
    const subtotal = getCartTotal();
    const delivery = getDeliveryFee();
    document.getElementById('mini-subtotal').textContent = formatPrice(subtotal);
    document.getElementById('mini-delivery').textContent = formatPrice(delivery);
    document.getElementById('mini-total').textContent = formatPrice(subtotal + delivery);
}

function renderCart() {
    const container = document.getElementById('cart-items');
    if (!container) return;
    
    const emptyCart = document.getElementById('empty-cart');
    
    if (cart.length === 0) {
        container.innerHTML = '';
        if (emptyCart) emptyCart.classList.remove('hidden');
        return;
    }
    
    if (emptyCart) emptyCart.classList.add('hidden');
    
    container.innerHTML = cart.map(item => {
        const restaurant = restaurants.find(r => r.id === item.restaurantId);
        return `
        <div class="bg-white rounded-2xl shadow-md p-4 flex gap-4 fade-in" role="listitem">
            <img src="${item.image}" alt="${item.name} - Delivery do ${restaurant ? restaurant.name : 'restaurante'} no FastFood" title="${item.name}" width="96" height="96" class="w-24 h-24 rounded-xl object-cover flex-shrink-0" loading="lazy">
            <div class="flex-1 flex flex-col justify-between">
                <div>
                    <h3 class="font-bold text-dark">${item.name}</h3>
                    <p class="text-primary font-semibold">${formatPrice(item.price)}</p>
                </div>
                <div class="flex justify-between items-center">
                    <div class="flex items-center gap-3 bg-gray-100 rounded-full px-3 py-1" role="group" aria-label="Quantidade de ${item.name}">
                        <button onclick="updateQty(${item.id}, -1)" class="qty-btn w-8 h-8 rounded-full bg-white flex items-center justify-center text-dark shadow-sm" aria-label="Diminuir quantidade de ${item.name}">
                            <i class="fas fa-minus text-xs" aria-hidden="true"></i>
                        </button>
                        <span class="font-semibold w-6 text-center" aria-label="${item.qty} unidades">${item.qty}</span>
                        <button onclick="updateQty(${item.id}, 1)" class="qty-btn w-8 h-8 rounded-full bg-white flex items-center justify-center text-dark shadow-sm" aria-label="Aumentar quantidade de ${item.name}">
                            <i class="fas fa-plus text-xs" aria-hidden="true"></i>
                        </button>
                    </div>
                    <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700 transition" aria-label="Remover ${item.name} do carrinho">
                        <i class="fas fa-trash-alt" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
        </div>
    `;}).join('');
    
    // Update totals
    const subtotal = getCartTotal();
    const delivery = getDeliveryFee();
    const total = subtotal + delivery;
    const subtotalEl = document.getElementById('subtotal');
    const deliveryEl = document.getElementById('delivery-fee');
    const totalEl = document.getElementById('total');
    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
    if (deliveryEl) deliveryEl.textContent = formatPrice(delivery);
    if (totalEl) totalEl.textContent = formatPrice(total);
}

function renderCartPage() {
    const container = document.getElementById('cart-content');
    if (!container) return;
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="bg-white rounded-2xl shadow-lg p-12 text-center">
                <div class="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i class="fas fa-shopping-bag text-4xl text-gray-400" aria-hidden="true"></i>
                </div>
                <h2 class="text-2xl font-bold text-dark mb-3">Seu carrinho está vazio</h2>
                <p class="text-gray-500 mb-6">Adicione itens de um restaurante para começar.</p>
                <a href="restaurants.html" class="inline-block bg-primary text-white px-8 py-3 rounded-full font-medium hover:bg-orange-600 transition">
                    Explorar Restaurantes
                </a>
            </div>
        `;
        return;
    }
    
    const subtotal = getCartTotal();
    const delivery = getDeliveryFee();
    const total = subtotal + delivery;
    
    container.innerHTML = `
        <div class="grid lg:grid-cols-3 gap-8">
            <div class="lg:col-span-2 space-y-4">
                ${cart.map(item => {
                    const restaurant = restaurants.find(r => r.id === item.restaurantId);
                    return `
                    <div class="bg-white rounded-2xl shadow-md p-4 flex gap-4" role="listitem">
                        <img src="${item.image}" alt="${item.name} - Delivery do ${restaurant ? restaurant.name : 'restaurante'} no FastFood" width="96" height="96" class="w-24 h-24 rounded-xl object-cover flex-shrink-0" loading="lazy">
                        <div class="flex-1 flex flex-col justify-between">
                            <div>
                                <h3 class="font-bold text-dark">${item.name}</h3>
                                <p class="text-primary font-semibold">${formatPrice(item.price)}</p>
                            </div>
                            <div class="flex justify-between items-center">
                                <div class="flex items-center gap-3 bg-gray-100 rounded-full px-3 py-1" role="group" aria-label="Quantidade de ${item.name}">
                                    <button onclick="updateQty(${item.id}, -1)" class="qty-btn w-8 h-8 rounded-full bg-white flex items-center justify-center text-dark shadow-sm" aria-label="Diminuir quantidade">
                                        <i class="fas fa-minus text-xs" aria-hidden="true"></i>
                                    </button>
                                    <span class="font-semibold w-6 text-center">${item.qty}</span>
                                    <button onclick="updateQty(${item.id}, 1)" class="qty-btn w-8 h-8 rounded-full bg-white flex items-center justify-center text-dark shadow-sm" aria-label="Aumentar quantidade">
                                        <i class="fas fa-plus text-xs" aria-hidden="true"></i>
                                    </button>
                                </div>
                                <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700 transition" aria-label="Remover ${item.name}">
                                    <i class="fas fa-trash-alt" aria-hidden="true"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `;}).join('')}
            </div>
            <div class="lg:col-span-1">
                <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                    <h3 class="font-bold text-lg mb-4">Resumo</h3>
                    <div class="space-y-3 mb-4">
                        <div class="flex justify-between"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
                        <div class="flex justify-between"><span>Taxa de entrega</span><span>${formatPrice(delivery)}</span></div>
                        <div class="flex justify-between font-bold text-xl border-t pt-3"><span>Total</span><span>${formatPrice(total)}</span></div>
                    </div>
                    <a href="checkout.html" class="block w-full bg-primary text-white text-center py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition">
                        Finalizar Pedido
                    </a>
                </div>
            </div>
        </div>
    `;
}

function renderCheckout() {
    const summary = document.getElementById('checkout-items');
    if (!summary) return;
    if (cart.length === 0) {
        summary.innerHTML = '<p class="text-gray-500">Carrinho vazio</p>';
        return;
    }
    summary.innerHTML = cart.map(item => `
        <div class="flex justify-between items-center py-2 border-b border-gray-100">
            <div class="flex items-center gap-3">
                <span class="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">${item.qty}</span>
                <span class="text-sm">${item.name}</span>
            </div>
            <span class="font-semibold">${formatPrice(item.price * item.qty)}</span>
        </div>
    `).join('');
    
    const subtotal = getCartTotal();
    const delivery = getDeliveryFee();
    const total = subtotal + delivery;
    const checkoutSubtotal = document.getElementById('checkout-subtotal');
    const checkoutDelivery = document.getElementById('checkout-delivery-fee');
    const checkoutTotal = document.getElementById('checkout-total');
    if (checkoutSubtotal) checkoutSubtotal.textContent = formatPrice(subtotal);
    if (checkoutDelivery) checkoutDelivery.textContent = formatPrice(delivery);
    if (checkoutTotal) checkoutTotal.textContent = formatPrice(total);
}

function placeOrder() {
    if (cart.length === 0) {
        showToast('Carrinho vazio!');
        return;
    }
    const newOrder = {
        id: 'PED-' + String(Date.now()).slice(-3),
        restaurant: restaurants.find(r => r.id === cart[0].restaurantId)?.name || 'Restaurante',
        date: new Date().toLocaleString('pt-BR'),
        total: getCartTotal() + getDeliveryFee(),
        status: 'preparing',
        items: cart.map(i => ({ name: i.name, qty: i.qty, price: i.price }))
    };
    orders.unshift(newOrder);
    cart = [];
    saveCart();
    showToast('Pedido realizado com sucesso!');
    setTimeout(() => window.location.href = 'orders.html', 1500);
}

function renderOrders() {
    const container = document.getElementById('order-list');
    if (!container) return;
    
    const emptyOrders = document.getElementById('empty-orders');
    
    if (orders.length === 0) {
        container.innerHTML = '';
        if (emptyOrders) emptyOrders.style.display = 'block';
        return;
    }
    
    if (emptyOrders) emptyOrders.style.display = 'none';
    
    const statusMap = {
        preparing: { label: 'Em preparo', class: 'status-preparing' },
        delivering: { label: 'Em entrega', class: 'status-delivering' },
        delivered: { label: 'Entregue', class: 'status-delivered' },
        cancelled: { label: 'Cancelado', class: 'status-cancelled' }
    };
    container.innerHTML = orders.map((o, i) => {
        const s = statusMap[o.status];
        return `
        <div class="bg-white rounded-2xl shadow-md p-6 fade-in" role="listitem" style="animation-delay:${i*0.1}s">
            <div class="flex flex-wrap justify-between items-start mb-4 gap-2">
                <div>
                    <p class="text-xs text-gray-500 uppercase font-semibold tracking-wider">${o.id}</p>
                    <h3 class="font-bold text-lg text-dark">${o.restaurant}</h3>
                    <p class="text-sm text-gray-500">${o.date}</p>
                </div>
                <span class="status-badge ${s.class}" aria-label="Status: ${s.label}">${s.label}</span>
            </div>
            <div class="border-t pt-4">
                ${o.items.map(it => `
                    <div class="flex justify-between text-sm py-1">
                        <span>${it.qty}x ${it.name}</span>
                        <span class="text-gray-500">${formatPrice(it.price * it.qty)}</span>
                    </div>
                `).join('')}
                <div class="flex justify-between font-bold text-lg border-t mt-3 pt-3">
                    <span>Total</span>
                    <span class="text-primary">${formatPrice(o.total)}</span>
                </div>
            </div>
        </div>
        `;
    }).join('');
}

function searchFood() {
    const query = document.getElementById('hero-search').value;
    window.location.href = 'pages/restaurants.html?search=' + encodeURIComponent(query);
}

// ========== INIT ==========

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderCategories();
    renderFeaturedRestaurants();
    renderPopularDishes();
    
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat');
    const search = params.get('search');
    if (cat || search) {
        renderRestaurantList(cat || 'all', search || '');
    }
});