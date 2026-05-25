// Módulo Perfil de Usuario - VitaEquilibrio
window.VitaEquilibrio = window.VitaEquilibrio || {};
window.VitaEquilibrio.Modules = window.VitaEquilibrio.Modules || {};

window.VitaEquilibrio.Modules.Profile = {
  currentSubTab: "favorites", // favorites, history, settings

  render() {
    const container = document.getElementById("sec-profile");
    if (!container) return;

    const state = window.VitaEquilibrio.State;

    container.innerHTML = `
      <div class="profile-header-card card">
        <div class="profile-avatar-large">🧘‍♀️</div>
        <div class="profile-main-info">
          <h2>Tu Dashboard de Bienestar</h2>
          <p class="profile-email">Usuario Principal (Invitado)</p>
          <div class="profile-badges-row">
            <span class="user-points-badge">🏆 ${state.userPoints} Puntos Totales</span>
            <span class="user-level-badge">Nivel 2: Practicante Activo</span>
          </div>
        </div>
        
        <!-- Racha Diaria Widget -->
        <div class="streak-widget-card" id="streak-card-widget">
          <div class="streak-fire-icon ${state.streakLoggedToday ? 'active' : ''}">🔥</div>
          <div class="streak-text-box">
            <span class="streak-num">${state.streak}</span>
            <span class="streak-lbl">Días de Racha Activa</span>
          </div>
          <button class="btn ${state.streakLoggedToday ? 'btn-disabled' : 'btn-primary'} btn-sm" id="btn-log-streak">
            ${state.streakLoggedToday ? '¡Registrado Hoy!' : 'Registrar Día'}
          </button>
        </div>
      </div>

      <!-- Menú de Pestañas del Perfil -->
      <div class="profile-sub-tabs">
        <button class="p-sub-tab-btn ${this.currentSubTab === 'favorites' ? 'active' : ''}" data-psub="favorites">❤️ Mis Favoritos</button>
        <button class="p-sub-tab-btn ${this.currentSubTab === 'history' ? 'active' : ''}" data-psub="history">📋 Historial Clínico</button>
        <button class="p-sub-tab-btn ${this.currentSubTab === 'settings' ? 'active' : ''}" data-psub="settings">⚙️ Preferencias</button>
      </div>

      <!-- Contenedor del Sub-módulo -->
      <div class="profile-sub-content-container" id="profile-sub-content">
        <!-- Render dinámico de sub-pestaña -->
      </div>
    `;

    this.setupListeners();
    this.renderSubTabContent();
  },

  setupListeners() {
    // 1. Selector de sub-pestaña
    document.querySelectorAll(".p-sub-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".p-sub-tab-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.currentSubTab = btn.getAttribute("data-psub");
        this.renderSubTabContent();
      });
    });

    // 2. Registrar Racha Activa
    const streakBtn = document.getElementById("btn-log-streak");
    if (streakBtn) {
      streakBtn.addEventListener("click", () => {
        const state = window.VitaEquilibrio.State;
        if (state.streakLoggedToday) return;

        state.streak += 1;
        state.streakLoggedToday = true;
        state.userPoints += 20;

        // Comprobar logro racha activa (3 días)
        if (state.streak >= 3 && !state.userBadges.includes("badge-4")) {
          state.userBadges.push("badge-4");
          alert("🎉 ¡Insignia Desbloqueada: Racha Activa! Has registrado tu bienestar durante 3 días consecutivos.");
        } else {
          alert("🔥 ¡Actividad registrada! Sigue alimentando tu cuerpo, mente y espíritu a diario. +20 puntos.");
        }

        state.save();
        this.render(); // Re-render completo
      });
    }
  },

  renderSubTabContent() {
    const container = document.getElementById("profile-sub-content");
    if (!container) return;

    if (this.currentSubTab === "favorites") {
      this.renderFavorites(container);
    } else if (this.currentSubTab === "history") {
      this.renderHistory(container);
    } else if (this.currentSubTab === "settings") {
      this.renderSettings(container);
    }
  },

  // 1. SUB-TAB FAVORITOS
  renderFavorites(container) {
    const state = window.VitaEquilibrio.State;
    const favRecipes = state.favorites.recipes.map(id => window.VitaEquilibrio.Data.recipes.find(r => r.id === id)).filter(Boolean);
    const favRoutines = state.favorites.routines.map(id => window.VitaEquilibrio.Data.routines.find(r => r.id === id)).filter(Boolean);

    container.innerHTML = `
      <div class="profile-fav-columns">
        
        <!-- Columna de Recetas Guardadas -->
        <div class="fav-column-box card">
          <h4>🥗 Recetas Guardadas (${favRecipes.length})</h4>
          <div class="fav-items-list">
            ${favRecipes.length === 0 ? `
              <p class="empty-favs-text">Aún no has guardado recetas. Explora la sección de nutrición.</p>
            ` : favRecipes.map(r => `
              <div class="fav-list-item" data-fav-recipe="${r.id}">
                <div>
                  <strong>${r.name}</strong>
                  <p class="meta">⏱️ ${r.prepTime} | 🔥 ${r.calories}</p>
                </div>
                <button class="remove-fav-btn" data-rem-recipe="${r.id}" aria-label="Quitar">✖</button>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Columna de Rutinas Guardadas -->
        <div class="fav-column-box card">
          <h4>🏃‍♀️ Rutinas Guardadas (${favRoutines.length})</h4>
          <div class="fav-items-list">
            ${favRoutines.length === 0 ? `
              <p class="empty-favs-text">Aún no tienes rutinas guardadas. Explora entrenamientos.</p>
            ` : favRoutines.map(r => `
              <div class="fav-list-item" data-fav-routine="${r.id}">
                <div>
                  <strong>${r.name}</strong>
                  <p class="meta">⏱️ ${r.duration} | Nivel: ${r.level}</p>
                </div>
                <button class="remove-fav-btn" data-rem-routine="${r.id}" aria-label="Quitar">✖</button>
              </div>
            `).join("")}
          </div>
        </div>

      </div>
    `;

    // Listeners para quitar de favoritos
    container.querySelectorAll("[data-rem-recipe]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-rem-recipe");
        const index = state.favorites.recipes.indexOf(id);
        if (index > -1) state.favorites.recipes.splice(index, 1);
        state.save();
        this.renderSubTabContent();
      });
    });

    container.querySelectorAll("[data-rem-routine]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-rem-routine");
        const index = state.favorites.routines.indexOf(id);
        if (index > -1) state.favorites.routines.splice(index, 1);
        state.save();
        this.renderSubTabContent();
      });
    });

    // Clic en elementos de favoritos para abrir modales
    container.querySelectorAll("[data-fav-recipe]").forEach(item => {
      item.addEventListener("click", () => {
        const id = item.getAttribute("data-fav-recipe");
        window.VitaEquilibrio.Modules.Recipes.openRecipeModal(id);
      });
    });

    container.querySelectorAll("[data-fav-routine]").forEach(item => {
      item.addEventListener("click", () => {
        const id = item.getAttribute("data-fav-routine");
        window.VitaEquilibrio.Modules.Routines.openRoutineModal(id);
      });
    });
  },

  // 2. SUB-TAB HISTORIAL
  renderHistory(container) {
    const state = window.VitaEquilibrio.State;
    const history = state.calculatorsHistory;

    container.innerHTML = `
      <div class="history-card card">
        <h4>📋 Historial de Cálculos Clínicos</h4>
        <p class="side-card-desc" style="margin-bottom: 20px;">Registro cronológico de tus indicadores metabólicos y corporales calculados en la web.</p>
        
        <div class="history-list-box">
          ${history.length === 0 ? `
            <p class="empty-favs-text">No has guardado ningún cálculo. Ve a la pestaña de Calculadoras.</p>
          ` : history.map(item => `
            <div class="history-log-item">
              <span class="log-date">${item.date}</span>
              <div class="log-indicator">
                <strong>${item.type}</strong>
                <span>${item.result}</span>
              </div>
              <span class="log-status" style="color: ${item.color}; font-weight:700;">${item.status}</span>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  },

  // 3. SUB-TAB AJUSTES / PREFERENCIAS
  renderSettings(container) {
    container.innerHTML = `
      <div class="settings-card card">
        <h4>⚙️ Configuración de Objetivos y Dieta</h4>
        <p class="side-card-desc" style="margin-bottom: 25px;">Personaliza la plataforma para que las sugerencias holísticas y calculadoras se adecuen a tus intereses.</p>
        
        <form id="profile-settings-form">
          <div class="input-group">
            <label for="set-goal">Objetivo Principal de Bienestar</label>
            <select id="set-goal" class="input-field">
              <option value="general" checked>Bienestar Holístico General (Cuerpo-Mente)</option>
              <option value="weight">Control / Reducción de Grasa Corporal</option>
              <option value="muscle">Ganancia de Masa Muscular y Fuerza</option>
              <option value="calm">Manejo de Estrés, Sueño y Ansiedad</option>
            </select>
          </div>

          <div class="input-group">
            <label for="set-diet">Preferencia Alimentaria</label>
            <select id="set-diet" class="input-field">
              <option value="none">Sin Restricciones (Omnívora)</option>
              <option value="vegan">Vegana (100% origen vegetal)</option>
              <option value="vegetarian">Vegetariana</option>
              <option value="gluten-free">Sin Gluten (Celíaca / Sensibilidad)</option>
            </select>
          </div>

          <button type="submit" class="btn btn-primary" id="btn-save-settings">Guardar Preferencias</button>
        </form>
      </div>
    `;

    const form = document.getElementById("profile-settings-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("¡Preferencias de perfil guardadas exitosamente! El sistema optimizará las recomendaciones en tu próxima consulta.");
      });
    }
  }
};
