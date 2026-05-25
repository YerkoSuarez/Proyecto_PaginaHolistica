# 🌿 PROMPT DE DISEÑO WEB — VitaEquilibrio

## Contexto del Proyecto

Diseña una **página web completa** llamada **VitaEquilibrio**, una plataforma digital sobre
**alimentación saludable, actividad física y bienestar mental** desde un enfoque **holístico
cuerpo-mente-espíritu**, dirigida al **público general** (todas las edades, sin experiencia previa
requerida).

---

## Identidad Visual

- **Estilo:** Vibrante, energético, moderno y accesible
- **Paleta de colores principal:**
  - Naranja vibrante: `#FF6B35`
  - Verde energía: `#4CAF50`
  - Amarillo solar: `#FFD166`
  - Blanco limpio: `#FAFAFA`
  - Gris suave: `#F0F0F0`
- **Tipografía:** Sans-serif moderna (ej. Poppins o Nunito), bold en titulares, regular en cuerpo
- **Estilo gráfico:** Ilustraciones flat, íconos outline, cards redondeadas con sombra suave,
  micro-animaciones en hover y scroll
- **Tono:** Motivador, empático, inclusivo, científicamente respaldado pero accesible

---

## Arquitectura de la Página

### 🏠 1. Página de Inicio (Hero)
- Hero con imagen o ilustración animada de persona activa + frase inspiradora
- Subtítulo que comunique el enfoque holístico
- CTA principal: `Comienza tu transformación` → enlaza al quiz de perfil
- Sección de beneficios en 3 columnas: Nutrición / Movimiento / Bienestar Mental
- Reto mensual destacado con cuenta regresiva y botón de inscripción
- Testimonios de comunidad con fotos y calificaciones
- Newsletter: "Recibe tu plan semanal de 7 días" con campo de email

---

### 🥗 2. Blog de Recetas
- Grid de cards con foto, nombre, tiempo de preparación, calorías y tags holísticos
- **Filtros:** Objetivo (bajar peso / ganar músculo / energía / salud digestiva), tipo de dieta
  (vegana, vegetariana, sin gluten, omnívora), tiempo de preparación
- **Tags holísticos** en cada receta: `Físico` `Mental` `Nutricional` `Espiritual`
- Vista de receta individual: ingredientes, pasos, macros, beneficios holísticos y recetas relacionadas

---

### 🏃 3. Rutinas de Ejercicio
- Cards con video-preview, duración, nivel (principiante / intermedio / avanzado) y tipo
  (cardio, fuerza, flexibilidad, yoga, pilates)
- Filtros por: duración, nivel, equipamiento requerido (sin equipo / en casa / gym)
- Rutina individual: video embebido, lista de ejercicios con repeticiones, consejo holístico
  del día y opción de guardar en perfil

---

### 🧘 4. Meditación & Bienestar Mental
- Reproductor de audios guiados con categorías: respiración, visualización, mindfulness,
  sueño, manejo del estrés
- Artículos sobre conexión mente-cuerpo, hábitos, neurociencia del bienestar
- Técnicas rápidas de 5 minutos destacadas al inicio
- Timer de meditación interactivo con sonidos ambientales

---

### 🧮 5. Calculadoras de Salud
Herramientas interactivas con resultados visuales (gráficos, indicadores de color):
- **IMC** (Índice de Masa Corporal) con interpretación holística
- **TMB** (Tasa Metabólica Basal) + cálculo de calorías diarias según actividad
- **Calculadora de Macronutrientes** personalizada por objetivo
- **Hidratación diaria** según peso y nivel de actividad
- Cada calculadora incluye: explicación del indicador + recomendaciones holísticas + CTA
  a recetas o rutinas relacionadas

---

### 🛒 6. Tienda
- Categorías: Suplementos naturales, Guías PDF descargables, Planes personalizados, Merchandising
- Cards de producto con imagen, precio, descripción corta, calificación y botón `Agregar al carrito`
- Filtros por: categoría, precio, valoración
- Sección de bundles recomendados: "Kit Inicio Holístico", "Pack Bienestar Total"
- Carrito lateral (slide-in) sin salir de la página

---

### 💬 7. Comunidad / Foro
- Grupos temáticos: Recetas, Retos, Progreso Personal, Preguntas & Respuestas, Espiritualidad
- Feed de publicaciones con likes, comentarios y compartir
- Retos mensuales con tabla de líderes (leaderboard)
- Sistema de insignias por participación y logros
- Perfil público de usuario con progreso y badges ganados

---

### 🎓 8. Cursos (Fase Futura)
- Catálogo de cursos con: thumbnail, instructor, duración total, módulos, precio y valoración
- Curso individual: temario expandible, video de presentación, certificación al completar
- Acceso por membresía o compra individual
- Progreso guardado en perfil de usuario

---

## Componentes Globales

### Navegación
- **Navbar sticky** con logo, links principales, buscador global, carrito e ícono de perfil
- Menú hamburguesa responsive para móvil
- Mega-menú en hover para secciones con muchas subsecciones

### Sistema de Tags Holísticos
Etiquetas de color aplicadas a todo el contenido:
- 🟠 `Físico` → ejercicio, nutrición macro
- 🟢 `Mental` → meditación, estrés, sueño
- 🟡 `Nutricional` → recetas, suplementos, hidratación
- 🟣 `Espiritual` → mindfulness, propósito, conexión

### Perfil de Usuario
- Dashboard personal con: racha de días activos, calculadoras guardadas, progreso en retos,
  rutinas favoritas, historial de recetas
- Configuración de objetivos y preferencias dietéticas

### Footer
- Links organizados por sección
- Redes sociales
- Newsletter secundario
- Aviso legal, política de privacidad, cookies
- Sello de "Contenido respaldado por nutricionistas y entrenadores certificados"

---

## Requerimientos Técnicos

| Aspecto | Especificación |
|---|---|
| **Responsive** | Mobile-first, adaptado a móvil, tablet y escritorio |
| **Rendimiento** | Carga menor a 3 segundos, imágenes optimizadas WebP |
| **Accesibilidad** | WCAG 2.1 AA, contraste de colores adecuado, etiquetas ARIA |
| **SEO** | Meta-tags dinámicos, URLs amigables, Schema.org para recetas |
| **CMS** | Sistema de gestión de contenido para blog y recetas |
| **Autenticación** | Registro/login con email y OAuth (Google, Facebook) |
| **Pasarela de pago** | Stripe o PayPal para tienda y cursos |
| **Idioma inicial** | Español (con estructura lista para multilenguaje) |

---

## Tono y Mensaje Central

> *"El bienestar verdadero no es una meta, es un estilo de vida. En VitaEquilibrio te
> acompañamos a integrar cuerpo, mente y espíritu en cada decisión que tomas cada día."*

El contenido debe sentirse **motivador sin ser agresivo**, **científico sin ser frío**, e
**inclusivo sin ser genérico**. Cada sección debe reforzar la filosofía holística: todo está
conectado.

---

*Prompt generado para diseño y desarrollo web — VitaEquilibrio © 2026*
