// Módulo Navbar y Router para VitaEquilibrio
window.VitaEquilibrio = window.VitaEquilibrio || {};

window.VitaEquilibrio.Navbar = {
  init() {
    this.render();
    this.setupListeners();
    this.updateCartBadge();
  },

  render() {
    const navbar = document.getElementById("main-navbar");
    if (!navbar) return;

    navbar.innerHTML = `
      <div class="nav-wrapper">
        <a href="#" class="nav-logo" data-tab="home">
          <span class="logo-leaf">🌿</span>
          <span class="logo-text">Vita<span class="logo-highlight">Equilibrio</span></span>
        </a>

        <!-- Hamburger Menú Móvil -->
        <button class="nav-toggle" id="nav-toggle" aria-label="Abrir menú">
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
        </button>

        <div class="nav-menu" id="nav-menu">
          <ul class="nav-links">
            <li><a href="#" class="nav-link active" data-tab="home">Inicio</a></li>
            <li><a href="#" class="nav-link" data-tab="recipes">Recetas</a></li>
            <li><a href="#" class="nav-link" data-tab="routines">Ejercicios</a></li>
            <li><a href="#" class="nav-link" data-tab="meditation">Mental</a></li>
            <li><a href="#" class="nav-link" data-tab="calculators">Calculadoras</a></li>
            <li><a href="#" class="nav-link" data-tab="shop">Tienda</a></li>
            <li><a href="#" class="nav-link" data-tab="community">Comunidad</a></li>
          </ul>

          <div class="nav-actions">
            <!-- Buscador Global -->
            <div class="nav-search-box">
              <input type="text" id="global-search" placeholder="Buscar recetas, ejercicios..." aria-label="Buscar">
              <span class="search-icon">🔍</span>
            </div>

            <!-- Carrito -->
            <button class="nav-icon-btn" id="cart-toggle-btn" aria-label="Ver carrito">
              <span class="icon">🛒</span>
              <span class="badge" id="cart-badge" style="display: none;">0</span>
            </button>

            <!-- Perfil -->
            <button class="nav-profile-btn" data-tab="profile" aria-label="Mi Perfil">
              <div class="profile-avatar-mini">🧘</div>
              <span class="profile-text-mini">Mi Perfil</span>
            </button>
          </div>
        </div>
      </div>
    `;
  },

  setupListeners() {
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const searchInput = document.getElementById("global-search");
    const cartBtn = document.getElementById("cart-toggle-btn");

    // Menú móvil
    if (navToggle && navMenu) {
      navToggle.addEventListener("click", () => {
        navToggle.classList.toggle("open");
        navMenu.classList.toggle("open");
      });
    }

    // Clics en enlaces de navegación
    document.querySelectorAll("[data-tab]").forEach(el => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const tab = el.getAttribute("data-tab");
        
        // Cerrar menú móvil si está abierto
        if (navToggle && navMenu) {
          navToggle.classList.remove("open");
          navMenu.classList.remove("open");
        }

        window.VitaEquilibrio.Router.navigate(tab);
      });
    });

    // Toggle Carrito Lateral
    if (cartBtn) {
      cartBtn.addEventListener("click", () => {
        window.VitaEquilibrio.Modules.Shop.toggleCart(true);
      });
    }

    // Buscador global
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        // Disparar evento de búsqueda global
        window.dispatchEvent(new CustomEvent("vita_global_search", { detail: { query } }));
      });
    }

    // Escuchar cambios de estado para actualizar badge del carrito
    window.addEventListener("vita_equilibrio_state_change", () => {
      this.updateCartBadge();
    });
  },

  updateCartBadge() {
    const badge = document.getElementById("cart-badge");
    if (!badge) return;

    const totalItems = window.VitaEquilibrio.State.cart.reduce((acc, item) => acc + item.quantity, 0);
    if (totalItems > 0) {
      badge.textContent = totalItems;
      badge.style.display = "flex";
      badge.classList.add("pulse-anim");
      setTimeout(() => badge.classList.remove("pulse-anim"), 500);
    } else {
      badge.style.display = "none";
    }
  }
};

// ENRUTADOR SIMPLE PARA SPA
window.VitaEquilibrio.Router = {
  navigate(tabName) {
    const state = window.VitaEquilibrio.State;
    state.activeTab = tabName;
    state.save(); // Guarda el estado de la pestaña activa

    // 1. Ocultar todas las secciones y mostrar la activa
    document.querySelectorAll(".app-module-section").forEach(sec => {
      sec.style.display = "none";
      sec.classList.remove("fade-in-section");
    });

    const activeSec = document.getElementById(`sec-${tabName}`);
    if (activeSec) {
      activeSec.style.display = "block";
      activeSec.classList.add("fade-in-section");
    }

    // 2. Actualizar clases en el Navbar
    document.querySelectorAll(".nav-link, .nav-profile-btn, .nav-logo").forEach(el => {
      if (el.getAttribute("data-tab") === tabName) {
        el.classList.add("active");
      } else {
        el.classList.remove("active");
      }
    });

    // 3. Renderizar el módulo específico si existe
    const moduleName = tabName.charAt(0).toUpperCase() + tabName.slice(1);
    if (window.VitaEquilibrio.Modules && window.VitaEquilibrio.Modules[moduleName]) {
      window.VitaEquilibrio.Modules[moduleName].render();
    }

    // Hacer scroll arriba
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};
