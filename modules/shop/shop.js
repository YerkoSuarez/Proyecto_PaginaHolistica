// Módulo Tienda y Carrito - VitaEquilibrio
window.VitaEquilibrio = window.VitaEquilibrio || {};
window.VitaEquilibrio.Modules = window.VitaEquilibrio.Modules || {};

window.VitaEquilibrio.Modules.Shop = {
  currentCategory: "all",
  priceSort: "all", // all, asc, desc

  render() {
    const container = document.getElementById("sec-shop");
    if (!container) return;

    container.innerHTML = `
      <div class="section-header">
        <span class="sub">Tienda de Nutrición & Estilo</span>
        <h2>Suplementación & Herramientas Holísticas</h2>
        <p>Potencia tus metas de salud con productos naturales de alta pureza, guías digitales y equipamiento ecológico.</p>
      </div>

      <!-- Barra de Filtros y Orden de la Tienda -->
      <section class="filters-panel card">
        <div class="filter-group">
          <label for="shop-filter-category">Categoría</label>
          <select id="shop-filter-category" class="input-field">
            <option value="all">Todas las Categorías</option>
            <option value="suplementos">🌱 Suplementos Naturales</option>
            <option value="guias">📚 Guías PDF Descargables</option>
            <option value="planes">📅 Planes Personalizados</option>
            <option value="merchandising">🧘 Merchandising & Equipos</option>
          </select>
        </div>

        <div class="filter-group">
          <label for="shop-filter-sort">Ordenar por Precio</label>
          <select id="shop-filter-sort" class="input-field">
            <option value="all">Sin Ordenar</option>
            <option value="asc">Precio: Menor a Mayor</option>
            <option value="desc">Precio: Mayor a Menor</option>
          </select>
        </div>
      </section>

      <!-- Bundles Destacados -->
      <section class="bundles-section">
        <h3>🎁 Packs de Bienestar Combinados (Bundles)</h3>
        <p class="section-sub-desc">Adquiere combinaciones guiadas de nuestros mejores recursos y ahorra hasta un 30%.</p>
        <div class="bundles-grid">
          ${this.renderBundlesHTML()}
        </div>
      </section>

      <!-- Grid de Productos -->
      <h3 class="products-grid-title">Catálogo Completo</h3>
      <div class="card-grid" id="products-grid">
        <!-- Render dinámico -->
      </div>
    `;

    this.setupListeners();
    this.filterAndRenderProducts();
    this.renderCartSidebar();
  },

  setupListeners() {
    const catSelect = document.getElementById("shop-filter-category");
    const sortSelect = document.getElementById("shop-filter-sort");

    if (catSelect) {
      catSelect.value = this.currentCategory;
      catSelect.addEventListener("change", (e) => {
        this.currentCategory = e.target.value;
        this.filterAndRenderProducts();
      });
    }

    if (sortSelect) {
      sortSelect.value = this.priceSort;
      sortSelect.addEventListener("change", (e) => {
        this.priceSort = e.target.value;
        this.filterAndRenderProducts();
      });
    }

    // Registrar listener del botón de checkout del carrito sidebar si existe
    const checkoutBtn = document.getElementById("checkout-btn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        this.openCheckoutModal();
      });
    }
  },

  renderBundlesHTML() {
    const bundles = window.VitaEquilibrio.Data.bundles;
    return bundles.map(bundle => {
      let illustrationStyle = "";
      if (bundle.id === "bundle-1") {
        illustrationStyle = "background: linear-gradient(135deg, #FFE3D8, #FFD166);";
      } else {
        illustrationStyle = "background: linear-gradient(135deg, #E2F0D9, #4CAF50);";
      }

      return `
        <div class="bundle-card card">
          <div class="bundle-img-side" style="${illustrationStyle}">
            <span class="bundle-decor-icon">📦</span>
            <span class="discount-tag">${bundle.discount}</span>
          </div>
          <div class="bundle-info-side">
            <h4>${bundle.name}</h4>
            <p class="bundle-desc">${bundle.description}</p>
            <div class="bundle-products">
              <strong>Incluye:</strong>
              <ul>
                ${bundle.productsIncluded.map(p => `<li>• ${p}</li>`).join("")}
              </ul>
            </div>
            <div class="bundle-buy-row">
              <span class="bundle-price">$${bundle.price.toFixed(2)}</span>
              <button class="btn btn-secondary btn-add-bundle" data-bundle-id="${bundle.id}">Añadir Pack</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  },

  filterAndRenderProducts() {
    const grid = document.getElementById("products-grid");
    if (!grid) return;

    let products = [...window.VitaEquilibrio.Data.products];

    // 1. Filtrar por categoría
    if (this.currentCategory !== "all") {
      products = products.filter(p => p.category === this.currentCategory);
    }

    // 2. Ordenar por precio
    if (this.priceSort === "asc") {
      products.sort((a, b) => a.price - b.price);
    } else if (this.priceSort === "desc") {
      products.sort((a, b) => b.price - a.price);
    }

    grid.innerHTML = products.map(prod => {
      let illustrationStyle = "";
      if (prod.id === "prod-1") {
        illustrationStyle = "background: linear-gradient(135deg, #FFE3D8, #FFD166);";
      } else if (prod.id === "prod-2") {
        illustrationStyle = "background: linear-gradient(135deg, #FFF2CC, #F8CBAD);";
      } else if (prod.id === "prod-3") {
        illustrationStyle = "background: linear-gradient(135deg, #E2F0D9, #4CAF50);";
      } else {
        illustrationStyle = "background: linear-gradient(135deg, #E2F0D9, #9B5DE5);";
      }

      return `
        <div class="card product-card">
          <div class="product-img-box" style="${illustrationStyle}">
            <span class="product-icon-decor">${prod.id === 'prod-1' ? '🥛' : prod.id === 'prod-2' ? '📖' : prod.id === 'prod-3' ? '📅' : '🧘'}</span>
          </div>
          <div class="product-info-box">
            <span class="stars">⭐ ${prod.rating.toFixed(1)}</span>
            <h4>${prod.name}</h4>
            <p class="prod-desc">${prod.description}</p>
            <div class="prod-benefit">💚 <em>${prod.benefit}</em></div>
            <div class="prod-price-row">
              <span class="prod-price">$${prod.price.toFixed(2)}</span>
              <button class="btn btn-primary btn-sm btn-add-prod" data-prod-id="${prod.id}">Añadir</button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    this.setupProductCardListeners();
  },

  setupProductCardListeners() {
    // Añadir producto individual
    document.querySelectorAll(".btn-add-prod").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-prod-id");
        const prod = window.VitaEquilibrio.Data.products.find(p => p.id === id);
        if (prod) {
          this.addToCart(prod.id, prod.name, prod.price, 'product');
        }
      });
    });

    // Añadir Pack (bundle)
    document.querySelectorAll(".btn-add-bundle").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-bundle-id");
        const bundle = window.VitaEquilibrio.Data.bundles.find(b => b.id === id);
        if (bundle) {
          this.addToCart(bundle.id, bundle.name, bundle.price, 'bundle');
        }
      });
    });
  },

  // GESTIÓN DEL CARRITO
  addToCart(id, name, price, type) {
    const state = window.VitaEquilibrio.State;
    const existing = state.cart.find(item => item.id === id);

    if (existing) {
      existing.quantity += 1;
    } else {
      state.cart.push({
        id: id,
        name: name,
        price: price,
        quantity: 1,
        type: type
      });
    }

    state.save();
    this.renderCartSidebar();
    this.toggleCart(true); // Abrir carrito al añadir
  },

  updateCartQty(id, change) {
    const state = window.VitaEquilibrio.State;
    const item = state.cart.find(i => i.id === id);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
      state.cart = state.cart.filter(i => i.id !== id);
    }
    
    state.save();
    this.renderCartSidebar();
  },

  removeFromCart(id) {
    const state = window.VitaEquilibrio.State;
    state.cart = state.cart.filter(i => i.id !== id);
    state.save();
    this.renderCartSidebar();
  },

  toggleCart(isOpen) {
    const sidebar = document.getElementById("cart-sidebar");
    const backdrop = document.getElementById("cart-backdrop");
    
    if (isOpen) {
      sidebar.classList.add("open");
      backdrop.classList.add("open");
    } else {
      sidebar.classList.remove("open");
      backdrop.classList.remove("open");
    }
  },

  renderCartSidebar() {
    const sidebar = document.getElementById("cart-sidebar");
    if (!sidebar) return;

    const cart = window.VitaEquilibrio.State.cart;
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    let contentHTML = "";

    if (cart.length === 0) {
      contentHTML = `
        <div class="cart-header">
          <h3>🛒 Carrito</h3>
          <button class="cart-close-btn" id="cart-sidebar-close" aria-label="Cerrar">&times;</button>
        </div>
        <div class="cart-items-container">
          <div class="cart-empty-state">
            <span class="cart-empty-icon">🛒</span>
            <h3>Tu carrito está vacío</h3>
            <p>Explora la tienda y agrega guías o suplementos para iniciar tu proceso.</p>
          </div>
        </div>
      `;
    } else {
      contentHTML = `
        <div class="cart-header">
          <h3>🛒 Carrito (${cart.reduce((sum, i)=>sum+i.quantity,0)})</h3>
          <button class="cart-close-btn" id="cart-sidebar-close" aria-label="Cerrar">&times;</button>
        </div>
        <div class="cart-items-container">
          ${cart.map(item => `
            <div class="cart-item">
              <div class="cart-item-info">
                <span class="cart-item-title">${item.name}</span>
                <span class="cart-item-price">$${item.price.toFixed(2)} c/u</span>
                <div class="cart-item-qty-control">
                  <button class="qty-btn" data-cart-dec="${item.id}">-</button>
                  <span class="qty-value">${item.quantity}</span>
                  <button class="qty-btn" data-cart-inc="${item.id}">+</button>
                </div>
              </div>
              <button class="cart-item-remove-btn" data-cart-rem="${item.id}">Eliminar</button>
            </div>
          `).join("")}
        </div>
        <div class="cart-footer">
          <div class="cart-total-row">
            <span>Total:</span>
            <span class="cart-total-price" id="cart-total-value">$${subtotal.toFixed(2)}</span>
          </div>
          <button class="btn btn-primary cart-checkout-btn" id="checkout-btn">Finalizar Compra (Stripe Mock)</button>
        </div>
      `;
    }

    sidebar.innerHTML = contentHTML;

    // Listeners del carrito sidebar
    const closeBtn = document.getElementById("cart-sidebar-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.toggleCart(false));
    }

    // +/- Quantities
    sidebar.querySelectorAll("[data-cart-dec]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-cart-dec");
        this.updateCartQty(id, -1);
      });
    });

    sidebar.querySelectorAll("[data-cart-inc]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-cart-inc");
        this.updateCartQty(id, 1);
      });
    });

    sidebar.querySelectorAll("[data-cart-rem]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-cart-rem");
        this.removeFromCart(id);
      });
    });

    // Re-bind checkout button listener
    const checkoutBtn = document.getElementById("checkout-btn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        this.openCheckoutModal();
      });
    }
  },

  // MODAL DE PASARELA DE PAGO STRIPE SIMULADA
  openCheckoutModal() {
    const modalOverlay = document.getElementById("global-modal");
    if (!modalOverlay) return;

    const cart = window.VitaEquilibrio.State.cart;
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    modalOverlay.innerHTML = `
      <div class="modal-content checkout-modal-content">
        <button class="modal-close" id="modal-close-btn" aria-label="Cerrar">&times;</button>
        
        <h2>💳 Checkout Seguro (Stripe Emulado)</h2>
        <p class="checkout-subtitle">Estás a un paso de comenzar tu transformación holística.</p>

        <div class="checkout-summary-box">
          <strong>Resumen del pedido:</strong>
          <div class="checkout-summary-list">
            ${cart.map(item => `
              <div class="summary-list-item">
                <span>${item.name} (x${item.quantity})</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            `).join("")}
          </div>
          <div class="summary-total-row">
            <span>Total a pagar:</span>
            <strong>$${total.toFixed(2)}</strong>
          </div>
        </div>

        <form id="stripe-checkout-form">
          <div class="input-group">
            <label for="card-email">Correo Electrónico de Contacto</label>
            <input type="email" id="card-email" class="input-field" placeholder="ejemplo@correo.com" required>
          </div>
          
          <div class="input-group">
            <label for="card-num">Información de la Tarjeta (Stripe Sandbox)</label>
            <div class="card-inputs-grid">
              <input type="text" id="card-num" class="input-field" placeholder="4242 4242 4242 4242" required maxlength="19">
            </div>
          </div>

          <div class="input-grid">
            <div class="input-group">
              <label for="card-expiry">Expiración</label>
              <input type="text" id="card-expiry" class="input-field" placeholder="MM/AA" required maxlength="5">
            </div>
            <div class="input-group">
              <label for="card-cvc">CVC / CVV</label>
              <input type="text" id="card-cvc" class="input-field" placeholder="123" required maxlength="3">
            </div>
          </div>

          <button type="submit" class="btn btn-secondary w-full" id="stripe-pay-btn">Pagar $${total.toFixed(2)}</button>
        </form>
      </div>
    `;

    modalOverlay.classList.add("active");
    this.toggleCart(false); // Cerrar sidebar cart

    const closeBtn = document.getElementById("modal-close-btn");
    closeBtn.addEventListener("click", () => modalOverlay.classList.remove("active"));

    // Procesar pago emulado
    const form = document.getElementById("stripe-checkout-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const payBtn = document.getElementById("stripe-pay-btn");
        if (payBtn) {
          payBtn.textContent = "Procesando pago... 🔒";
          payBtn.disabled = true;
          payBtn.className = "btn btn-disabled w-full";
        }

        setTimeout(() => {
          // Éxito de compra
          const state = window.VitaEquilibrio.State;
          state.cart = []; // Vaciar carrito
          state.userPoints += 100; // 100 puntos por comprar en tienda
          state.save();

          modalOverlay.innerHTML = `
            <div class="checkout-success-box text-center">
              <span class="success-icon">🎉</span>
              <h2>¡Pago Procesado Exitosamente!</h2>
              <p>Tu orden ha sido confirmada de forma segura mediante Stripe Sandbox. Hemos enviado los recibos y accesos digitales a tu correo.</p>
              <div class="reward-notice">
                <span>🎁 Regalo de Comunidad:</span>
                <strong>¡Sumaste +100 puntos de comunidad!</strong>
              </div>
              <button class="btn btn-primary" id="btn-success-close">Volver a la Tienda</button>
            </div>
          `;

          document.getElementById("btn-success-close").addEventListener("click", () => {
            modalOverlay.classList.remove("active");
            this.render(); // Refrescar tienda
          });
        }, 2500);
      });
    }
  }
};
