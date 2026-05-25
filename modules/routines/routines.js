// Módulo de Rutinas de Ejercicio - VitaEquilibrio
window.VitaEquilibrio = window.VitaEquilibrio || {};
window.VitaEquilibrio.Modules = window.VitaEquilibrio.Modules || {};

window.VitaEquilibrio.Modules.Routines = {
  currentFilters: {
    level: "all",
    type: "all",
    equipment: "all",
    searchQuery: ""
  },

  render() {
    const container = document.getElementById("sec-routines");
    if (!container) return;

    container.innerHTML = `
      <div class="section-header">
        <span class="sub">Movimiento Consciente</span>
        <h2>Entrenamiento Integral</h2>
        <p>Activa tu cuerpo físico y cultiva tu fuerza de voluntad con rutinas optimizadas para todos los niveles.</p>
      </div>

      <!-- Barra de Filtros -->
      <section class="filters-panel card">
        <div class="filter-group">
          <label for="routine-filter-level">Nivel de Condición</label>
          <select id="routine-filter-level" class="input-field">
            <option value="all">Todos los Niveles</option>
            <option value="principiante">Principiante</option>
            <option value="intermedio">Intermedio</option>
            <option value="avanzado">Avanzado</option>
          </select>
        </div>

        <div class="filter-group">
          <label for="routine-filter-type">Tipo de Ejercicio</label>
          <select id="routine-filter-type" class="input-field">
            <option value="all">Todos los Tipos</option>
            <option value="cardio">Cardio HIIT</option>
            <option value="fuerza">Fuerza</option>
            <option value="flexibilidad">Flexibilidad</option>
            <option value="yoga">Yoga Vinyasa</option>
            <option value="pilates">Pilates Core</option>
          </select>
        </div>

        <div class="filter-group">
          <label for="routine-filter-equipment">Equipamiento Necesario</label>
          <select id="routine-filter-equipment" class="input-field">
            <option value="all">Cualquier Equipamiento</option>
            <option value="sin-equipo">Sin equipo (Calistenia)</option>
            <option value="casa">En Casa (Básico)</option>
            <option value="gym">Gimnasio Completo</option>
          </select>
        </div>
      </section>

      <!-- Resultados -->
      <div class="recipes-results-header">
        <p class="results-count" id="routines-count">Mostrando 0 rutinas</p>
      </div>
      <div class="card-grid" id="routines-grid">
        <!-- Renderizado dinámico -->
      </div>
    `;

    this.setupListeners();
    this.filterAndRenderRoutines();
  },

  setupListeners() {
    const levelSelect = document.getElementById("routine-filter-level");
    const typeSelect = document.getElementById("routine-filter-type");
    const equipmentSelect = document.getElementById("routine-filter-equipment");

    // Sincronizar selectores con filtros actuales
    if (levelSelect) {
      levelSelect.value = this.currentFilters.level;
      levelSelect.addEventListener("change", (e) => {
        this.currentFilters.level = e.target.value;
        this.filterAndRenderRoutines();
      });
    }

    if (typeSelect) {
      typeSelect.value = this.currentFilters.type;
      typeSelect.addEventListener("change", (e) => {
        this.currentFilters.type = e.target.value;
        this.filterAndRenderRoutines();
      });
    }

    if (equipmentSelect) {
      equipmentSelect.value = this.currentFilters.equipment;
      equipmentSelect.addEventListener("change", (e) => {
        this.currentFilters.equipment = e.target.value;
        this.filterAndRenderRoutines();
      });
    }

    // Escuchar búsqueda global
    window.addEventListener("vita_global_search", (e) => {
      if (window.VitaEquilibrio.State.activeTab === "routines") {
        this.currentFilters.searchQuery = e.detail.query;
        this.filterAndRenderRoutines();
      }
    });
  },

  filterAndRenderRoutines() {
    const grid = document.getElementById("routines-grid");
    const countText = document.getElementById("routines-count");
    if (!grid) return;

    const allRoutines = window.VitaEquilibrio.Data.routines;
    const favorites = window.VitaEquilibrio.State.favorites.routines;

    // Lógica de filtrado
    const filtered = allRoutines.filter(routine => {
      if (this.currentFilters.level !== "all" && routine.level !== this.currentFilters.level) {
        return false;
      }
      if (this.currentFilters.type !== "all" && routine.type !== this.currentFilters.type) {
        return false;
      }
      if (this.currentFilters.equipment !== "all" && routine.equipment !== this.currentFilters.equipment) {
        return false;
      }
      if (this.currentFilters.searchQuery) {
        const query = this.currentFilters.searchQuery.toLowerCase();
        const matchesName = routine.name.toLowerCase().includes(query);
        const matchesAdvice = routine.holisticAdvice.toLowerCase().includes(query);
        if (!matchesName && !matchesAdvice) return false;
      }

      return true;
    });

    // Actualizar conteo
    if (countText) {
      countText.textContent = `Mostrando ${filtered.length} rutina${filtered.length === 1 ? '' : 's'}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-results">
          <p class="empty-icon">🏃‍♂️</p>
          <h3>No encontramos rutinas</h3>
          <p>Prueba a cambiar tus filtros de búsqueda.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(routine => {
      const isFav = favorites.includes(routine.id);
      
      // Mapear tags holísticos
      const tagsHTML = routine.tags.map(tag => {
        const text = tag.replace(/[^a-zA-ZáéíóúÁÉÍÓÚ]/g, '').trim().toLowerCase();
        let tagClass = "tag-physical";
        if (text.includes("físico") || text.includes("fisico")) tagClass = "tag-physical";
        if (text.includes("mental")) tagClass = "tag-mental";
        if (text.includes("espiritual")) tagClass = "tag-spiritual";
        
        return `<span class="tag ${tagClass}">${tag}</span>`;
      }).join("");

      let illustrationStyle = "";
      if (routine.id === "rutina-1") {
        illustrationStyle = "background: linear-gradient(135deg, #E2F0D9, #9B5DE5);";
      } else if (routine.id === "rutina-2") {
        illustrationStyle = "background: linear-gradient(135deg, #FFE3D8, #EF4444);";
      } else {
        illustrationStyle = "background: linear-gradient(135deg, #E2F0D9, #4CAF50);";
      }

      return `
        <div class="card routine-card" data-routine-id="${routine.id}">
          <div class="routine-video-placeholder" style="${illustrationStyle}">
            <span class="play-icon-decor">▶</span>
            <button class="routine-fav-btn ${isFav ? 'active' : ''}" data-rfav-id="${routine.id}" aria-label="Guardar rutina">
              ${isFav ? '❤️' : '🤍'}
            </button>
            <span class="routine-duration-badge">${routine.duration}</span>
          </div>
          <div class="routine-card-content">
            <div class="tag-container">${tagsHTML}</div>
            <h3>${routine.name}</h3>
            <div class="routine-meta">
              <span>📊 Nivel: ${routine.level.toUpperCase()}</span>
              <span>🛠️ Equip: ${routine.equipment.toUpperCase()}</span>
            </div>
            <p class="routine-advice-preview">💡 <em>${routine.holisticAdvice.substring(0, 75)}...</em></p>
            <button class="btn btn-secondary btn-routine-view" data-rview-id="${routine.id}">Iniciar Entrenamiento</button>
          </div>
        </div>
      `;
    }).join("");

    this.setupCardListeners();
  },

  setupCardListeners() {
    // Escuchar botón de favorito
    document.querySelectorAll(".routine-fav-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-rfav-id");
        this.toggleFavorite(id);
      });
    });

    // Escuchar botón iniciar
    document.querySelectorAll(".btn-routine-view").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = btn.getAttribute("data-rview-id");
        this.openRoutineModal(id);
      });
    });
  },

  toggleFavorite(routineId) {
    const state = window.VitaEquilibrio.State;
    const index = state.favorites.routines.indexOf(routineId);
    
    if (index > -1) {
      state.favorites.routines.splice(index, 1);
    } else {
      state.favorites.routines.push(routineId);
      state.userPoints += 25; // Puntos por entrenar/guardar
    }
    
    state.save();
    this.filterAndRenderRoutines();
  },

  openRoutineModal(routineId) {
    const routine = window.VitaEquilibrio.Data.routines.find(r => r.id === routineId);
    if (!routine) return;

    const modalOverlay = document.getElementById("global-modal");
    if (!modalOverlay) return;

    const favorites = window.VitaEquilibrio.State.favorites.routines;
    const isFav = favorites.includes(routine.id);

    let illustrationStyle = "";
    if (routine.id === "rutina-1") {
      illustrationStyle = "background: linear-gradient(135deg, #E2F0D9, #9B5DE5);";
    } else if (routine.id === "rutina-2") {
      illustrationStyle = "background: linear-gradient(135deg, #FFE3D8, #EF4444);";
    } else {
      illustrationStyle = "background: linear-gradient(135deg, #E2F0D9, #4CAF50);";
    }

    modalOverlay.innerHTML = `
      <div class="modal-content routine-modal">
        <button class="modal-close" id="modal-close-btn" aria-label="Cerrar">&times;</button>
        
        <!-- Mock Video Player -->
        <div class="modal-video-player" id="mock-video-player" style="${illustrationStyle}">
          <div class="player-overlay" id="player-overlay">
            <button class="player-play-btn" id="player-play-btn">▶</button>
            <p class="player-text">Click para iniciar simulación de video</p>
          </div>
          
          <div class="player-playing-state" id="player-playing-state" style="display: none;">
            <span class="playing-icon">🔥 Entrenando...</span>
            <div class="playing-controls">
              <span class="timer-display" id="player-timer">00:00</span>
              <button class="btn btn-primary btn-sm" id="player-stop-btn">Finalizar Rutina</button>
            </div>
            <div class="player-progress-bar"><div class="player-progress-fill" id="player-progress-fill"></div></div>
          </div>
        </div>

        <div class="modal-body-content">
          <div class="modal-header-row">
            <h2>${routine.name}</h2>
            <button class="modal-fav-btn ${isFav ? 'active' : ''}" id="modal-rfav-toggle" aria-label="Guardar">
              ${isFav ? '❤️ Guardada' : '🤍 Guardar'}
            </button>
          </div>

          <div class="recipe-meta-row">
            <span>📊 Nivel: ${routine.level.toUpperCase()}</span>
            <span>⏱️ Duración: ${routine.duration}</span>
            <span>🛠️ Equipamiento: ${routine.equipment.toUpperCase()}</span>
          </div>

          <div class="holistic-benefit-box" style="background: rgba(255, 107, 53, 0.08); border-left-color: var(--color-primary);">
            <h4 style="color: var(--color-primary);">💡 Consejo Holístico del Día</h4>
            <p>${routine.holisticAdvice}</p>
          </div>

          <div class="exercises-list-section">
            <h3>Lista de Ejercicios</h3>
            <div class="exercises-grid">
              ${routine.exercises.map((ex, idx) => `
                <div class="exercise-item">
                  <div class="ex-number">${idx + 1}</div>
                  <div class="ex-info">
                    <span class="ex-name">${ex.name}</span>
                    <span class="ex-reps">${ex.reps}</span>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `;

    modalOverlay.classList.add("active");

    // Lógica del Reproductor de Video
    let videoTimer = null;
    let secondsElapsed = 0;
    const totalSimulatedSecs = 120; // 2 minutos para simular en 120s
    
    const playBtn = document.getElementById("player-play-btn");
    const playerOverlay = document.getElementById("player-overlay");
    const playingState = document.getElementById("player-playing-state");
    const timerDisplay = document.getElementById("player-timer");
    const progressFill = document.getElementById("player-progress-fill");
    const stopBtn = document.getElementById("player-stop-btn");

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        playerOverlay.style.display = "none";
        playingState.style.display = "flex";
        
        videoTimer = setInterval(() => {
          secondsElapsed++;
          const mins = Math.floor(secondsElapsed / 60);
          const secs = secondsElapsed % 60;
          if (timerDisplay) {
            timerDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
          }
          
          const pct = (secondsElapsed / totalSimulatedSecs) * 100;
          if (progressFill) progressFill.style.width = `${Math.min(pct, 100)}%`;
          
          if (secondsElapsed >= totalSimulatedSecs) {
            clearInterval(videoTimer);
            finishRoutine();
          }
        }, 1000);
      });
    }

    const finishRoutine = () => {
      clearInterval(videoTimer);
      const state = window.VitaEquilibrio.State;
      state.userPoints += 50;
      // Incrementar racha al completar un ejercicio
      if (!state.streakLoggedToday) {
        state.streak += 1;
        state.streakLoggedToday = true;
        
        // Logro Racha Activa si llega a 3
        if (state.streak >= 3 && !state.userBadges.includes("badge-4")) {
          state.userBadges.push("badge-4");
        }
        
        alert("🎉 ¡Excelente entrenamiento! Tu racha de días activos ha subido. Ganaste 50 puntos de comunidad.");
      } else {
        alert("🎉 ¡Entrenamiento completado con éxito! Has sumado 50 puntos de comunidad.");
      }
      state.save();
      modalOverlay.classList.remove("active");
    };

    if (stopBtn) {
      stopBtn.addEventListener("click", () => {
        finishRoutine();
      });
    }

    // Cerrar modal
    const closeBtn = document.getElementById("modal-close-btn");
    closeBtn.addEventListener("click", () => {
      clearInterval(videoTimer);
      modalOverlay.classList.remove("active");
    });

    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) {
        clearInterval(videoTimer);
        modalOverlay.classList.remove("active");
      }
    });

    const modalRFavToggle = document.getElementById("modal-rfav-toggle");
    if (modalRFavToggle) {
      modalRFavToggle.addEventListener("click", () => {
        this.toggleFavorite(routine.id);
        this.openRoutineModal(routine.id);
      });
    }
  }
};
