// Módulo de Inicio / Landing Page - VitaEquilibrio
window.VitaEquilibrio = window.VitaEquilibrio || {};
window.VitaEquilibrio.Modules = window.VitaEquilibrio.Modules || {};

window.VitaEquilibrio.Modules.Home = {
  countdownInterval: null,

  render() {
    const container = document.getElementById("sec-home");
    if (!container) return;

    container.innerHTML = `
      <!-- Hero Section -->
      <section class="hero-section">
        <div class="hero-content">
          <span class="hero-tag">🌱 Bienestar Integrado</span>
          <h1>Tu bienestar verdadero comienza aquí</h1>
          <p class="hero-subtitle">
            En <strong>VitaEquilibrio</strong> te acompañamos a integrar cuerpo, mente y espíritu en cada decisión diaria. Nutre tu cuerpo, activa tu movimiento y calma tu mente.
          </p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-lg" id="hero-cta-btn">Comienza tu transformación</button>
            <button class="btn btn-outline" id="hero-calc-btn">Calcular mi IMC</button>
          </div>
        </div>
        <div class="hero-visual">
          <div class="glow-orb"></div>
          <div class="illustration-container">
            <div class="yoga-pose-art">🧘‍♀️</div>
            <div class="floating-badge fb-1">🍏 Nutrición</div>
            <div class="floating-badge fb-2">💪 Energía</div>
            <div class="floating-badge fb-3">✨ Paz</div>
          </div>
        </div>
      </section>

      <!-- Sección de Pilares Holísticos -->
      <section class="pillars-section">
        <div class="section-header">
          <span class="sub">Nuestros 3 Pilares</span>
          <h2>El camino hacia el equilibrio</h2>
          <p>Un enfoque integral para sincronizar tu cuerpo, mente y energía en tu rutina diaria.</p>
        </div>
        
        <div class="pillars-grid">
          <div class="pillar-card card">
            <div class="pillar-icon pi-nutrition">🥗</div>
            <h3>Alimentación Consciente</h3>
            <p>Recetas diseñadas para nutrir tus células, regular tu digestión y proporcionarte energía estable sin dietas restrictivas.</p>
            <a href="#" class="pillar-link" data-go-tab="recipes">Ver Recetario →</a>
          </div>

          <div class="pillar-card card">
            <div class="pillar-icon pi-movement">🏃‍♀️</div>
            <h3>Movimiento Vital</h3>
            <p>Rutinas de ejercicio adaptadas a tu nivel, desde HIIT dinámico hasta yoga restaurativo. Fuerza y flexibilidad para tu día.</p>
            <a href="#" class="pillar-link" data-go-tab="routines">Ver Ejercicios →</a>
          </div>

          <div class="pillar-card card">
            <div class="pillar-icon pi-mental">🧘‍♂️</div>
            <h3>Bienestar Mental</h3>
            <p>Técnicas de respiración rápida, meditaciones guiadas e historias sonoras diseñadas para reducir el cortisol y calmar la ansiedad.</p>
            <a href="#" class="pillar-link" data-go-tab="meditation">Meditar Ahora →</a>
          </div>
        </div>
      </section>

      <!-- Reto del Mes y Cuenta Regresiva -->
      <section class="challenge-section card">
        <div class="challenge-content">
          <div class="challenge-badge">🏆 RETO DESTACADO</div>
          <h2>Reto Mensual: Mente Sana, Cuerpo Activo</h2>
          <p class="challenge-desc">
            Únete a más de 5,000 personas en este desafío de 21 días. Incorpora 15 minutos de ejercicio diario, 5 minutos de respiración y 1 receta saludable. ¡Gana insignias exclusivas y mejora tu salud!
          </p>
          
          <div class="countdown-container">
            <div class="countdown-box">
              <span class="countdown-num" id="cd-days">00</span>
              <span class="countdown-label">Días</span>
            </div>
            <div class="countdown-box">
              <span class="countdown-num" id="cd-hours">00</span>
              <span class="countdown-label">Horas</span>
            </div>
            <div class="countdown-box">
              <span class="countdown-num" id="cd-mins">00</span>
              <span class="countdown-label">Mins</span>
            </div>
            <div class="countdown-box">
              <span class="countdown-num" id="cd-secs">00</span>
              <span class="countdown-label">Segs</span>
            </div>
          </div>

          <button class="btn btn-secondary btn-lg" id="join-challenge-btn">Inscribirme al Reto</button>
        </div>
        <div class="challenge-stats">
          <div class="stat-box">
            <span class="stat-val">5,432</span>
            <span class="stat-lbl">Inscritos actuales</span>
          </div>
          <div class="stat-box">
            <span class="stat-val">21</span>
            <span class="stat-lbl">Días de duración</span>
          </div>
          <div class="stat-box">
            <span class="stat-val">150</span>
            <span class="stat-lbl">Puntos de premio</span>
          </div>
        </div>
      </section>

      <!-- Testimonios de la Comunidad -->
      <section class="testimonials-section">
        <div class="section-header">
          <span class="sub">Testimonios Reales</span>
          <h2>Inspiración de nuestra comunidad</h2>
          <p>Mira cómo otros usuarios han logrado reequilibrar sus vidas con VitaEquilibrio.</p>
        </div>

        <div class="testimonials-grid">
          <div class="testimonial-card card">
            <div class="stars">⭐⭐⭐⭐⭐</div>
            <p class="quote">"Las calculadoras de macronutrientes me ayudaron a entender que comer sano no es pasar hambre. El batido verde matutino ya es parte de mi vida y mi digestión mejoró un 100%."</p>
            <div class="author-info">
              <div class="author-avatar">👩</div>
              <div>
                <h4>Camila Torres</h4>
                <span>Miembro desde hace 3 meses</span>
              </div>
            </div>
          </div>

          <div class="testimonial-card card">
            <div class="stars">⭐⭐⭐⭐⭐</div>
            <p class="quote">"El temporizador de meditación con sonido de lluvia es increíble para calmarme después del trabajo. Logré subir mi racha a 10 días y realmente noto la diferencia en mi concentración."</p>
            <div class="author-info">
              <div class="author-avatar">👨</div>
              <div>
                <h4>Andrés Salgado</h4>
                <span>Miembro desde hace 1 mes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Boletín Semanal Integrado -->
      <section class="home-newsletter card">
        <div class="news-content">
          <h2>Recibe tu plan semanal gratuito de 7 días</h2>
          <p>Únete a nuestra lista de correo y recibe cada domingo un plan estructurado de alimentación, ejercicio y meditación diseñado por expertos certificados.</p>
          <form class="news-form" id="home-newsletter-form">
            <input type="email" placeholder="Tu correo electrónico más activo" required aria-label="Ingresa tu correo">
            <button type="submit" class="btn btn-primary">Recibir Plan</button>
          </form>
        </div>
        <div class="news-decor">🌿</div>
      </section>
    `;

    this.setupListeners();
    this.startCountdown();
  },

  setupListeners() {
    // Redirección del Hero CTA al Quiz/Perfil
    const ctaBtn = document.getElementById("hero-cta-btn");
    if (ctaBtn) {
      ctaBtn.addEventListener("click", () => {
        // Enlazar al perfil para configurar el objetivo
        window.VitaEquilibrio.Router.navigate("profile");
      });
    }

    // Redirección de botón de IMC a calculadora
    const calcBtn = document.getElementById("hero-calc-btn");
    if (calcBtn) {
      calcBtn.addEventListener("click", () => {
        window.VitaEquilibrio.Router.navigate("calculators");
      });
    }

    // Inscripción al Reto del Mes
    const joinBtn = document.getElementById("join-challenge-btn");
    if (joinBtn) {
      // Comprobar si ya está inscrito
      const state = window.VitaEquilibrio.State;
      const isEnrolled = state.userBadges.includes("challenge-enrolled");
      
      if (isEnrolled) {
        joinBtn.textContent = "✓ Ya estás Inscrito";
        joinBtn.className = "btn btn-disabled";
      } else {
        joinBtn.addEventListener("click", () => {
          state.userBadges.push("challenge-enrolled");
          state.userPoints += 150; // Sumar puntos por unirse
          state.save();
          
          alert("¡Felicitaciones! Te has inscrito al Reto Mensual. Hemos agregado 150 puntos de comunidad a tu perfil. ¡Comienza hoy con una meditación o receta!");
          this.render(); // Refrescar render
        });
      }
    }

    // Enlaces rápidos de Pilares a pestañas
    document.querySelectorAll("[data-go-tab]").forEach(el => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const tab = el.getAttribute("data-go-tab");
        window.VitaEquilibrio.Router.navigate(tab);
      });
    });

    // Formulario de Boletín Semanal
    const newsForm = document.getElementById("home-newsletter-form");
    if (newsForm) {
      newsForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = newsForm.querySelector("input");
        if (emailInput && emailInput.value) {
          alert(`¡Suscrito con éxito! Revisa tu bandeja de entrada en unos minutos para descargar tu Plan de Transformación Holística de 7 días.`);
          emailInput.value = "";
        }
      });
    }
  },

  startCountdown() {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }

    // Programar countdown para el último día del mes actual
    const now = new Date();
    const targetDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59); // Fin del mes

    const updateTimer = () => {
      const currentTime = new Date().getTime();
      const diff = targetDate.getTime() - currentTime;

      if (diff <= 0) {
        clearInterval(this.countdownInterval);
        document.querySelector(".countdown-container").innerHTML = "<p>¡El reto ha comenzado! Inscríbete para la siguiente edición.</p>";
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      const dEl = document.getElementById("cd-days");
      const hEl = document.getElementById("cd-hours");
      const mEl = document.getElementById("cd-mins");
      const sEl = document.getElementById("cd-secs");

      if (dEl) dEl.textContent = String(days).padStart(2, '0');
      if (hEl) hEl.textContent = String(hours).padStart(2, '0');
      if (mEl) mEl.textContent = String(minutes).padStart(2, '0');
      if (sEl) sEl.textContent = String(seconds).padStart(2, '0');
    };

    updateTimer();
    this.countdownInterval = setInterval(updateTimer, 1000);
  }
};
