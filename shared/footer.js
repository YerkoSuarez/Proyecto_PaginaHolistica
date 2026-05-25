// Módulo Footer para VitaEquilibrio
window.VitaEquilibrio = window.VitaEquilibrio || {};

window.VitaEquilibrio.Footer = {
  init() {
    this.render();
    this.setupListeners();
  },

  render() {
    const footer = document.getElementById("main-footer");
    if (!footer) return;

    footer.innerHTML = `
      <div class="footer-top">
        <div class="footer-brand">
          <a href="#" class="footer-logo" data-tab="home">
            <span class="logo-leaf">🌿</span>
            <span class="logo-text">Vita<span class="logo-highlight">Equilibrio</span></span>
          </a>
          <p class="footer-desc">
            Integrando nutrición, movimiento y bienestar mental en un solo lugar. El verdadero equilibrio es holístico.
          </p>
          <div class="footer-socials">
            <a href="#" class="social-icon" aria-label="Facebook">📘</a>
            <a href="#" class="social-icon" aria-label="Instagram">📸</a>
            <a href="#" class="social-icon" aria-label="YouTube">🎥</a>
            <a href="#" class="social-icon" aria-label="Twitter">🐦</a>
          </div>
        </div>

        <div class="footer-links-grid">
          <div class="footer-links-col">
            <h4>Plataforma</h4>
            <ul>
              <li><a href="#" data-tab="home">Inicio</a></li>
              <li><a href="#" data-tab="recipes">Recetas Saludables</a></li>
              <li><a href="#" data-tab="routines">Rutinas de Ejercicio</a></li>
              <li><a href="#" data-tab="meditation">Meditación y Mente</a></li>
            </ul>
          </div>

          <div class="footer-links-col">
            <h4>Herramientas</h4>
            <ul>
              <li><a href="#" data-tab="calculators">Calculadora de IMC</a></li>
              <li><a href="#" data-tab="calculators">Calculadora de Macros</a></li>
              <li><a href="#" data-tab="shop">Tienda Online</a></li>
              <li><a href="#" data-tab="community">Foro Comunidad</a></li>
            </ul>
          </div>

          <div class="footer-links-col">
            <h4>Boletín Semanal</h4>
            <p class="footer-sub-text">Recibe consejos de nuestros expertos directamente en tu bandeja.</p>
            <form class="footer-newsletter-form" id="footer-news-form">
              <input type="email" placeholder="Tu correo electrónico" required aria-label="Email para boletín">
              <button type="submit" class="btn btn-primary" aria-label="Suscribirme">Suscribirse</button>
            </form>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="footer-info">
          <p>&copy; 2026 VitaEquilibrio. Todos los derechos reservados.</p>
          <div class="footer-legal">
            <a href="#">Aviso Legal</a>
            <a href="#">Privacidad</a>
            <a href="#">Cookies</a>
          </div>
        </div>
        <div class="footer-seal">
          <span class="seal-icon">🩺</span>
          <span class="seal-text">Contenido respaldado y revisado por profesionales de la salud</span>
        </div>
      </div>
    `;
  },

  setupListeners() {
    const footerForm = document.getElementById("footer-news-form");
    if (footerForm) {
      footerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = footerForm.querySelector("input[type='email']");
        const email = emailInput.value.trim();

        if (email) {
          alert(`¡Gracias por suscribirte con ${email}! Recibirás tu boletín de bienestar todos los viernes.`);
          emailInput.value = "";
        }
      });
    }

    // Permitir navegación desde links de footer
    document.querySelectorAll("#main-footer [data-tab]").forEach(el => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const tab = el.getAttribute("data-tab");
        window.VitaEquilibrio.Router.navigate(tab);
      });
    });
  }
};
