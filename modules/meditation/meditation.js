// Módulo de Meditación y Salud Mental - VitaEquilibrio
window.VitaEquilibrio = window.VitaEquilibrio || {};
window.VitaEquilibrio.Modules = window.VitaEquilibrio.Modules || {};

window.VitaEquilibrio.Modules.Meditation = {
  currentCategory: "all",
  activeTrack: null,
  audioPlaying: false,
  audioTimer: null,
  audioSeconds: 0,
  
  // Temporizador de Meditación
  timerMinutes: 5,
  timerSecondsLeft: 300,
  timerInterval: null,
  timerRunning: false,
  ambientSound: "rain", // rain, forest, waves, silence
  soundPlaying: false,

  render() {
    const container = document.getElementById("sec-meditation");
    if (!container) return;

    // Obtener track inicial si no hay ninguno activo
    if (!this.activeTrack && window.VitaEquilibrio.Data.meditations.length > 0) {
      this.activeTrack = window.VitaEquilibrio.Data.meditations[0];
    }

    container.innerHTML = `
      <div class="section-header">
        <span class="sub">Paz Mental y Enfoque</span>
        <h2>Salud Mental & Meditación</h2>
        <p>Reduce tus niveles de cortisol, combate la ansiedad y entrena tu atención plena con herramientas guiadas y sonidos naturales.</p>
      </div>

      <!-- Técnicas Rápidas de 5 Minutos -->
      <section class="quick-techniques-section">
        <h3>⚡ Técnicas de Calma Rápida (5 minutos)</h3>
        <div class="techniques-grid">
          <div class="technique-card card" id="tech-box-breathing">
            <span class="tech-icon">💨</span>
            <div>
              <h4>Respiración en Caja (4-4-4-4)</h4>
              <p>Técnica militar y zen para desactivar la respuesta de estrés en 60 segundos.</p>
            </div>
            <button class="btn btn-outline btn-sm">Iniciar</button>
          </div>

          <div class="technique-card card" id="tech-grounding">
            <span class="tech-icon">🧘‍♂️</span>
            <div>
              <h4>Grounding Consciente (5-4-3-2-1)</h4>
              <p>Ancla tu mente en el presente usando tus 5 sentidos físicos en momentos de pánico.</p>
            </div>
            <button class="btn btn-outline btn-sm">Iniciar</button>
          </div>
        </div>
      </section>

      <div class="meditation-split-layout">
        <!-- Panel Izquierdo: Reproductor de Audio y Listado -->
        <div class="meditation-audio-panel">
          
          <!-- Reproductor de Audio Activo -->
          <div class="audio-player-card card">
            <div class="player-wave-decor">
              <span class="wave-bar wb-1"></span>
              <span class="wave-bar wb-2"></span>
              <span class="wave-bar wb-3"></span>
              <span class="wave-bar wb-4"></span>
              <span class="wave-bar wb-5"></span>
            </div>
            <div class="player-info">
              <span class="player-category-tag">📻 REPRODUCTOR GUIADO</span>
              <h3 id="player-track-title">${this.activeTrack ? this.activeTrack.title : 'Selecciona una meditación'}</h3>
              <p id="player-track-desc">${this.activeTrack ? this.activeTrack.description : 'Elige una de las pistas listadas abajo para comenzar.'}</p>
            </div>
            <div class="player-controls-row">
              <div class="progress-container">
                <span class="time-label" id="track-time-elapsed">00:00</span>
                <div class="progress-bar-bg" id="track-progress-bar"><div class="progress-fill" id="track-progress-fill" style="width: 0%;"></div></div>
                <span class="time-label" id="track-time-total">${this.activeTrack ? this.activeTrack.duration : '10 min'}</span>
              </div>
              <div class="control-buttons">
                <button class="control-btn" id="btn-audio-rewind" aria-label="Retroceder 15s">⏪ 15s</button>
                <button class="control-btn play" id="btn-audio-play" aria-label="Reproducir">${this.audioPlaying ? '⏸' : '▶'}</button>
                <button class="control-btn" id="btn-audio-forward" aria-label="Adelantar 15s">15s ⏩</button>
              </div>
            </div>
          </div>

          <!-- Filtros de categoría -->
          <div class="categories-tabs">
            <button class="cat-tab-btn active" data-cat="all">Todos</button>
            <button class="cat-tab-btn" data-cat="respiracion">💨 Respiración</button>
            <button class="cat-tab-btn" data-cat="visualizacion">👁️ Visualización</button>
            <button class="cat-tab-btn" data-cat="mindfulness">🧠 Mindfulness</button>
            <button class="cat-tab-btn" data-cat="sueno">💤 Sueño</button>
            <button class="cat-tab-btn" data-cat="manejo-estres">🛡️ Estrés</button>
          </div>

          <!-- Listado de Pistas -->
          <div class="meditations-list" id="meditations-list-container">
            <!-- Render dinámico -->
          </div>
        </div>

        <!-- Panel Derecho: Temporizador Zen Interactivo -->
        <div class="meditation-timer-panel card">
          <h3>🧘 Timer de Meditación Silenciosa</h3>
          <p class="timer-panel-desc">Ideal para prácticas libres sin guía hablada. Selecciona un sonido ambiental relajante de fondo.</p>
          
          <div class="zen-timer-circle">
            <svg class="progress-ring" width="200" height="200">
              <circle class="progress-ring-bg" stroke="rgba(255,255,255,0.1)" stroke-width="8" fill="transparent" r="90" cx="100" cy="100" />
              <circle class="progress-ring-circle" id="timer-ring" stroke="var(--color-secondary)" stroke-width="8" fill="transparent" r="90" cx="100" cy="100" />
            </svg>
            <div class="zen-timer-display" id="zen-time-text">05:00</div>
          </div>

          <div class="timer-controls-box">
            <!-- Seleccionar Duración -->
            <div class="duration-selector-row">
              <button class="dur-btn" data-min="1">1m</button>
              <button class="dur-btn active" data-min="5">5m</button>
              <button class="dur-btn" data-min="10">10m</button>
              <button class="dur-btn" data-min="15">15m</button>
              <button class="dur-btn" data-min="20">20m</button>
            </div>

            <!-- Seleccionar Sonido -->
            <div class="sound-selector-group">
              <label>Sonido Ambiental</label>
              <div class="sounds-grid">
                <button class="sound-btn active" data-sound="rain">🌧️ Lluvia</button>
                <button class="sound-btn" data-sound="forest">🌳 Bosque</button>
                <button class="sound-btn" data-sound="waves">🌊 Océano</button>
                <button class="sound-btn" data-sound="silence">✨ Silencio</button>
              </div>
            </div>

            <div class="timer-actions">
              <button class="btn btn-secondary" id="btn-timer-start-stop">${this.timerRunning ? 'Pausar' : 'Iniciar Práctica'}</button>
              <button class="btn btn-ghost" id="btn-timer-reset">Reiniciar</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Artículos y Lecturas -->
      <section class="meditation-articles-section">
        <h3>📚 Lecturas Recomendadas: Ciencia del Bienestar</h3>
        <div class="card-grid" id="articles-grid">
          <!-- Render dinámico -->
        </div>
      </section>
    `;

    this.setupListeners();
    this.renderMeditationsList();
    this.renderArticles();
    this.updateZenTimerDisplay();
  },

  setupListeners() {
    // 1. Selector de pestañas de categoría
    document.querySelectorAll(".cat-tab-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        document.querySelectorAll(".cat-tab-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.currentCategory = btn.getAttribute("data-cat");
        this.renderMeditationsList();
      });
    });

    // 2. Lógica del botón Play de Audio
    const playBtn = document.getElementById("btn-audio-play");
    if (playBtn) {
      playBtn.addEventListener("click", () => {
        this.toggleAudio();
      });
    }

    const rewindBtn = document.getElementById("btn-audio-rewind");
    if (rewindBtn) {
      rewindBtn.addEventListener("click", () => this.adjustAudioTime(-15));
    }

    const forwardBtn = document.getElementById("btn-audio-forward");
    if (forwardBtn) {
      forwardBtn.addEventListener("click", () => this.adjustAudioTime(15));
    }

    // 3. Duración del temporizador Zen
    document.querySelectorAll(".dur-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (this.timerRunning) return; // No cambiar mientras corre
        document.querySelectorAll(".dur-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.timerMinutes = parseInt(btn.getAttribute("data-min"));
        this.timerSecondsLeft = this.timerMinutes * 60;
        this.updateZenTimerDisplay();
      });
    });

    // 4. Sonido del temporizador Zen
    document.querySelectorAll(".sound-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".sound-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.ambientSound = btn.getAttribute("data-sound");
      });
    });

    // 5. Iniciar / Pausar Temporizador Zen
    const timerActionBtn = document.getElementById("btn-timer-start-stop");
    if (timerActionBtn) {
      timerActionBtn.addEventListener("click", () => {
        this.toggleZenTimer();
      });
    }

    const timerResetBtn = document.getElementById("btn-timer-reset");
    if (timerResetBtn) {
      timerResetBtn.addEventListener("click", () => {
        this.resetZenTimer();
      });
    }

    // 6. Técnicas Rápidas
    const boxBtn = document.getElementById("tech-box-breathing");
    if (boxBtn) {
      boxBtn.addEventListener("click", () => this.openBreathingModal());
    }

    const groundingBtn = document.getElementById("tech-grounding");
    if (groundingBtn) {
      groundingBtn.addEventListener("click", () => this.openGroundingModal());
    }
  },

  renderMeditationsList() {
    const listContainer = document.getElementById("meditations-list-container");
    if (!listContainer) return;

    const all = window.VitaEquilibrio.Data.meditations;
    const filtered = this.currentCategory === "all"
      ? all
      : all.filter(m => m.category === this.currentCategory);

    listContainer.innerHTML = filtered.map(track => {
      const isCurrent = this.activeTrack && this.activeTrack.id === track.id;
      return `
        <div class="meditation-list-item ${isCurrent ? 'active' : ''}" data-track-id="${track.id}">
          <div class="track-play-indicator">${isCurrent && this.audioPlaying ? '⏸' : '▶'}</div>
          <div class="track-details">
            <h4>${track.title}</h4>
            <p>${track.description.substring(0, 80)}...</p>
          </div>
          <span class="track-duration">${track.duration}</span>
        </div>
      `;
    }).join("");

    // Agregar listeners de clic
    listContainer.querySelectorAll(".meditation-list-item").forEach(item => {
      item.addEventListener("click", () => {
        const id = item.getAttribute("data-track-id");
        this.selectTrack(id);
      });
    });
  },

  renderArticles() {
    const grid = document.getElementById("articles-grid");
    if (!grid) return;

    const articles = window.VitaEquilibrio.Data.articles;
    grid.innerHTML = articles.map(art => {
      return `
        <div class="card article-card" data-article-id="${art.id}">
          <div class="article-content">
            <span class="tag tag-mental">🧠 Neurociencia</span>
            <h3>${art.title}</h3>
            <p class="art-summary">${art.summary}</p>
            <button class="btn btn-ghost btn-sm btn-read-art" data-art-btn="${art.id}">Leer Artículo completo →</button>
          </div>
        </div>
      `;
    }).join("");

    grid.querySelectorAll(".btn-read-art").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-art-btn");
        this.openArticleModal(id);
      });
    });
  },

  selectTrack(trackId) {
    const track = window.VitaEquilibrio.Data.meditations.find(m => m.id === trackId);
    if (!track) return;

    // Si ya está seleccionada, hacer toggle play/pause
    if (this.activeTrack && this.activeTrack.id === track.id) {
      this.toggleAudio();
      return;
    }

    // Detener reproducción anterior
    this.stopAudio();

    this.activeTrack = track;
    this.audioSeconds = 0;
    this.audioPlaying = true;
    
    // Actualizar visualizaciones del reproductor
    document.getElementById("player-track-title").textContent = track.title;
    document.getElementById("player-track-desc").textContent = track.description;
    document.getElementById("track-time-total").textContent = track.duration;
    document.getElementById("btn-audio-play").textContent = '⏸';
    
    // Activar barras de onda animadas
    document.querySelectorAll(".wave-bar").forEach(bar => bar.classList.add("playing"));

    this.startAudioInterval();
    this.renderMeditationsList(); // Actualiza indicador de item activo
  },

  toggleAudio() {
    if (!this.activeTrack) return;

    const playBtn = document.getElementById("btn-audio-play");
    
    if (this.audioPlaying) {
      this.audioPlaying = false;
      if (playBtn) playBtn.textContent = '▶';
      clearInterval(this.audioTimer);
      document.querySelectorAll(".wave-bar").forEach(bar => bar.classList.remove("playing"));
    } else {
      this.audioPlaying = true;
      if (playBtn) playBtn.textContent = '⏸';
      this.startAudioInterval();
      document.querySelectorAll(".wave-bar").forEach(bar => bar.classList.add("playing"));
    }
    this.renderMeditationsList();
  },

  stopAudio() {
    this.audioPlaying = false;
    clearInterval(this.audioTimer);
    document.querySelectorAll(".wave-bar").forEach(bar => bar.classList.remove("playing"));
    const elapsedEl = document.getElementById("track-time-elapsed");
    const progressEl = document.getElementById("track-progress-fill");
    if (elapsedEl) elapsedEl.textContent = "00:00";
    if (progressEl) progressEl.style.width = "0%";
    const playBtn = document.getElementById("btn-audio-play");
    if (playBtn) playBtn.textContent = '▶';
  },

  adjustAudioTime(seconds) {
    if (!this.activeTrack) return;
    const totalMinutes = parseInt(this.activeTrack.duration);
    const totalSecs = totalMinutes * 60;
    
    this.audioSeconds = Math.max(0, Math.min(totalSecs, this.audioSeconds + seconds));
    this.updateAudioProgressDisplay(totalSecs);
  },

  startAudioInterval() {
    clearInterval(this.audioTimer);
    const totalMinutes = parseInt(this.activeTrack.duration);
    const totalSecs = totalMinutes * 60;

    this.audioTimer = setInterval(() => {
      this.audioSeconds++;
      this.updateAudioProgressDisplay(totalSecs);

      if (this.audioSeconds >= totalSecs) {
        clearInterval(this.audioTimer);
        this.audioPlaying = false;
        const playBtn = document.getElementById("btn-audio-play");
        if (playBtn) playBtn.textContent = '▶';
        document.querySelectorAll(".wave-bar").forEach(bar => bar.classList.remove("playing"));
        
        // Sumar puntos por meditar
        const state = window.VitaEquilibrio.State;
        state.userPoints += 30;
        
        // Check Zen Master Badge
        if (!state.userBadges.includes("badge-2")) {
          state.userBadges.push("badge-2");
          alert("🎉 ¡Nueva Insignia Desbloqueada: Zen Master! Has terminado tu meditación guiada con éxito.");
        } else {
          alert("🧘 Has finalizado tu meditación guiada. Tu mente se siente en paz. +30 puntos de comunidad.");
        }
        state.save();
        this.audioSeconds = 0;
        this.renderMeditationsList();
      }
    }, 1000);
  },

  updateAudioProgressDisplay(totalSecs) {
    const elapsedEl = document.getElementById("track-time-elapsed");
    const progressEl = document.getElementById("track-progress-fill");

    const mins = Math.floor(this.audioSeconds / 60);
    const secs = this.audioSeconds % 60;
    
    if (elapsedEl) elapsedEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    
    const pct = (this.audioSeconds / totalSecs) * 100;
    if (progressEl) progressEl.style.width = `${pct}%`;
  },

  // TEMPORIZADOR ZEN INTERACTIVO
  updateZenTimerDisplay() {
    const textEl = document.getElementById("zen-time-text");
    if (!textEl) return;

    const mins = Math.floor(this.timerSecondsLeft / 60);
    const secs = this.timerSecondsLeft % 60;
    textEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    // Actualizar anillo SVG
    const circle = document.getElementById("timer-ring");
    if (circle) {
      const radius = circle.r.baseVal.value;
      const circumference = radius * 2 * Math.PI;
      const totalInitial = this.timerMinutes * 60;
      const pct = (this.timerSecondsLeft / totalInitial);
      const strokeDashoffset = circumference - (pct * circumference);
      
      circle.style.strokeDasharray = `${circumference} ${circumference}`;
      circle.style.strokeDashoffset = strokeDashoffset;
    }
  },

  toggleZenTimer() {
    const actionBtn = document.getElementById("btn-timer-start-stop");

    if (this.timerRunning) {
      // Pausar
      this.timerRunning = false;
      if (actionBtn) actionBtn.textContent = "Iniciar Práctica";
      clearInterval(this.timerInterval);
    } else {
      // Iniciar
      this.timerRunning = true;
      if (actionBtn) actionBtn.textContent = "Pausar Meditación";
      
      const totalInitial = this.timerMinutes * 60;
      
      this.timerInterval = setInterval(() => {
        this.timerSecondsLeft--;
        this.updateZenTimerDisplay();

        if (this.timerSecondsLeft <= 0) {
          clearInterval(this.timerInterval);
          this.timerRunning = false;
          if (actionBtn) actionBtn.textContent = "Iniciar Práctica";
          
          alert(`🧘 ¡Sesión terminada! Has meditado en silencio durante ${this.timerMinutes} minutos con sonido de ${this.ambientSound.toUpperCase()}. Tu mente agradece este descanso.`);
          
          // Recompensa
          const state = window.VitaEquilibrio.State;
          state.userPoints += this.timerMinutes * 10; // 10 puntos por minuto
          state.save();

          this.timerSecondsLeft = this.timerMinutes * 60;
          this.updateZenTimerDisplay();
        }
      }, 1000);
    }
  },

  resetZenTimer() {
    clearInterval(this.timerInterval);
    this.timerRunning = false;
    this.timerSecondsLeft = this.timerMinutes * 60;
    this.updateZenTimerDisplay();
    const actionBtn = document.getElementById("btn-timer-start-stop");
    if (actionBtn) actionBtn.textContent = "Iniciar Práctica";
  },

  // MODAL RESPIRACIÓN EN CAJA 4-4-4-4
  openBreathingModal() {
    const modalOverlay = document.getElementById("global-modal");
    if (!modalOverlay) return;

    modalOverlay.innerHTML = `
      <div class="modal-content breathing-modal-content">
        <button class="modal-close" id="modal-close-btn" aria-label="Cerrar">&times;</button>
        <h2>Respiración en Caja (Práctica Consciente)</h2>
        <p>Sigue las instrucciones del indicador animado. Inhala, retén aire, exhala y retén pulmones vacíos en ciclos de 4 segundos.</p>
        
        <div class="breathing-circle-container">
          <div class="breathing-indicator" id="breath-indicator">Inicia</div>
          <span class="breathing-timer" id="breath-timer">4s</span>
        </div>

        <div class="breathing-instruction-box">
          <span id="breath-action-text" style="font-weight:700; color:var(--color-primary);">Listo...</span>
        </div>
        
        <button class="btn btn-secondary" id="btn-breath-start">Iniciar Ciclo</button>
      </div>
    `;

    modalOverlay.classList.add("active");

    const closeBtn = document.getElementById("modal-close-btn");
    closeBtn.addEventListener("click", () => {
      clearInterval(breathInterval);
      modalOverlay.classList.remove("active");
    });

    let breathInterval = null;
    let currentStep = 0; // 0: inhale, 1: hold full, 2: exhale, 3: hold empty
    let secondsLeft = 4;
    const startBtn = document.getElementById("btn-breath-start");

    const steps = [
      { text: "🌬️ INHALA SUAVEMENTE", cssClass: "inhale", helper: "Llena tus pulmones expandiendo el diafragma..." },
      { text: "🛡️ MANTÉN EL AIRE", cssClass: "hold-full", helper: "Mantén el aire con calma, relaja hombros..." },
      { text: "💨 EXHALA DESPACIO", cssClass: "exhale", helper: "Saca el aire por la boca desinflando el estómago..." },
      { text: "⏳ MANTÉN VACÍO", cssClass: "hold-empty", helper: "Quédate sin aire reteniendo pulmones vacíos..." }
    ];

    const runCycle = () => {
      const indicator = document.getElementById("breath-indicator");
      const timerText = document.getElementById("breath-timer");
      const actionText = document.getElementById("breath-action-text");

      if (indicator) {
        // Remover clases anteriores
        indicator.className = "breathing-indicator";
        indicator.classList.add(steps[currentStep].cssClass);
        indicator.textContent = steps[currentStep].text;
      }
      if (actionText) {
        actionText.textContent = steps[currentStep].helper;
      }

      secondsLeft = 4;
      if (timerText) timerText.textContent = `${secondsLeft}s`;

      clearInterval(breathInterval);
      breathInterval = setInterval(() => {
        secondsLeft--;
        if (timerText) timerText.textContent = `${secondsLeft}s`;

        if (secondsLeft <= 0) {
          currentStep = (currentStep + 1) % 4;
          runCycle();
        }
      }, 1000);
    };

    if (startBtn) {
      startBtn.addEventListener("click", () => {
        startBtn.style.display = "none";
        runCycle();
      });
    }
  },

  // MODAL GROUNDING 5-4-3-2-1
  openGroundingModal() {
    const modalOverlay = document.getElementById("global-modal");
    if (!modalOverlay) return;

    modalOverlay.innerHTML = `
      <div class="modal-content grounding-modal-content">
        <button class="modal-close" id="modal-close-btn" aria-label="Cerrar">&times;</button>
        <h2>Técnica de Grounding 5-4-3-2-1</h2>
        <p>Cuando sientas mucha ansiedad o sobrecarga mental, esta técnica redirige tus pensamientos hacia tu entorno físico inmediato para calmar el sistema de alerta simpático.</p>
        
        <div class="grounding-step-box" id="grounding-step-box">
          <div class="grounding-step-header">
            <span class="grounding-num-large">5</span>
            <h3>Cosas que puedas VER 👀</h3>
          </div>
          <p class="grounding-step-instruction">Mira a tu alrededor e identifica 5 objetos específicos en tu espacio. Nómbralos mentalmente con calma (ej. la lámpara, el lapicero, la planta, el reflejo en la ventana, un grano de madera en la mesa).</p>
          <button class="btn btn-primary" id="btn-next-grounding">Identificado</button>
        </div>
      </div>
    `;

    modalOverlay.classList.add("active");

    const steps = [
      {
        num: "5",
        title: "Cosas que puedas VER 👀",
        text: "Mira a tu alrededor e identifica 5 objetos específicos en tu espacio. Nómbralos mentalmente con calma (ej. la lámpara, el lapicero, la planta, el reflejo en la ventana, un grano de madera en la mesa)."
      },
      {
        num: "4",
        title: "Cosas que puedas TOCAR 🤚",
        text: "Siente 4 texturas diferentes bajo tus dedos o piel. Tócalas conscientemente sintiendo su temperatura (ej. la tela de tu camisa, el frío metal de una silla, la rugosidad de una planta, la suavidad de tus manos)."
      },
      {
        num: "3",
        title: "Cosas que puedas ESCUCHAR 👂",
        text: "Cierra un momento los ojos y detecta 3 sonidos a la distancia o de fondo. Concéntrate en sus vibraciones (ej. el zumbido de la nevera, el canto de un pájaro afuera, el pasar de un carro, el sonido de tu propia respiración)."
      },
      {
        num: "2",
        title: "Cosas que puedas OLER 👃",
        text: "Busca 2 olores en tu entorno. Si no hay olores intensos, evoca aromas que te traigan paz o acércate a tu piel o una infusión (ej. el aroma a café, el perfume en tu muñeca, el olor de las hojas secas)."
      },
      {
        num: "1",
        title: "Cosa que puedas SABOREAR 👅",
        text: "Concéntrate en 1 sabor en tu boca. O toma un trago de agua fría, siente la humedad y el frescor en tu garganta."
      }
    ];

    let currentStep = 0;
    const closeBtn = document.getElementById("modal-close-btn");
    closeBtn.addEventListener("click", () => modalOverlay.classList.remove("active"));

    const stepBox = document.getElementById("grounding-step-box");
    
    const updateGroundingStep = () => {
      if (currentStep >= steps.length) {
        // Fin de la técnica
        stepBox.innerHTML = `
          <div style="text-align:center; padding: 20px 0;">
            <span style="font-size:3.5rem;">🧘‍♀️</span>
            <h3 style="margin:15px 0;">¡Anclaje Completado!</h3>
            <p style="margin-bottom:20px; color:var(--color-text-muted);">Has regresado tu mente al aquí y al ahora. Respira hondo una vez más y continúa tu día con serenidad.</p>
            <button class="btn btn-secondary" id="btn-finish-grounding">Finalizar Práctica</button>
          </div>
        `;
        document.getElementById("btn-finish-grounding").addEventListener("click", () => {
          // Recompensa
          const state = window.VitaEquilibrio.State;
          state.userPoints += 20;
          state.save();
          modalOverlay.classList.remove("active");
        });
        return;
      }

      const step = steps[currentStep];
      stepBox.innerHTML = `
        <div class="grounding-step-header">
          <span class="grounding-num-large">${step.num}</span>
          <h3>${step.title}</h3>
        </div>
        <p class="grounding-step-instruction">${step.text}</p>
        <button class="btn btn-primary" id="btn-next-grounding">Identificado</button>
      `;

      document.getElementById("btn-next-grounding").addEventListener("click", () => {
        currentStep++;
        updateGroundingStep();
      });
    };

    // Registrar primer listener
    document.getElementById("btn-next-grounding").addEventListener("click", () => {
      currentStep++;
      updateGroundingStep();
    });
  },

  openArticleModal(artId) {
    const art = window.VitaEquilibrio.Data.articles.find(a => a.id === artId);
    if (!art) return;

    const modalOverlay = document.getElementById("global-modal");
    if (!modalOverlay) return;

    modalOverlay.innerHTML = `
      <div class="modal-content article-modal-content">
        <button class="modal-close" id="modal-close-btn" aria-label="Cerrar">&times;</button>
        <span class="tag tag-mental">🧠 Neurociencia del Bienestar</span>
        <h2 style="margin: 15px 0 10px 0;">${art.title}</h2>
        <p style="font-style:italic; color:var(--color-text-muted); margin-bottom:20px;">${art.summary}</p>
        <div class="article-body-text" style="line-height:1.7; color:var(--color-text-dark); font-size:0.95rem;">
          <p>${art.content}</p>
        </div>
      </div>
    `;

    modalOverlay.classList.add("active");
    const closeBtn = document.getElementById("modal-close-btn");
    closeBtn.addEventListener("click", () => modalOverlay.classList.remove("active"));
  }
};
