// Base de datos local y estado inicial para VitaEquilibrio
window.VitaEquilibrio = window.VitaEquilibrio || {};

window.VitaEquilibrio.Data = {
  // RECETAS (Blog de Recetas)
  recipes: [
    {
      id: "receta-1",
      name: "Bowl de Quinoa y Camote Asado",
      prepTime: "25 min",
      calories: "420 kcal",
      category: "Nutricional",
      tags: ["🟢 Mental", "🟡 Nutricional"],
      objective: "energia", // energia, digestiva, peso, musculo
      diet: "vegana", // vegana, vegetariana, sin-gluten, omnivora
      image: "bowl_quinoa.webp", // Will use custom visual styles/illustrations
      macros: { carbs: "58g", protein: "14g", fat: "12g" },
      ingredients: [
        "1 taza de quinoa cocida",
        "1 camote mediano cortado en cubos",
        "1 taza de espinacas frescas",
        "1/2 aguacate en rodajas",
        "2 cucharadas de hummus de garbanzo",
        "Semillas de calabaza tostadas",
        "Aderezo: Limón, aceite de oliva y sal marina"
      ],
      steps: [
        "Precalienta el horno a 200°C. Hornea los cubos de camote con un chorrito de aceite de oliva, sal y pimienta por 20 minutos hasta que estén tiernos.",
        "En un tazón grande, coloca una base de espinacas frescas.",
        "Agrega la quinoa cocida tibia a un lado del tazón.",
        "Añade el camote horneado, el aguacate en rodajas y el hummus.",
        "Espolvorea con las semillas de calabaza y baña con el aderezo de limón y oliva.",
        "¡Disfruta conscientemente masticando despacio!"
      ],
      holisticBenefit: "El camote aporta carbohidratos complejos de absorción lenta que estabilizan los niveles de glucosa en sangre, previniendo picos de ansiedad y fatiga mental. La quinoa nutre el microbioma intestinal para optimizar la producción de serotonina."
    },
    {
      id: "receta-2",
      name: "Salmón al Horno con Costra de Hierbas",
      prepTime: "20 min",
      calories: "380 kcal",
      category: "Físico",
      tags: ["🟠 Físico", "🟡 Nutricional"],
      objective: "musculo",
      diet: "omnivora",
      image: "salmon_hierbas.webp",
      macros: { carbs: "8g", protein: "34g", fat: "22g" },
      ingredients: [
        "1 filete de salmón fresco (150g)",
        "1 cucharada de eneldo fresco picado",
        "1 cucharadita de ralladura de limón",
        "1 diente de ajo picado",
        "1 taza de espárragos verdes",
        "1 cucharada de aceite de coco para cocinar"
      ],
      steps: [
        "Coloca el filete de salmón en una bandeja para hornear.",
        "Mezcla el ajo, el eneldo, la ralladura de limón y una pizca de sal, y colócalo sobre el salmón.",
        "Acompaña a los lados con los espárragos sazonados.",
        "Hornea a 180°C por 12-15 minutos.",
        "Sirve caliente y acompaña con una infusión de menta fresca."
      ],
      holisticBenefit: "Rico en ácidos grasos Omega-3 (EPA y DHA) indispensables para la neuroprotección, la reducción de la inflamación muscular sistémica y el soporte cardiovascular."
    },
    {
      id: "receta-3",
      name: "Batido Verde Detox Digestivo",
      prepTime: "5 min",
      calories: "180 kcal",
      category: "Nutricional",
      tags: ["🟡 Nutricional", "🟢 Mental"],
      objective: "digestiva",
      diet: "vegana",
      image: "batido_verde.webp",
      macros: { carbs: "32g", protein: "4g", fat: "2g" },
      ingredients: [
        "1 taza de agua de coco o agua pura",
        "1 puñado de hojas de espinaca baby",
        "1 rodaja de piña natural (2cm)",
        "1/2 pepino sin cáscara",
        "1 trozo pequeño de jengibre fresco (1cm)",
        "Hojas de menta fresca"
      ],
      steps: [
        "Lava bien todos los ingredientes frescos.",
        "Agrega el agua de coco, la piña, el pepino, las espinacas y el jengibre a la licuadora.",
        "Licúa a máxima velocidad hasta obtener una consistencia tersa y sin grumos.",
        "Sirve de inmediato con un par de hojas de menta para refrescar.",
        "Tómalo por las mañanas disfrutando el sabor refrescante y aromático."
      ],
      holisticBenefit: "La piña contiene bromelina, una enzima digestiva clave. El jengibre activa el vaciamiento gástrico y reduce la hinchazón, facilitando que el cuerpo asimile los nutrientes sin gastar energía excesiva."
    },
    {
      id: "receta-4",
      name: "Pancakes de Avena y Plátano Sin Gluten",
      prepTime: "15 min",
      calories: "310 kcal",
      category: "Nutricional",
      tags: ["🟡 Nutricional", "🟣 Espiritual"],
      objective: "peso",
      diet: "sin-gluten",
      image: "pancakes_avena.webp",
      macros: { carbs: "48g", protein: "9g", fat: "6g" },
      ingredients: [
        "1 plátano maduro",
        "1/2 taza de harina de avena certificada sin gluten",
        "1 huevo ecológico (o 1 cucharada de linaza molida activada en agua)",
        "1/4 taza de leche de almendras sin azúcar",
        "1 cucharadita de canela en polvo",
        "1 cucharadita de extracto de vainilla natural"
      ],
      steps: [
        "En un plato, machaca el plátano con un tenedor hasta obtener un puré suave.",
        "Agrega el huevo (o mezcla de linaza), vainilla y canela. Mezcla bien.",
        "Incorpora la harina de avena y la leche de almendras alternadamente hasta formar una masa homogénea.",
        "Calienta una sartén antiadherente a fuego medio con unas gotas de aceite de coco.",
        "Vierte porciones de la mezcla y cocina 2-3 minutos por lado hasta que salgan burbujas en la superficie.",
        "Decora con frutos rojos frescos y un hilo de miel pura de abeja."
      ],
      holisticBenefit: "La avena aporta betaglucanos que regulan la saciedad y el tránsito intestinal. La canela estabiliza la respuesta insulínica y brinda un aroma reconfortante que promueve la calma."
    }
  ],

  // RUTINAS DE EJERCICIO
  routines: [
    {
      id: "rutina-1",
      name: "Yoga Vinyasa: Despertar Energético",
      duration: "20 min",
      level: "principiante", // principiante, intermedio, avanzado
      type: "yoga", // cardio, fuerza, flexibilidad, yoga, pilates
      equipment: "sin-equipo", // sin-equipo, casa, gym
      videoPreview: "yoga_preview.mp4",
      exercises: [
        { name: "Respiración Pranayama inicial", reps: "3 min" },
        { name: "Saludo al Sol A (Surya Namaskar A)", reps: "5 ciclos" },
        { name: "Postura del Guerrero I y II", reps: "5 respiraciones por lado" },
        { name: "Postura del Perro Mirando Abajo (Adho Mukha)", reps: "2 min" },
        { name: "Estiramiento lateral de columna", reps: "2 min" },
        { name: "Savasana / Relajación final", reps: "3 min" }
      ],
      holisticAdvice: "Enfócate en la sincronización de la respiración con el movimiento. Cada inhalación expande tu energía vital (prana) y cada exhalación libera tensiones acumuladas en la columna y caderas.",
      tags: ["🟠 Físico", "🟣 Espiritual"]
    },
    {
      id: "rutina-2",
      name: "HIIT Metabólico: Quema Total",
      duration: "15 min",
      level: "intermedio",
      type: "cardio",
      equipment: "casa",
      videoPreview: "hiit_preview.mp4",
      exercises: [
        { name: "Calentamiento articular dinámico", reps: "2 min" },
        { name: "Sentadillas con salto (Jump Squats)", reps: "40s trabajo / 20s descanso" },
        { name: "Flexiones de brazos (Push ups)", reps: "40s trabajo / 20s descanso" },
        { name: "Escaladores de montaña (Mountain Climbers)", reps: "40s trabajo / 20s descanso" },
        { name: "Zancadas alternadas dinámicas", reps: "40s trabajo / 20s descanso" },
        { name: "Burpees", reps: "40s trabajo / 20s descanso" },
        { name: "Estiramientos estáticos de enfriamiento", reps: "3 min" }
      ],
      holisticAdvice: "Este ejercicio de alta intensidad estimula las hormonas del bienestar (endorfinas y dopamina). Acepta el reto físico como un entrenamiento de resiliencia mental ante la incomodidad.",
      tags: ["🟠 Físico"]
    },
    {
      id: "rutina-3",
      name: "Fortalecimiento de Core & Postura",
      duration: "30 min",
      level: "intermedio",
      type: "pilates",
      equipment: "sin-equipo",
      videoPreview: "pilates_preview.mp4",
      exercises: [
        { name: "El Cien (The Hundred) en Pilates", reps: "10 respiraciones completas" },
        { name: "Plancha abdominal estática con antebrazos", reps: "4 series de 45s" },
        { name: "Puente de glúteos unilateral", reps: "3 series de 12 reps por pierna" },
        { name: "Superman (Extensión lumbar cruzada)", reps: "3 series de 15 reps" },
        { name: "Gato-Camello para movilidad vertebral", reps: "2 min" }
      ],
      holisticAdvice: "Tu core es tu centro de gravedad físico y energético (Manipura chakra). Fortalecerlo mejora tu postura diaria, lo cual proyecta seguridad, optimiza la respiración y cuida tu espalda baja.",
      tags: ["🟠 Físico", "🟢 Mental"]
    }
  ],

  // MEDITACIÓN Y BIENESTAR MENTAL
  meditations: [
    {
      id: "med-1",
      title: "Liberación de Estrés y Ansiedad Diaria",
      duration: "10 min",
      category: "manejo-estres", // respiracion, visualizacion, mindfulness, sueno, manejo-estres
      description: "Una meditación guiada diseñada para anclar tu mente en el presente y soltar las cargas acumuladas del día laboral.",
      audioUrl: "estres_10min.mp3",
      tags: ["🟢 Mental", "🟣 Espiritual"]
    },
    {
      id: "med-2",
      title: "Respiración Consciente para Enfocar la Mente",
      duration: "5 min",
      category: "respiracion",
      description: "Práctica corta enfocada en la respiración diafragmática para oxigenar tu cerebro y recuperar la concentración en momentos de saturación.",
      audioUrl: "respiracion_5min.mp3",
      tags: ["🟢 Mental"]
    },
    {
      id: "med-3",
      title: "Visualización Creativa: Tu Lugar de Paz",
      duration: "15 min",
      category: "visualizacion",
      description: "Viaje mental guiado para crear un refugio interno de serenidad y activar estados cerebrales Alfa para el descanso profundo.",
      audioUrl: "visualizacion_15min.mp3",
      tags: ["🟢 Mental", "🟣 Espiritual"]
    },
    {
      id: "med-4",
      title: "Escaneo Corporal para el Sueño Reparador",
      duration: "20 min",
      category: "sueno",
      description: "Relajación progresiva de pies a cabeza para desactivar el sistema nervioso simpático e inducir un sueño profundo natural.",
      audioUrl: "sueno_20min.mp3",
      tags: ["🟢 Mental"]
    }
  ],

  // LECTURAS / ARTÍCULOS DE BIENESTAR MENTAL
  articles: [
    {
      id: "art-1",
      title: "La Conexión Intestino-Cerebro: El Segundo Cerebro",
      category: "neurociencia",
      summary: "Descubre cómo el 90% de la serotonina se sintetiza en el sistema digestivo y cómo influye directamente en tu estado de ánimo.",
      content: "La neurociencia moderna ha confirmado que existe una comunicación bidireccional constante entre el tracto gastrointestinal y el cerebro a través del nervio vago. Mantener una microbiota saludable mediante alimentos fermentados, prebióticos y fibra no solo cuida tu digestión, sino que disminuye drásticamente los niveles de cortisol (la hormona del estrés) y mejora los síntomas de ansiedad leve.",
      tags: ["🟢 Mental", "🟡 Nutricional"]
    },
    {
      id: "art-2",
      title: "Micro-Hábitos: El Poder del 1% Diario",
      category: "habitos",
      summary: "Cómo pequeños cambios imperceptibles logran transformaciones gigantescas a largo plazo gracias al interés compuesto del comportamiento.",
      content: "Muchas personas fallan al intentar hacer cambios radicales de la noche a la mañana (como entrenar 2 horas diarias de la nada). La clave radica en fijar hábitos ridículamente fáciles: meditar 1 minuto, hacer 5 flexiones, o tomar un vaso de agua al despertar. Al reducir la resistencia inicial, el cerebro automatiza la conducta y crea nuevas vías neuronales sólidas.",
      tags: ["🟢 Mental", "🟣 Espiritual"]
    }
  ],

  // TIENDA (PRODUCTOS Y BUNDLES)
  products: [
    {
      id: "prod-1",
      name: "Proteína Vegana Orgánica (Vainilla)",
      category: "suplementos", // suplementos, guias, planes, merchandising
      price: 34.99,
      rating: 4.8,
      image: "proteina_vegana.webp",
      description: "Proteína de guisante y arroz integral orgánico enriquecida con enzimas digestivas y probióticos. 22g de proteína pura por porción.",
      benefit: "Soporte muscular limpio y libre de alérgenos que cuida la salud intestinal."
    },
    {
      id: "prod-2",
      name: "Guía de Nutrición y Recetario Holístico (PDF)",
      category: "guias",
      price: 14.99,
      rating: 4.9,
      image: "guia_nutricion.webp",
      description: "Guía descargable interactiva con más de 60 recetas holísticas y principios de alimentación consciente para reequilibrar tu cuerpo.",
      benefit: "Educación nutricional práctica para toda la vida."
    },
    {
      id: "prod-3",
      name: "Plan de Transformación 30 Días Personalizado",
      category: "planes",
      price: 59.99,
      rating: 5.0,
      image: "plan_personalizado.webp",
      description: "Asesoría personalizada online de 1 mes: menú nutricional a tu medida, rutinas grabadas personalizadas y sesión semanal de mindfulness de 20 min.",
      benefit: "Acompañamiento individualizado cuerpo-mente."
    },
    {
      id: "prod-4",
      name: "Tapete de Yoga Ecológico de Corcho Natural",
      category: "merchandising",
      price: 45.00,
      rating: 4.7,
      image: "yoga_mat.webp",
      description: "Tapete biodegradable antideslizante con marcas de alineación geométrica talladas a láser. Material hipoalergénico de corcho y caucho natural.",
      benefit: "Soporte ergonómico alineado con el cuidado del medio ambiente."
    }
  ],

  bundles: [
    {
      id: "bundle-1",
      name: "Kit Inicio Holístico",
      productsIncluded: ["Guía de Nutrición Holística", "Tapete de Yoga de Corcho", "1 Sesión de Plan 30 Días"],
      price: 79.99,
      discount: "Ahorra $35.00",
      image: "kit_inicio.webp",
      description: "La combinación perfecta para dar tus primeros pasos integrando ejercicio físico, nutrición natural y meditación guiada en tu rutina diaria."
    },
    {
      id: "bundle-2",
      name: "Pack Bienestar Total",
      productsIncluded: ["Proteína Vegana", "Guía de Nutrición", "Plan 30 Días", "Tapete de Yoga"],
      price: 119.99,
      discount: "Ahorra $45.00",
      image: "pack_total.webp",
      description: "Nuestra experiencia holística de transformación completa. Acceso a suplementación, guía alimentaria, equipamiento y asesoramiento personalizado."
    }
  ],

  // FORO DE COMUNIDAD
  forumPosts: [
    {
      id: "post-1",
      author: "Sofia R.",
      avatar: "avatar1.png",
      badge: "Súper Chef",
      category: "Recetas", // Recetas, Retos, Progreso, Q&A, Espiritualidad
      time: "Hace 2 horas",
      content: "¡Hola comunidad! Acabo de probar el Batido Verde Digestivo agregándole un toque de semillas de chía activadas. ¡Me sentí con una energía increíble toda la mañana y nada de pesadez! Recomiendo muchísimo masticar el batido un poco en la boca para activar las enzimas de la saliva.",
      likes: 18,
      hasLiked: false,
      comments: [
        { author: "Carlos M.", content: "¡Buen tip el de masticar el batido! Lo voy a implementar mañana." },
        { author: "Elena P.", content: "La chía es maravillosa para regular la digestión, gran aporte." }
      ]
    },
    {
      id: "post-2",
      author: "Mateo G.",
      avatar: "avatar2.png",
      badge: "Iniciado",
      category: "Retos",
      time: "Hace 5 horas",
      content: "Día 5 del Reto de Meditación Mensual completado. Al principio me costaba estar sentado 5 minutos sin pensar en pendientes, pero hoy sentí una calma preciosa al concentrarme únicamente en el sonido del mar del temporizador interactivo. ¡No se rindan!",
      likes: 24,
      hasLiked: false,
      comments: [
        { author: "Ana L.", content: "¡Felicidades Mateo! El inicio es la parte más dura, sigue así." }
      ]
    }
  ],

  leaderboard: [
    { rank: 1, name: "Elena Pérez", points: 1540, badge: "Zen Master" },
    { rank: 2, name: "Carlos Mendoza", points: 1320, badge: "Súper Chef" },
    { rank: 3, name: "Sofía Rodríguez", points: 1250, badge: "Activo Diario" },
    { rank: 4, name: "Tú (Usuario)", points: 450, badge: "Primer Paso" }
  ],

  badges: [
    { id: "badge-1", name: "Primer Paso", icon: "🌱", desc: "Completaste tu primera calculadora de salud." },
    { id: "badge-2", name: "Zen Master", icon: "🧘", desc: "Completaste 5 meditaciones en la aplicación." },
    { id: "badge-3", name: "Súper Chef", icon: "🥗", desc: "Guardaste tus primeras 3 recetas saludables favoritas." },
    { id: "badge-4", name: "Racha Activa", icon: "🔥", desc: "Registraste tu actividad diaria durante 3 días consecutivos." }
  ],

  // CURSOS (Fase Futura)
  courses: [
    {
      id: "course-1",
      title: "Mindfulness y Neurociencia del Estrés",
      instructor: "Dra. Miriam Varela (Neurobióloga)",
      duration: "12 horas (8 módulos)",
      price: "$49.00",
      rating: 4.9,
      image: "curso_mindfulness.jpg",
      curriculum: [
        "Módulo 1: Introducción a la respuesta de lucha o huida en el cerebro moderno",
        "Módulo 2: Anatomía de la amígdala y modulación del cortisol",
        "Módulo 3: Técnicas de respiración validadas por electroencefalograma (EEG)",
        "Módulo 4: Compasión y neuroplasticidad autodirigida"
      ],
      description: "Aprende los mecanismos biológicos del estrés y cómo utilizar prácticas meditativas científicas para reprogramar tu respuesta cerebral y recuperar la paz mental."
    },
    {
      id: "course-2",
      title: "Nutrición Integral Basada en Plantas",
      instructor: "Nut. Roberto Gómez (Chef e Investigador)",
      duration: "18 horas (12 módulos)",
      price: "$69.00",
      rating: 4.8,
      image: "curso_nutricion.jpg",
      curriculum: [
        "Módulo 1: Proteínas vegetales completas y combinación de aminoácidos",
        "Módulo 2: Absorción de hierro no-hemo y activación de legumbres",
        "Módulo 3: Cocina antiinflamatoria rápida para el día a día",
        "Módulo 4: Planificación de menús holísticos semanales"
      ],
      description: "Domina el diseño de platos vegetales coloridos y nutricionalmente densos que optimizan tu digestión, desinflaman tus células y potencian tu nivel de energía vital."
    }
  ]
};

// ESTADO GLOBAL ACTIVO EN TIEMPO DE EJECUCIÓN (React-like Store)
window.VitaEquilibrio.State = {
  activeTab: "home", // home, recipes, routines, meditation, calculators, shop, community, profile
  streak: 2, // Días de racha activa
  streakLoggedToday: false, // Si ya registró hoy
  favorites: {
    recipes: [], // IDs de recetas favoritas
    routines: [] // IDs de rutinas favoritas
  },
  calculatorsHistory: [
    { date: "Hace 3 días", type: "IMC", result: "22.4", status: "Peso Saludable", color: "var(--color-green)" }
  ],
  cart: [], // { id, name, price, quantity, type: 'product'|'bundle' }
  communityPosts: [...window.VitaEquilibrio.Data.forumPosts],
  userPoints: 450,
  userBadges: ["badge-1"], // IDs de insignias ganadas
  
  // Guardar estado en LocalStorage para persistencia local en file://
  load() {
    const saved = localStorage.getItem("VitaEquilibrio_Store_2026");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        Object.assign(this, parsed);
      } catch (e) {
        console.error("Error cargando estado guardado:", e);
      }
    }
  },
  
  save() {
    const dataToSave = {
      streak: this.streak,
      streakLoggedToday: this.streakLoggedToday,
      favorites: this.favorites,
      calculatorsHistory: this.calculatorsHistory,
      cart: this.cart,
      communityPosts: this.communityPosts,
      userPoints: this.userPoints,
      userBadges: this.userBadges
    };
    localStorage.setItem("VitaEquilibrio_Store_2026", JSON.stringify(dataToSave));
    // Disparar un evento para que los componentes se vuelvan a renderizar si es necesario
    window.dispatchEvent(new CustomEvent("vita_equilibrio_state_change"));
  }
};

// Inicializar el cargado del estado al iniciar
window.VitaEquilibrio.State.load();
