/* =========================================================
   CONFIGURACIÓN DEL MOSTRADOR
   Edita aquí tu marca, WhatsApp, precios y plantillas.
   ========================================================= */
window.SHOWCASE_CONFIG = {
  brand: "jpages",
  tagline: "Landing pages profesionales listas para tu negocio",
  whatsapp: "50762027837",           // número con código de país, sin + ni espacios
  email: "jonathan.p.laboral@gmail.com",
  currency: "USD",
  tiers: {
    basico: {
      label: "Básico",
      price: 149,
      delivery: "3–5 días",
      features: [
        "Landing de una página",
        "Diseño adaptable a móvil",
        "Botón de WhatsApp",
        "Formulario de contacto",
        "1 ronda de cambios"
      ]
    },
    profesional: {
      label: "Profesional",
      price: 299,
      delivery: "5–8 días",
      features: [
        "Todo lo del plan Básico",
        "Hasta 8 secciones",
        "Galería / testimonios",
        "SEO básico y Google Analytics",
        "Integración con mapa",
        "2 rondas de cambios"
      ]
    },
    premium: {
      label: "Premium",
      price: 549,
      delivery: "8–12 días",
      features: [
        "Todo lo del plan Profesional",
        "Animaciones y microinteracciones",
        "Secciones ilimitadas",
        "Textos persuasivos (copywriting)",
        "Velocidad optimizada 90+",
        "3 rondas de cambios + 1 mes de soporte"
      ]
    }
  }
};

window.TEMPLATES = [
  {
    id: "sabor-urbano",
    name: "Sabor Urbano",
    industry: "Restaurante",
    styles: ["Elegante", "Oscuro"],
    tier: "profesional",
    colors: ["#0f0d0b", "#c8a165", "#f4ede1"],
    description: "Restaurante de autor con menú destacado, reservaciones y ambiente nocturno.",
    sections: ["Hero", "Nosotros", "Menú", "Experiencia", "Reseñas", "Reservaciones", "Ubicación"]
  },
  {
    id: "sonrisa-dental",
    name: "Sonrisa Clínica Dental",
    industry: "Salud",
    styles: ["Minimalista", "Moderno"],
    tier: "basico",
    colors: ["#ffffff", "#0ea5a4", "#0f2a3d"],
    description: "Clínica dental limpia y confiable, con servicios, equipo y agenda de citas.",
    sections: ["Hero", "Servicios", "Por qué elegirnos", "Equipo", "Testimonios", "Agenda tu cita"]
  },
  {
    id: "lex-abogados",
    name: "Lex & Asociados",
    industry: "Legal",
    styles: ["Corporativo", "Elegante"],
    tier: "profesional",
    colors: ["#14213d", "#b08d57", "#f7f5f0"],
    description: "Despacho jurídico serio y elegante con áreas de práctica y consulta gratuita.",
    sections: ["Hero", "Áreas de práctica", "Cifras", "Socios", "Proceso", "Consulta"]
  },
  {
    id: "iron-gym",
    name: "Iron Gym",
    industry: "Fitness",
    styles: ["Atrevido", "Oscuro"],
    tier: "basico",
    colors: ["#0a0a0a", "#d4ff00", "#ffffff"],
    description: "Gimnasio con energía: clases, horarios, membresías y prueba gratis.",
    sections: ["Hero", "Programas", "Horarios", "Membresías", "Coaches", "CTA prueba gratis"]
  },
  {
    id: "casa-nova",
    name: "Casa Nova Inmobiliaria",
    industry: "Inmobiliaria",
    styles: ["Moderno", "Elegante"],
    tier: "premium",
    colors: ["#f5f3ef", "#1d3b2f", "#c9a96e"],
    description: "Inmobiliaria premium con buscador, propiedades destacadas y asesoría.",
    sections: ["Hero con buscador", "Propiedades", "Zonas", "Servicios", "Asesores", "Contacto"]
  },
  {
    id: "flowly-saas",
    cover: "equipo.jpg",
    name: "Flowly",
    industry: "Tecnología",
    styles: ["Moderno", "Atrevido"],
    tier: "premium",
    colors: ["#0b0b1a", "#7c5cff", "#22d3ee"],
    description: "Startup / software con mockup de producto, funciones, planes y FAQ.",
    sections: ["Hero", "Logos", "Funciones", "Cómo funciona", "Planes", "FAQ", "CTA"]
  },
  {
    id: "lente-estudio",
    cover: "g4.jpg",
    name: "Lente Estudio",
    industry: "Creativos",
    styles: ["Minimalista"],
    tier: "basico",
    colors: ["#fafafa", "#111111", "#9a9a9a"],
    description: "Portafolio de fotografía minimalista en blanco y negro con paquetes.",
    sections: ["Hero", "Portafolio", "Sobre mí", "Paquetes", "Contacto"]
  },
  {
    id: "aura-spa",
    name: "Aura Spa",
    industry: "Belleza y bienestar",
    styles: ["Orgánico", "Elegante"],
    tier: "profesional",
    colors: ["#f6efe8", "#a26b5b", "#5b6b55"],
    description: "Spa y bienestar con tonos tierra, tratamientos, paquetes y reservas.",
    sections: ["Hero", "Filosofía", "Tratamientos", "Paquetes", "Testimonios", "Reserva"]
  },
  {
    id: "kafe-tostado",
    name: "Kafé Tostado",
    industry: "Restaurante",
    styles: ["Retro"],
    tier: "basico",
    colors: ["#f3e3c3", "#3b2314", "#d9541e"],
    description: "Cafetería con estilo retro, menú del día, horarios y pedidos por WhatsApp.",
    sections: ["Hero", "Menú", "Nuestro café", "Horarios", "Ubicación"]
  },
  {
    id: "pixel-agencia",
    cover: "c2.jpg",
    name: "Pixel Brutal",
    industry: "Creativos",
    styles: ["Atrevido", "Retro"],
    tier: "premium",
    colors: ["#fffbea", "#000000", "#ff4d2e"],
    description: "Agencia creativa neobrutalista con casos de éxito, servicios y proceso.",
    sections: ["Hero", "Marquee", "Servicios", "Casos", "Proceso", "Equipo", "Brief"]
  },
  {
    id: "pilar-constructora",
    name: "Pilar Constructora",
    industry: "Construcción",
    styles: ["Corporativo", "Atrevido"],
    tier: "profesional",
    colors: ["#1c1c1c", "#f5b700", "#f2f2f2"],
    description: "Constructora industrial con proyectos, certificaciones y cotización.",
    sections: ["Hero", "Servicios", "Cifras", "Proyectos", "Certificaciones", "Cotiza"]
  },
  {
    id: "nexo-consultoria",
    name: "Nexo Consultoría",
    industry: "Servicios profesionales",
    styles: ["Moderno", "Corporativo"],
    tier: "profesional",
    colors: ["#f7f6f2", "#12302d", "#e2774a"],
    description: "Consultoría organizacional: procesos, documentación, RH y cumplimiento, con diagnóstico gratis.",
    sections: ["Hero", "Problemas", "Servicios", "Método", "Resultados", "Caso de éxito", "FAQ", "Diagnóstico"]
  },
  {
    id: "peluditos-vet",
    name: "Peluditos Veterinaria",
    industry: "Salud",
    styles: ["Divertido", "Moderno"],
    tier: "basico",
    colors: ["#fff7ed", "#ff7a59", "#2b59c3"],
    description: "Veterinaria amigable y colorida con servicios, urgencias 24h y citas.",
    sections: ["Hero", "Servicios", "Urgencias", "Equipo", "Opiniones", "Cita"]
  },
  {
    id: "contaplus",
    name: "ContaPlus",
    industry: "Servicios profesionales",
    styles: ["Corporativo", "Minimalista"],
    tier: "basico",
    colors: ["#ffffff", "#1e40af", "#0f172a"],
    description: "Despacho contable / consultoría con servicios, planes mensuales y diagnóstico.",
    sections: ["Hero", "Servicios", "Planes", "Proceso", "Clientes", "Diagnóstico gratis"]
  },
  {
    id: "academia-nova",
    name: "Academia Nova",
    industry: "Educación",
    styles: ["Moderno", "Divertido"],
    tier: "profesional",
    colors: ["#fdfcff", "#5b3cc4", "#ffb020"],
    description: "Escuela de idiomas / cursos con niveles, metodología, horarios e inscripción.",
    sections: ["Hero", "Cursos", "Metodología", "Horarios", "Testimonios", "Inscripción"]
  }
];
