// Módulo de Calculadoras de Salud - VitaEquilibrio
window.VitaEquilibrio = window.VitaEquilibrio || {};
window.VitaEquilibrio.Modules = window.VitaEquilibrio.Modules || {};

window.VitaEquilibrio.Modules.Calculators = {
  activeCalc: "imc", // imc, tmb, macros, hydration

  render() {
    const container = document.getElementById("sec-calculators");
    if (!container) return;

    container.innerHTML = `
      <div class="section-header">
        <span class="sub">Bio-Indicadores</span>
        <h2>Calculadoras de Salud Integral</h2>
        <p>Mide tu estado actual físico y obtén pautas calóricas e hídricas respaldadas por fórmulas de nutrición científica.</p>
      </div>

      <!-- Pestañas de Selección de Calculadora -->
      <div class="calc-tabs">
        <button class="calc-tab-btn ${this.activeCalc === 'imc' ? 'active' : ''}" data-calc="imc">⚖️ IMC (Masa Corporal)</button>
        <button class="calc-tab-btn ${this.activeCalc === 'tmb' ? 'active' : ''}" data-calc="tmb">🔥 TMB (Metabolismo)</button>
        <button class="calc-tab-btn ${this.activeCalc === 'macros' ? 'active' : ''}" data-calc="macros">🥑 Macronutrientes</button>
        <button class="calc-tab-btn ${this.activeCalc === 'hydration' ? 'active' : ''}" data-calc="hydration">💧 Hidratación</button>
      </div>

      <div class="calc-main-container card">
        <!-- Renderizado dinámico del formulario según la calculadora activa -->
        <div class="calc-grid-layout">
          <div class="calc-form-side" id="calc-form-container">
            <!-- Formulario dinámico -->
          </div>
          <div class="calc-results-side" id="calc-results-container">
            <!-- Indicador vacío inicial o resultados -->
            <div class="results-empty-state">
              <span class="empty-icon">📊</span>
              <h3>Ingresa tus datos</h3>
              <p>Completa el formulario de la izquierda para obtener tus cálculos personalizados y recomendaciones holísticas.</p>
            </div>
          </div>
        </div>
      </div>
    `;

    this.setupListeners();
    this.renderActiveCalculatorForm();
  },

  setupListeners() {
    document.querySelectorAll(".calc-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".calc-tab-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.activeCalc = btn.getAttribute("data-calc");
        this.renderActiveCalculatorForm();
        // Limpiar resultados
        const resultsEl = document.getElementById("calc-results-container");
        if (resultsEl) {
          resultsEl.innerHTML = `
            <div class="results-empty-state">
              <span class="empty-icon">📊</span>
              <h3>Ingresa tus datos</h3>
              <p>Completa el formulario de la izquierda para obtener tus cálculos personalizados y recomendaciones holísticas.</p>
            </div>
          `;
        }
      });
    });
  },

  renderActiveCalculatorForm() {
    const formContainer = document.getElementById("calc-form-container");
    if (!formContainer) return;

    if (this.activeCalc === "imc") {
      formContainer.innerHTML = `
        <h3>Calculadora de IMC</h3>
        <p class="calc-desc-text">El Índice de Masa Corporal evalúa la relación entre peso y altura para estimar la grasa corporal general.</p>
        <form id="form-calc-imc">
          <div class="input-group">
            <label for="imc-weight">Peso (kg)</label>
            <input type="number" id="imc-weight" class="input-field" placeholder="Ej. 70" required min="30" max="250" step="0.1">
          </div>
          <div class="input-group">
            <label for="imc-height">Altura (cm)</label>
            <input type="number" id="imc-height" class="input-field" placeholder="Ej. 175" required min="100" max="250">
          </div>
          <button type="submit" class="btn btn-primary w-full">Calcular IMC</button>
        </form>
      `;
      this.setupImcFormListener();
    } else if (this.activeCalc === "tmb") {
      formContainer.innerHTML = `
        <h3>Tasa Metabólica Basal (BMR)</h3>
        <p class="calc-desc-text">Calcula las calorías mínimas que tu cuerpo necesita en reposo absoluto para realizar funciones básicas de vida.</p>
        <form id="form-calc-tmb">
          <div class="input-group">
            <label>Género Biológico</label>
            <div class="gender-radio-group">
              <label class="radio-label"><input type="radio" name="tmb-gender" value="male" checked> Masculino</label>
              <label class="radio-label"><input type="radio" name="tmb-gender" value="female"> Femenino</label>
            </div>
          </div>
          <div class="input-grid">
            <div class="input-group">
              <label for="tmb-weight">Peso (kg)</label>
              <input type="number" id="tmb-weight" class="input-field" required min="35" max="250">
            </div>
            <div class="input-group">
              <label for="tmb-height">Altura (cm)</label>
              <input type="number" id="tmb-height" class="input-field" required min="100" max="250">
            </div>
          </div>
          <div class="input-grid">
            <div class="input-group">
              <label for="tmb-age">Edad (años)</label>
              <input type="number" id="tmb-age" class="input-field" required min="12" max="100">
            </div>
            <div class="input-group">
              <label for="tmb-activity">Nivel de Actividad</label>
              <select id="tmb-activity" class="input-field">
                <option value="1.2">Sedentario (poco o nada de ejercicio)</option>
                <option value="1.375">Actividad Ligera (1-3 días/semana)</option>
                <option value="1.55">Actividad Moderada (3-5 días/semana)</option>
                <option value="1.725">Actividad Intensa (6-7 días/semana)</option>
                <option value="1.9">Muy Intensa (atletas, entrenos doble turno)</option>
              </select>
            </div>
          </div>
          <button type="submit" class="btn btn-primary w-full">Calcular Metabolismo</button>
        </form>
      `;
      this.setupTmbFormListener();
    } else if (this.activeCalc === "macros") {
      formContainer.innerHTML = `
        <h3>Macronutrientes Personalizados</h3>
        <p class="calc-desc-text">Reparte tus calorías diarias en carbohidratos, proteínas y grasas según tu meta específica.</p>
        <form id="form-calc-macros">
          <div class="input-group">
            <label for="macros-calories">Calorías Diarias Objetivo (kcal)</label>
            <input type="number" id="macros-calories" class="input-field" placeholder="Ej. 2000" required min="1000" max="5000">
            <span class="calc-form-tip">💡 Puedes usar el resultado de tu TMB</span>
          </div>
          <div class="input-group">
            <label for="macros-goal">Objetivo Corporal</label>
            <select id="macros-goal" class="input-field">
              <option value="lose">Perder Grasa / Definición (Déficit)</option>
              <option value="maintain">Mantener Peso / Composición</option>
              <option value="gain">Ganar Músculo / Volumen (Superávit)</option>
            </select>
          </div>
          <div class="input-group">
            <label for="macros-diet">Enfoque Nutricional</label>
            <select id="macros-diet" class="input-field">
              <option value="balanced">Equilibrado (40% C, 30% P, 30% G)</option>
              <option value="low-carb">Bajo en Carbos (20% C, 40% P, 40% G)</option>
              <option value="high-carb">Rendimiento Físico (60% C, 20% P, 20% G)</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary w-full">Calcular Macros</button>
        </form>
      `;
      this.setupMacrosFormListener();
    } else if (this.activeCalc === "hydration") {
      formContainer.innerHTML = `
        <h3>Calculadora de Hidratación</h3>
        <p class="calc-desc-text">Determina el agua exacta que tu cuerpo necesita según tu peso y la transpiración provocada por el ejercicio.</p>
        <form id="form-calc-hydration">
          <div class="input-group">
            <label for="hyd-weight">Peso Corporal (kg)</label>
            <input type="number" id="hyd-weight" class="input-field" required min="30" max="250">
          </div>
          <div class="input-group">
            <label for="hyd-exercise">Ejercicio Diario</label>
            <select id="hyd-exercise" class="input-field">
              <option value="none">Sin ejercicio activo hoy</option>
              <option value="30">30 minutos de actividad moderada</option>
              <option value="60">60 minutos de ejercicio regular</option>
              <option value="90">90+ minutos de entrenamiento intenso</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary w-full">Calcular Consumo Hídrico</button>
        </form>
      `;
      this.setupHydrationFormListener();
    }
  },

  // 1. ESCUCHAR IMC
  setupImcFormListener() {
    const form = document.getElementById("form-calc-imc");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const weight = parseFloat(document.getElementById("imc-weight").value);
      const heightCm = parseFloat(document.getElementById("imc-height").value);
      const heightM = heightCm / 100;
      
      const imc = (weight / (heightM * heightM)).toFixed(1);
      
      let status = "";
      let color = "";
      let recommendation = "";
      let ctaTab = "recipes";
      let ctaText = "Ver Recetas Saludables";

      if (imc < 18.5) {
        status = "Bajo Peso";
        color = "#3182CE"; // Blue
        recommendation = "Te recomendamos un enfoque de superávit calórico controlado con alimentos ricos en grasas saludables (aguacate, frutos secos) y proteína limpia. Incorpora rutinas de fuerza muscular para ganar peso de calidad.";
        ctaTab = "recipes";
        ctaText = "Ver Recetas de Energía";
      } else if (imc >= 18.5 && imc < 25) {
        status = "Peso Saludable";
        color = "#4CAF50"; // Green
        recommendation = "¡Excelente equilibrio! Tu peso actual se encuentra en un rango óptimo. Continúa con una dieta variada y rica en antioxidantes y entrena de 3 a 4 veces por semana variando yoga y fuerza.";
        ctaTab = "routines";
        ctaText = "Ver Rutinas de Ejercicio";
      } else if (imc >= 25 && imc < 30) {
        status = "Sobrepeso";
        color = "#DD6B20"; // Orange
        recommendation = "Te sugerimos un ligero déficit calórico. Incrementa tu hidratación a un vaso antes de cada comida y concéntrate en recetas con verduras densas y cereales integrales. Agrega 20 minutos de ejercicio HIIT cardiovascular al día.";
        ctaTab = "routines";
        ctaText = "Iniciar HIIT Metabólico";
      } else {
        status = "Obesidad";
        color = "#E53E3E"; // Red
        recommendation = "Recomendamos un enfoque multidisciplinario. Prioriza caminatas conscientes diarias, hidrátate bien y reduce azúcares simples y procesados. El yoga y la meditación te ayudarán a regular la ansiedad por comer.";
        ctaTab = "meditation";
        ctaText = "Ver Meditaciones de Estrés";
      }

      this.showImcResult(imc, status, color, recommendation, ctaTab, ctaText);
      this.saveCalculationToHistory("IMC", imc, status, color);
    });
  },

  showImcResult(imc, status, color, recommendation, ctaTab, ctaText) {
    const resultsContainer = document.getElementById("calc-results-container");
    if (!resultsContainer) return;

    // Calcular posición aproximada del indicador de aguja del velocímetro (15% a 85% de barra)
    let pointerPercent = 50;
    const val = parseFloat(imc);
    if (val < 16) pointerPercent = 15;
    else if (val >= 16 && val < 18.5) pointerPercent = 15 + ((val - 16) / 2.5) * 15;
    else if (val >= 18.5 && val < 25) pointerPercent = 30 + ((val - 18.5) / 6.5) * 20;
    else if (val >= 25 && val < 30) pointerPercent = 50 + ((val - 25) / 5) * 20;
    else pointerPercent = 70 + Math.min(15, ((val - 30) / 10) * 15);

    resultsContainer.innerHTML = `
      <div class="result-box fade-in-section">
        <span class="result-badge" style="background: ${color}">${status}</span>
        <div class="result-value-display">
          <span class="value-num">${imc}</span>
          <span class="value-lbl">Tu IMC</span>
        </div>

        <!-- Semáforo visual -->
        <div class="imc-gauge-bar">
          <div class="gauge-ranges">
            <span class="range blue" title="Bajo Peso"></span>
            <span class="range green" title="Normal"></span>
            <span class="range orange" title="Sobrepeso"></span>
            <span class="range red" title="Obesidad"></span>
          </div>
          <div class="gauge-pointer" style="left: ${pointerPercent}%"></div>
        </div>
        <div class="gauge-labels">
          <span>18.5</span>
          <span>25.0</span>
          <span>30.0</span>
        </div>

        <div class="result-description-box">
          <h4>Pauta Holística Recomendada</h4>
          <p>${recommendation}</p>
        </div>

        <button class="btn btn-primary w-full" id="btn-calc-cta" data-go-cta="${ctaTab}">${ctaText}</button>
      </div>
    `;

    document.getElementById("btn-calc-cta").addEventListener("click", () => {
      window.VitaEquilibrio.Router.navigate(ctaTab);
    });
  },

  // 2. ESCUCHAR TMB (Basal Metabolismo)
  setupTmbFormListener() {
    const form = document.getElementById("form-calc-tmb");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const gender = form.querySelector("input[name='tmb-gender']:checked").value;
      const weight = parseFloat(document.getElementById("tmb-weight").value);
      const height = parseFloat(document.getElementById("tmb-height").value);
      const age = parseInt(document.getElementById("tmb-age").value);
      const activityFactor = parseFloat(document.getElementById("tmb-activity").value);

      // Harris-Benedict revisada por Mifflin-St Jeor
      let bmr = 0;
      if (gender === "male") {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
      } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
      }

      const maintenanceCalories = Math.round(bmr * activityFactor);
      bmr = Math.round(bmr);

      this.showTmbResult(bmr, maintenanceCalories);
      this.saveCalculationToHistory("TMB", `${maintenanceCalories} kcal`, "Gasto Diario", "var(--color-secondary)");
    });
  },

  showTmbResult(bmr, maintenanceCalories) {
    const resultsContainer = document.getElementById("calc-results-container");
    if (!resultsContainer) return;

    resultsContainer.innerHTML = `
      <div class="result-box fade-in-section">
        <span class="result-badge" style="background: var(--color-secondary)">Tasa Metabólica</span>
        
        <div class="tmb-results-cards">
          <div class="tmb-card">
            <span class="tmb-val">${bmr} kcal</span>
            <span class="tmb-lbl">Metabolismo Basal (En reposo)</span>
          </div>
          <div class="tmb-card highlighted">
            <span class="tmb-val">${maintenanceCalories} kcal</span>
            <span class="tmb-lbl">Gasto Diario Total (Mantenimiento)</span>
          </div>
        </div>

        <div class="result-description-box">
          <h4>💡 Interpretación de tu Gasto Energético</h4>
          <p>Para **perder grasa** de forma saludable, te recomendamos restar entre 300 y 500 kcal a tu gasto diario total (apuntando a unas <strong>${maintenanceCalories - 400} kcal</strong>).</p>
          <p style="margin-top: 10px;">Para **ganar músculo** de forma limpia, suma entre 200 y 400 kcal (apuntando a <strong>${maintenanceCalories + 300} kcal</strong>).</p>
        </div>

        <button class="btn btn-outline w-full" id="btn-tmb-cta">Calcular Macronutrientes para este objetivo</button>
      </div>
    `;

    document.getElementById("btn-tmb-cta").addEventListener("click", () => {
      // Navegar a macros y rellenar automáticamente las calorías
      this.activeCalc = "macros";
      this.render();
      const calInput = document.getElementById("macros-calories");
      if (calInput) calInput.value = maintenanceCalories;
    });
  },

  // 3. ESCUCHAR MACROS
  setupMacrosFormListener() {
    const form = document.getElementById("form-calc-macros");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const calories = parseFloat(document.getElementById("macros-calories").value);
      const goal = document.getElementById("macros-goal").value;
      const diet = document.getElementById("macros-diet").value;

      // Calcular calorías finales
      let targetCalories = calories;
      if (goal === "lose") targetCalories = calories - 400;
      else if (goal === "gain") targetCalories = calories + 300;

      // Distribuir porcentajes
      let pctCarbs = 40;
      let pctProtein = 30;
      let pctFat = 30;

      if (diet === "low-carb") {
        pctCarbs = 20; pctProtein = 40; pctFat = 40;
      } else if (diet === "high-carb") {
        pctCarbs = 60; pctProtein = 20; pctFat = 20;
      }

      // Convertir a gramos (Carbos: 4 kcal/g, Proteínas: 4 kcal/g, Grasas: 9 kcal/g)
      const gramsCarbs = Math.round((targetCalories * (pctCarbs / 100)) / 4);
      const gramsProtein = Math.round((targetCalories * (pctProtein / 100)) / 4);
      const gramsFat = Math.round((targetCalories * (pctFat / 100)) / 9);

      this.showMacrosResult(targetCalories, pctCarbs, pctProtein, pctFat, gramsCarbs, gramsProtein, gramsFat);
      this.saveCalculationToHistory("Macros", `${gramsProtein}g Proteína`, "Nutricional", "var(--color-accent)");
    });
  },

  showMacrosResult(calories, pctC, pctP, pctF, gC, gP, gF) {
    const resultsContainer = document.getElementById("calc-results-container");
    if (!resultsContainer) return;

    resultsContainer.innerHTML = `
      <div class="result-box fade-in-section">
        <span class="result-badge" style="background: #D97706">Reparto de Macronutrientes</span>
        <div class="result-value-display">
          <span class="value-num">${calories} kcal</span>
          <span class="value-lbl">Calorías Diarias Ajustadas</span>
        </div>

        <div class="macros-charts-display">
          <!-- Carbos -->
          <div class="macro-chart-row">
            <div class="macro-label-grp">
              <span class="macro-badge" style="background: var(--color-accent)"></span>
              <strong>Carbohidratos (${pctC}%)</strong>
            </div>
            <div class="macro-result-val">${gC} g</div>
          </div>
          <!-- Proteínas -->
          <div class="macro-chart-row">
            <div class="macro-label-grp">
              <span class="macro-badge" style="background: var(--color-secondary)"></span>
              <strong>Proteínas (${pctP}%)</strong>
            </div>
            <div class="macro-result-val">${gP} g</div>
          </div>
          <!-- Grasas -->
          <div class="macro-chart-row">
            <div class="macro-label-grp">
              <span class="macro-badge" style="background: var(--color-primary)"></span>
              <strong>Grasas (${pctF}%)</strong>
            </div>
            <div class="macro-result-val">${gF} g</div>
          </div>
        </div>

        <div class="result-description-box" style="margin-top: 20px;">
          <h4>🥗 Recomendación de Platos</h4>
          <p>Prioriza fuentes de carbohidratos de absorción lenta (quinoa, avena), proteínas de alto valor biológico (legumbres activadas, salmón) y grasas insaturadas cardioprotectoras (aguacate, aceite de oliva virgen extra).</p>
        </div>

        <button class="btn btn-primary w-full" id="btn-macros-cta">Explorar recetas alineadas con este reparto</button>
      </div>
    `;

    document.getElementById("btn-macros-cta").addEventListener("click", () => {
      window.VitaEquilibrio.Router.navigate("recipes");
    });
  },

  // 4. ESCUCHAR HIDRATACIÓN
  setupHydrationFormListener() {
    const form = document.getElementById("form-calc-hydration");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const weight = parseFloat(document.getElementById("hyd-weight").value);
      const exercise = document.getElementById("hyd-exercise").value;

      // Base: 35 ml de agua por kg de peso
      let waterMl = weight * 35;

      // Añadir por ejercicio
      if (exercise === "30") waterMl += 350;
      else if (exercise === "60") waterMl += 700;
      else if (exercise === "90") waterMl += 1000;

      const waterLiters = (waterMl / 1000).toFixed(1);
      const cups = Math.round(waterMl / 250); // Tazas de 250ml

      this.showHydrationResult(waterLiters, cups);
      this.saveCalculationToHistory("Hidratación", `${waterLiters} Litros`, "Hidratación", "#3182CE");
    });
  },

  showHydrationResult(liters, cups) {
    const resultsContainer = document.getElementById("calc-results-container");
    if (!resultsContainer) return;

    resultsContainer.innerHTML = `
      <div class="result-box fade-in-section">
        <span class="result-badge" style="background: #3182CE">Meta Hídrica Diaria</span>
        
        <div class="hydration-display">
          <div class="water-glass-art">💧</div>
          <div class="hydration-values">
            <span class="hyd-large-val">${liters} Litros</span>
            <span class="hyd-sub-val">Equivalente a unas <strong>${cups} tazas</strong> de agua de 250ml.</span>
          </div>
        </div>

        <div class="result-description-box">
          <h4>💡 Consejos de Hidratación Consciente</h4>
          <ul>
            <li>Toma 1 taza de agua tibia al despertar para activar tu peristaltismo intestinal.</li>
            <li>No esperes a tener sed; la sed es un síntoma de deshidratación celular del 1%.</li>
            <li>Si entrenas, consume la mitad de tu requerimiento antes y durante el ejercicio.</li>
          </ul>
        </div>

        <button class="btn btn-outline w-full" id="btn-hyd-close">Registrar actividad de hoy</button>
      </div>
    `;

    document.getElementById("btn-hyd-close").addEventListener("click", () => {
      // Registrar racha/puntos
      window.VitaEquilibrio.Router.navigate("profile");
    });
  },

  saveCalculationToHistory(type, result, status, color) {
    const state = window.VitaEquilibrio.State;
    const dateStr = "Hoy";
    
    // Guardar en el historial al principio
    state.calculatorsHistory.unshift({
      date: dateStr,
      type: type,
      result: result,
      status: status,
      color: color
    });

    state.userPoints += 15; // Ganar puntos por cuidar la salud

    // Desbloquear Badge 1 (Primer Paso) si no lo tiene
    if (!state.userBadges.includes("badge-1")) {
      state.userBadges.push("badge-1");
      alert("🎉 ¡Insignia Desbloqueada: Primer Paso! Has completado tu primer cálculo de salud holística.");
    }

    state.save();
  }
};
