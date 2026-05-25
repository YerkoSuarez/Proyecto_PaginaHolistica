// Módulo Comunidad y Foro - VitaEquilibrio
window.VitaEquilibrio = window.VitaEquilibrio || {};
window.VitaEquilibrio.Modules = window.VitaEquilibrio.Modules || {};

window.VitaEquilibrio.Modules.Community = {
  currentCategory: "all",

  render() {
    const container = document.getElementById("sec-community");
    if (!container) return;

    container.innerHTML = `
      <div class="section-header">
        <span class="sub">Unión de Consciencia</span>
        <h2>Foro de la Comunidad</h2>
        <p>Comparte tus avances, descubre consejos prácticos de otros miembros y celebra tus logros saludables.</p>
      </div>

      <div class="community-grid-layout">
        <!-- Columna Central: Publicar y Feed -->
        <div class="feed-column">
          
          <!-- Cuadro de Nueva Publicación -->
          <div class="new-post-card card">
            <h3>Comparte con el grupo</h3>
            <form id="new-post-form">
              <div class="input-group">
                <textarea id="post-text" class="input-field" placeholder="¿Qué descubriste hoy sobre tu cuerpo, mente o alimentación?..." required rows="3"></textarea>
              </div>
              <div class="new-post-actions-row">
                <div class="post-cat-selector">
                  <label for="post-category">Tema:</label>
                  <select id="post-category" class="input-field select-sm">
                    <option value="Progreso">Progreso Personal</option>
                    <option value="Recetas">Recetas</option>
                    <option value="Retos">Retos</option>
                    <option value="Q&A">Preguntas & Respuestas</option>
                    <option value="Espiritualidad">Espiritualidad</option>
                  </select>
                </div>
                <button type="submit" class="btn btn-primary btn-sm">Publicar</button>
              </div>
            </form>
          </div>

          <!-- Filtros de Feed -->
          <div class="feed-filters">
            <button class="feed-filter-btn active" data-fcat="all">Todos</button>
            <button class="feed-filter-btn" data-fcat="Recetas">🥗 Recetas</button>
            <button class="feed-filter-btn" data-fcat="Retos">🏆 Retos</button>
            <button class="feed-filter-btn" data-fcat="Progreso">🔥 Progreso</button>
            <button class="feed-filter-btn" data-fcat="Q&A">❓ Q&A</button>
            <button class="feed-filter-btn" data-fcat="Espiritualidad">🟣 Conexión</button>
          </div>

          <!-- Publicaciones Feed -->
          <div class="forum-feed" id="forum-feed-container">
            <!-- Render dinámico -->
          </div>
        </div>

        <!-- Columna Lateral: Leaderboard e Insignias -->
        <div class="community-side-column">
          
          <!-- Leaderboard -->
          <div class="side-card card">
            <h3>Leaderboard Semanal</h3>
            <p class="side-card-desc">Suma puntos participando en el foro, meditando y haciendo ejercicio.</p>
            <div class="leaderboard-list" id="leaderboard-list">
              <!-- Render dinámico -->
            </div>
          </div>

          <!-- Insignias / Badges -->
          <div class="side-card card">
            <h3>Insignias de Logros</h3>
            <p class="side-card-desc">Completa actividades para desbloquear medallas y ganar reconocimiento.</p>
            <div class="badges-catalog-grid" id="badges-catalog-grid">
              <!-- Render dinámico -->
            </div>
          </div>

        </div>
      </div>
    `;

    this.setupListeners();
    this.renderFeed();
    this.renderLeaderboard();
    this.renderBadges();
  },

  setupListeners() {
    // 1. Selector de categorías del Feed
    document.querySelectorAll(".feed-filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".feed-filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.currentCategory = btn.getAttribute("data-fcat");
        this.renderFeed();
      });
    });

    // 2. Enviar Publicación
    const form = document.getElementById("new-post-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const textInput = document.getElementById("post-text");
        const catSelect = document.getElementById("post-category");
        
        const text = textInput.value.trim();
        const category = catSelect.value;

        if (text) {
          const state = window.VitaEquilibrio.State;
          
          // Crear post
          const newPost = {
            id: `post-${Date.now()}`,
            author: "Tú (Usuario)",
            avatar: "avatar_user.png",
            badge: state.favorites.recipes.length >= 3 ? "Súper Chef" : "Primer Paso",
            category: category,
            time: "Hace 1 minuto",
            content: text,
            likes: 0,
            hasLiked: false,
            comments: []
          };

          // Añadir a estado
          state.communityPosts.unshift(newPost);
          state.userPoints += 10; // 10 puntos por participar
          state.save();

          alert("¡Publicación enviada! Recibiste +10 puntos de participación.");
          
          textInput.value = "";
          this.renderFeed();
          this.renderLeaderboard(); // Actualizar leaderboard
        }
      });
    }
  },

  renderFeed() {
    const feedContainer = document.getElementById("forum-feed-container");
    if (!feedContainer) return;

    const posts = window.VitaEquilibrio.State.communityPosts;
    const filtered = this.currentCategory === "all"
      ? posts
      : posts.filter(p => p.category === this.currentCategory);

    if (filtered.length === 0) {
      feedContainer.innerHTML = `
        <div class="empty-feed text-center card" style="padding: 40px 20px;">
          <span style="font-size:3rem; display:block; margin-bottom:15px;">💬</span>
          <h4>No hay publicaciones en este canal</h4>
          <p style="color:var(--color-text-muted); font-size:0.85rem;">Sé el primero en compartir tu experiencia.</p>
        </div>
      `;
      return;
    }

    feedContainer.innerHTML = filtered.map(post => {
      // Iconos de avatares
      let avatarChar = "🧘";
      if (post.author.includes("Sofia")) avatarChar = "👩";
      else if (post.author.includes("Mateo")) avatarChar = "👨";
      else if (post.author.includes("Elena")) avatarChar = "👩‍⚕️";
      else if (post.author.includes("Carlos")) avatarChar = "🧑";

      return `
        <div class="card feed-post-card" data-post-id="${post.id}">
          <div class="post-header">
            <div class="post-author-avatar">${avatarChar}</div>
            <div class="post-author-info">
              <span class="post-author-name">${post.author}</span>
              <span class="post-author-badge-tag">${post.badge}</span>
            </div>
            <div class="post-meta-info">
              <span class="post-cat-tag">${post.category}</span>
              <span class="post-time">${post.time}</span>
            </div>
          </div>
          <div class="post-body">
            <p>${post.content}</p>
          </div>
          <div class="post-actions-row">
            <button class="post-action-btn btn-like ${post.hasLiked ? 'liked' : ''}" data-like-id="${post.id}">
              ${post.hasLiked ? '❤️' : '🤍'} ${post.likes} Likes
            </button>
            <button class="post-action-btn btn-comment-toggle" data-comm-id="${post.id}">
              💬 ${post.comments.length} Comentarios
            </button>
          </div>

          <!-- Caja de Comentarios -->
          <div class="post-comments-section" id="comments-${post.id}">
            <div class="comments-list">
              ${post.comments.map(c => `
                <div class="comment-item">
                  <strong>${c.author}:</strong>
                  <span>${c.content}</span>
                </div>
              `).join("")}
            </div>
            <form class="comment-input-form" data-form-post-id="${post.id}">
              <input type="text" placeholder="Escribe una respuesta de aliento..." required class="input-field select-sm">
              <button type="submit" class="btn btn-secondary btn-sm">Responder</button>
            </form>
          </div>
        </div>
      `;
    }).join("");

    this.setupFeedInteractions();
  },

  setupFeedInteractions() {
    // Likes
    document.querySelectorAll(".btn-like").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-like-id");
        this.toggleLike(id);
      });
    });

    // Comentarios submit
    document.querySelectorAll(".comment-input-form").forEach(form => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const id = form.getAttribute("data-form-post-id");
        const input = form.querySelector("input");
        const text = input.value.trim();

        if (text) {
          this.addComment(id, text);
          input.value = "";
        }
      });
    });
  },

  toggleLike(postId) {
    const state = window.VitaEquilibrio.State;
    const post = state.communityPosts.find(p => p.id === postId);
    if (!post) return;

    if (post.hasLiked) {
      post.likes -= 1;
      post.hasLiked = false;
    } else {
      post.likes += 1;
      post.hasLiked = true;
      state.userPoints += 2; // Sumar 2 puntos por apoyar
    }

    state.save();
    this.renderFeed();
  },

  addComment(postId, text) {
    const state = window.VitaEquilibrio.State;
    const post = state.communityPosts.find(p => p.id === postId);
    if (!post) return;

    post.comments.push({
      author: "Tú (Usuario)",
      content: text
    });

    state.userPoints += 5; // 5 puntos por comentar
    state.save();
    this.renderFeed();
  },

  renderLeaderboard() {
    const boardContainer = document.getElementById("leaderboard-list");
    if (!boardContainer) return;

    const data = [...window.VitaEquilibrio.Data.leaderboard];
    const state = window.VitaEquilibrio.State;

    // Actualizar puntuación de "Tú"
    const userRow = data.find(item => item.name.includes("Tú"));
    if (userRow) {
      userRow.points = state.userPoints;
      // Actualizar insignia mostrada según su badge actual
      userRow.badge = state.favorites.recipes.length >= 3 ? "Súper Chef" : "Primer Paso";
    }

    // Volver a ordenar por puntos desc
    data.sort((a,b) => b.points - a.points);

    // Mapear ranking
    boardContainer.innerHTML = data.map((item, index) => {
      const isUser = item.name.includes("Tú");
      let medal = `${index + 1}`;
      if (index === 0) medal = "🥇";
      else if (index === 1) medal = "🥈";
      else if (index === 2) medal = "🥉";

      return `
        <div class="leaderboard-item ${isUser ? 'highlighted' : ''}">
          <span class="rank-badge">${medal}</span>
          <div class="rank-name-box">
            <strong>${item.name}</strong>
            <span class="rank-badge-name">${item.badge}</span>
          </div>
          <span class="rank-points">${item.points} pts</span>
        </div>
      `;
    }).join("");
  },

  renderBadges() {
    const badgesContainer = document.getElementById("badges-catalog-grid");
    if (!badgesContainer) return;

    const badges = window.VitaEquilibrio.Data.badges;
    const userBadges = window.VitaEquilibrio.State.userBadges;

    badgesContainer.innerHTML = badges.map(badge => {
      const isUnlocked = userBadges.includes(badge.id);
      return `
        <div class="badge-item ${isUnlocked ? 'unlocked' : 'locked'}" title="${badge.desc}">
          <span class="badge-icon-large">${badge.icon}</span>
          <span class="badge-name-lbl">${badge.name}</span>
          <span class="badge-status-tick">${isUnlocked ? '✔' : '🔒'}</span>
        </div>
      `;
    }).join("");
  }
};
