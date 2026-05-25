// Módulo de Recetas - VitaEquilibrio
window.VitaEquilibrio = window.VitaEquilibrio || {};
window.VitaEquilibrio.Modules = window.VitaEquilibrio.Modules || {};

window.VitaEquilibrio.Modules.Recipes = {
  currentFilters: {
    objective: "all",
    diet: "all",
    prepTime: "all",
    searchQuery: ""
  },

  render() {
    const container = document.getElementById("sec-recipes");
    if (!container) return;

    container.innerHTML = `
      <div class="section-header">
        <span class="sub">Nutrición de Consciencia</span>
        <h2>Alimentación Balanceada</h2>
        <p>Recetas diseñadas para saciar tu apetito, estabilizar tu glucemia y elevar tu energía vital.</p>
      </div>

      <!-- Barra de Filtros -->
      <section class="filters-panel card">
        <div class="filter-group">
          <label for="filter-objective">Objetivo de Salud</label>
          <select id="filter-objective" class="input-field">
            <option value="all">Todos los Objetivos</option>
            <option value="energia">⚡ Elevar Energía</option>
            <option value="digestiva">🌱 Salud Digestiva</option>
            <option value="peso">⚖️ Control de Peso</option>
            <option value="musculo">💪 Ganar Músculo</option>
          </select>
        </div>

        <div class="filter-group">
          <label for="filter-diet">Tipo de Dieta</label>
          <select id="filter-diet" class="input-field">
            <option value="all">Todas las Dietas</option>
            <option value="vegana">Vegana</option>
            <option value="vegetariana">Vegetariana</option>
            <option value="sin-gluten">Sin Gluten</option>
            <option value="omnivora">Omnívora</option>
          </select>
        </div>

        <div class="filter-group">
          <label for="filter-time">Tiempo de Cocción</label>
          <select id="filter-time" class="input-field">
            <option value="all">Cualquier duración</option>
            <option value="15">Menos de 15 minutos</option>
            <option value="30">Menos de 30 minutos</option>
          </select>
        </div>
      </section>

      <!-- Grid de Recetas -->
      <div class="recipes-results-header">
        <p class="results-count" id="recipes-count">Mostrando 0 recetas</p>
      </div>
      <div class="card-grid" id="recipes-grid">
        <!-- Renderizado dinámico -->
      </div>
    `;

    this.setupListeners();
    this.filterAndRenderRecipes();
  },

  setupListeners() {
    const objectiveSelect = document.getElementById("filter-objective");
    const dietSelect = document.getElementById("filter-diet");
    const timeSelect = document.getElementById("filter-time");

    // Sincronizar selectores con filtros actuales
    if (objectiveSelect) {
      objectiveSelect.value = this.currentFilters.objective;
      objectiveSelect.addEventListener("change", (e) => {
        this.currentFilters.objective = e.target.value;
        this.filterAndRenderRecipes();
      });
    }

    if (dietSelect) {
      dietSelect.value = this.currentFilters.diet;
      dietSelect.addEventListener("change", (e) => {
        this.currentFilters.diet = e.target.value;
        this.filterAndRenderRecipes();
      });
    }

    if (timeSelect) {
      timeSelect.value = this.currentFilters.prepTime;
      timeSelect.addEventListener("change", (e) => {
        this.currentFilters.prepTime = e.target.value;
        this.filterAndRenderRecipes();
      });
    }

    // Escuchar búsqueda global
    window.addEventListener("vita_global_search", (e) => {
      if (window.VitaEquilibrio.State.activeTab === "recipes") {
        this.currentFilters.searchQuery = e.detail.query;
        this.filterAndRenderRecipes();
      }
    });
  },

  filterAndRenderRecipes() {
    const grid = document.getElementById("recipes-grid");
    const countText = document.getElementById("recipes-count");
    if (!grid) return;

    const allRecipes = window.VitaEquilibrio.Data.recipes;
    const favorites = window.VitaEquilibrio.State.favorites.recipes;

    // Lógica de filtrado
    const filtered = allRecipes.filter(recipe => {
      // Filtro objetivo
      if (this.currentFilters.objective !== "all" && recipe.objective !== this.currentFilters.objective) {
        return false;
      }
      // Filtro dieta
      if (this.currentFilters.diet !== "all" && recipe.diet !== this.currentFilters.diet) {
        return false;
      }
      // Filtro tiempo
      if (this.currentFilters.prepTime !== "all") {
        const mins = parseInt(recipe.prepTime);
        const targetMins = parseInt(this.currentFilters.prepTime);
        if (mins > targetMins) return false;
      }
      // Filtro de búsqueda
      if (this.currentFilters.searchQuery) {
        const query = this.currentFilters.searchQuery.toLowerCase();
        const matchesName = recipe.name.toLowerCase().includes(query);
        const matchesIngredient = recipe.ingredients.some(ing => ing.toLowerCase().includes(query));
        if (!matchesName && !matchesIngredient) return false;
      }

      return true;
    });

    // Actualizar conteo
    if (countText) {
      countText.textContent = `Mostrando ${filtered.length} receta${filtered.length === 1 ? '' : 's'}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-results">
          <p class="empty-icon">🥣</p>
          <h3>No encontramos recetas</h3>
          <p>Prueba a cambiar tus filtros de búsqueda.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(recipe => {
      const isFav = favorites.includes(recipe.id);
      
      // Mapear tags holísticos a clases CSS de tags
      const tagsHTML = recipe.tags.map(tag => {
        const text = tag.replace(/[^a-zA-ZáéíóúÁÉÍÓÚ]/g, '').trim().toLowerCase();
        let tagClass = "tag-nutrition";
        if (text.includes("físico") || text.includes("fisico")) tagClass = "tag-physical";
        if (text.includes("mental")) tagClass = "tag-mental";
        if (text.includes("espiritual")) tagClass = "tag-spiritual";
        
        return `<span class="tag ${tagClass}">${tag}</span>`;
      }).join("");

      // Emulación estética de imágenes mediante CSS gradients e iconos representativos
      let illustrationStyle = "";
      if (recipe.id === "receta-1") {
        illustrationStyle = "background: linear-gradient(135deg, #FFE3D8, #FFD166);";
      } else if (recipe.id === "receta-2") {
        illustrationStyle = "background: linear-gradient(135deg, #E2F0D9, #A9D18E);";
      } else if (recipe.id === "receta-3") {
        illustrationStyle = "background: linear-gradient(135deg, #E2F0D9, #FFD166);";
      } else {
        illustrationStyle = "background: linear-gradient(135deg, #FFF2CC, #F8CBAD);";
      }

      return `
        <div class="card recipe-card" data-recipe-id="${recipe.id}">
          <div class="recipe-img-placeholder" style="${illustrationStyle}">
            <span class="recipe-icon-decor">${recipe.id === 'receta-1' ? '🥗' : recipe.id === 'receta-2' ? '🐟' : recipe.id === 'receta-3' ? '🥤' : '🥞'}</span>
            <button class="fav-btn ${isFav ? 'active' : ''}" data-fav-id="${recipe.id}" aria-label="Guardar en favoritos">
              ${isFav ? '❤️' : '🤍'}
            </button>
          </div>
          <div class="recipe-card-content">
            <div class="tag-container">${tagsHTML}</div>
            <h3>${recipe.name}</h3>
            <div class="recipe-meta">
              <span>⏱️ ${recipe.prepTime}</span>
              <span>🔥 ${recipe.calories}</span>
            </div>
            <div class="recipe-macros-summary">
              <span>C: ${recipe.macros.carbs}</span>
              <span>P: ${recipe.macros.protein}</span>
              <span>G: ${recipe.macros.fat}</span>
            </div>
            <button class="btn btn-outline btn-recipe-view" data-view-id="${recipe.id}">Ver Receta Completa</button>
          </div>
        </div>
      `;
    }).join("");

    this.setupCardListeners();
  },

  setupCardListeners() {
    // Escuchar botón de favorito
    document.querySelectorAll(".fav-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation(); // Evitar abrir el modal
        const id = btn.getAttribute("data-fav-id");
        this.toggleFavorite(id);
      });
    });

    // Escuchar botón ver receta
    document.querySelectorAll(".btn-recipe-view").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = btn.getAttribute("data-view-id");
        this.openRecipeModal(id);
      });
    });
  },

  toggleFavorite(recipeId) {
    const state = window.VitaEquilibrio.State;
    const index = state.favorites.recipes.indexOf(recipeId);
    
    if (index > -1) {
      state.favorites.recipes.splice(index, 1);
    } else {
      state.favorites.recipes.push(recipeId);
      // Puntos de comunidad por guardar recetas saludables
      state.userPoints += 20;
      
      // Dar insignia de Súper Chef si guarda 3 favoritas
      if (state.favorites.recipes.length >= 3 && !state.userBadges.includes("badge-3")) {
        state.userBadges.push("badge-3");
        alert("🎉 ¡Nueva Insignia Desbloqueada: Súper Chef! Has guardado 3 de tus recetas favoritas.");
      }
    }
    
    state.save();
    this.filterAndRenderRecipes();
  },

  openRecipeModal(recipeId) {
    const recipe = window.VitaEquilibrio.Data.recipes.find(r => r.id === recipeId);
    if (!recipe) return;

    const modalOverlay = document.getElementById("global-modal");
    if (!modalOverlay) return;

    const favorites = window.VitaEquilibrio.State.favorites.recipes;
    const isFav = favorites.includes(recipe.id);

    let illustrationStyle = "";
    if (recipe.id === "receta-1") {
      illustrationStyle = "background: linear-gradient(135deg, #FFE3D8, #FFD166);";
    } else if (recipe.id === "receta-2") {
      illustrationStyle = "background: linear-gradient(135deg, #E2F0D9, #A9D18E);";
    } else if (recipe.id === "receta-3") {
      illustrationStyle = "background: linear-gradient(135deg, #E2F0D9, #FFD166);";
    } else {
      illustrationStyle = "background: linear-gradient(135deg, #FFF2CC, #F8CBAD);";
    }

    modalOverlay.innerHTML = `
      <div class="modal-content recipe-modal">
        <button class="modal-close" id="modal-close-btn" aria-label="Cerrar">&times;</button>
        
        <div class="modal-hero-placeholder" style="${illustrationStyle}">
          <span class="modal-icon-decor">${recipe.id === 'receta-1' ? '🥗' : recipe.id === 'receta-2' ? '🐟' : recipe.id === 'receta-3' ? '🥤' : '🥞'}</span>
        </div>

        <div class="modal-body-content">
          <div class="modal-header-row">
            <h2>${recipe.name}</h2>
            <button class="modal-fav-btn ${isFav ? 'active' : ''}" id="modal-fav-toggle" aria-label="Guardar">
              ${isFav ? '❤️ Guardada' : '🤍 Guardar'}
            </button>
          </div>

          <div class="recipe-meta-row">
            <span><strong>Prep:</strong> ${recipe.prepTime}</span>
            <span><strong>Calorías:</strong> ${recipe.calories}</span>
            <span><strong>Dieta:</strong> ${recipe.diet.toUpperCase()}</span>
          </div>

          <div class="holistic-benefit-box">
            <h4>💡 Enfoque Holístico Cuerpo-Mente</h4>
            <p>${recipe.holisticBenefit}</p>
          </div>

          <div class="recipe-nutritional-macros">
            <h3>Macros</h3>
            <div class="macros-bars-container">
              <div class="macro-bar-item">
                <span>Carbohidratos: ${recipe.macros.carbs}</span>
                <div class="bar"><div class="fill carbs" style="width: 60%"></div></div>
              </div>
              <div class="macro-bar-item">
                <span>Proteínas: ${recipe.macros.protein}</span>
                <div class="bar"><div class="fill protein" style="width: 25%"></div></div>
              </div>
              <div class="macro-bar-item">
                <span>Grasas: ${recipe.macros.fat}</span>
                <div class="bar"><div class="fill fat" style="width: 15%"></div></div>
              </div>
            </div>
          </div>

          <div class="recipe-columns">
            <div class="recipe-ingredients-col">
              <h3>Ingredientes</h3>
              <ul>
                ${recipe.ingredients.map(ing => `<li><span class="bullet">✔</span> ${ing}</li>`).join("")}
              </ul>
            </div>

            <div class="recipe-steps-col">
              <h3>Preparación</h3>
              <ol>
                ${recipe.steps.map(step => `<li>${step}</li>`).join("")}
              </ol>
            </div>
          </div>
        </div>
      </div>
    `;

    modalOverlay.classList.add("active");

    // Listeners del modal
    const closeBtn = document.getElementById("modal-close-btn");
    closeBtn.addEventListener("click", () => {
      modalOverlay.classList.remove("active");
    });

    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove("active");
      }
    });

    const modalFavToggle = document.getElementById("modal-fav-toggle");
    if (modalFavToggle) {
      modalFavToggle.addEventListener("click", () => {
        this.toggleFavorite(recipe.id);
        // Volver a renderizar modal para reflejar estado de fav
        this.openRecipeModal(recipe.id);
      });
    }
  }
};
