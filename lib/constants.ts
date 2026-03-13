// ============================================================
// constants.ts — Todo el copy editable de la landing en un solo lugar.
// Editá acá sin tocar ningún componente JSX.
// ============================================================

export const SITE = {
  name: "NEXO",
  tagline: "Tecnología con IA para asesores de Medicina Prepaga",
  email: "nexo.onedigital@gmail.com",
  instagram: "https://instagram.com/nexo.ar",
  linkedin: "https://linkedin.com/company/nexo-ar",
};

export const NAV = {
  links: [
    { label: "Servicios", href: "#servicios" },
    { label: "Beneficios", href: "#beneficios" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Agenda", href: "#agenda" },
  ],
  cta: "Hablar con un Asesor",
};

export const HERO = {
  headline: "Vendé más prepaga.",
  headlineAccent: "Con orden, datos y tecnología.",
  subheadline:
    "NEXO es la plataforma de IA diseñada para asesores de Medicina Prepaga que quieren organizar su cartera, automatizar su operatoria y escalar sus ventas sin perder el control.",
  ctaPrimary: "Agendar una Demo",
  ctaSecondary: "Ver Servicios",
};

export const SERVICES = {
  sectionTitle: "Lo que construimos para vos",
  sectionSubtitle:
    "Herramientas diseñadas específicamente para la realidad del asesor de prepaga. Sin genéricos, sin curva de aprendizaje infinita.",
  featured: [
    {
      id: "crm",
      icon: "LayoutDashboard",
      name: "SaaS / CRM Personalizable",
      description:
        "Gestioná tu cartera completa, seguí cada prospecto en su etapa del funnel y automatizá tu pipeline con un CRM diseñado para la lógica de ventas de Medicina Prepaga.",
      badge: "Disponible",
      cta: "Saber más",
      modal: {
        tagline: "Tu operatoria entera, en un solo lugar.",
        body: "El CRM de NEXO no es un Excel mejorado ni un genérico adaptado. Es una herramienta construida desde cero entendiendo cómo trabaja un asesor de Medicina Prepaga: con prospectos en distintas etapas, renovaciones que vencen, clientes que hay que fidelizar y una cartera que crece.",
        features: [
          { icon: "Users", text: "Cartera de clientes activos con historial completo de cada uno" },
          { icon: "Kanban", text: "Pipeline visual de prospectos por etapa de venta" },
          { icon: "BellRing", text: "Alertas automáticas de vencimientos y renovaciones" },
          { icon: "BarChart2", text: "Dashboard con métricas clave: conversión, cartera activa, ingresos" },
          { icon: "Smartphone", text: "Acceso desde cualquier dispositivo, sin instalar nada" },
          { icon: "Lock", text: "Datos encriptados y cumplimiento de Ley 25.326" },
        ],
        highlight: "Más del 70% del tiempo que un asesor pierde está en tareas administrativas. El CRM de NEXO automatiza eso para que vos te enfoques en cerrar ventas.",
      },
    },
    {
      id: "quoter",
      icon: "Calculator",
      name: "Cotizador Inteligente",
      description:
        "Generá cotizaciones de planes en segundos desde cualquier dispositivo, con lógica de precios adaptada a tu operatoria y las tablas actualizadas de cada prepaga.",
      badge: "Disponible",
      cta: "Saber más",
      modal: {
        tagline: "De la consulta a la propuesta en menos de 30 segundos.",
        body: "El Cotizador Inteligente de NEXO te permite generar propuestas profesionales al instante, con los planes y precios actualizados de cada prepaga. Desde el celular, en una reunión, sin volver a la oficina a buscar tablas.",
        features: [
          { icon: "Zap", text: "Cotizaciones en segundos con lógica de precios actualizada" },
          { icon: "FileText", text: "Propuestas en PDF con tu marca para enviar al instante" },
          { icon: "RefreshCw", text: "Tablas de precios que se actualizan automáticamente" },
          { icon: "SlidersHorizontal", text: "Comparador de planes por cobertura y precio" },
          { icon: "Smartphone", text: "100% mobile: cotizá desde donde estés" },
          { icon: "Share2", text: "Compartí la cotización por WhatsApp o email con un clic" },
        ],
        highlight: "Un asesor que cotiza rápido cierra más. Cada minuto que tardás en responder una consulta es una oportunidad que pierde temperatura.",
      },
    },
    {
      id: "leads",
      icon: "Target",
      name: "Prospección Perfilada / LeadsPremium",
      description:
        "Accedé a bases de prospectos filtrados por perfil, zona geográfica y probabilidad de conversión. Contactos calificados, no listas frías.",
      badge: "Disponible",
      cta: "Saber más",
      modal: {
        tagline: "Prospectos que ya están listos para escucharte.",
        body: "LeadsPremium no es una lista de teléfonos al azar. Es un sistema de prospección perfilada que filtra contactos según variables clave para el mercado de Medicina Prepaga: edad, grupo familiar, zona, situación laboral y señales de intención de cambio.",
        features: [
          { icon: "Filter", text: "Filtros por zona, edad, grupo familiar y perfil socioeconómico" },
          { icon: "TrendingUp", text: "Score de probabilidad de conversión por prospecto" },
          { icon: "MapPin", text: "Segmentación geográfica hasta nivel de barrio" },
          { icon: "RefreshCw", text: "Base actualizada mensualmente con nuevos contactos" },
          { icon: "UserCheck", text: "Contactos con interés activo en cambiar o contratar prepaga" },
          { icon: "Download", text: "Exportación directa al CRM o en formato CSV" },
        ],
        highlight: "La diferencia entre un asesor que llama 100 veces para cerrar 2 ventas, y uno que llama 20 veces y cierra 8, es la calidad de los prospectos.",
      },
    },
  ],
  complementary: [
    {
      id: "automations",
      icon: "Zap",
      name: "Automatizaciones con IA",
      description:
        "Flujos automáticos para seguimientos, recordatorios de renovación y comunicaciones personalizadas a escala.",
    },
    {
      id: "integrations",
      icon: "Plug",
      name: "Integraciones y Conectores",
      description:
        "Conectamos NEXO con las herramientas que ya usás: WhatsApp Business, Gmail, Google Sheets y más.",
    },
  ],
};

export const ABOUT = {
  sectionTitle: "¿Quiénes somos?",
  body: "NEXO es una agencia de software especializada en Inteligencia Artificial aplicada al sector de salud y ventas. No desarrollamos tecnología genérica: entendemos la operatoria del asesor de prepaga, sus tiempos, sus fricciones y sus oportunidades. Por eso cada herramienta que construimos parte de un problema real, no de una feature list. Somos el equipo técnico que tu cartera siempre necesitó.",
};

export const BENEFITS = {
  sectionTitle: "Por qué los asesores eligen NEXO",
  items: [
    {
      icon: "FolderOpen",
      title: "Organización total de la cartera",
      description:
        "Toda tu información en un solo lugar: clientes activos, renovaciones pendientes y nuevos prospectos, siempre al día.",
    },
    {
      icon: "GitBranch",
      title: "Trazabilidad completa",
      description:
        "Seguí el historial de cada cliente y prospecto sin depender de hojas de cálculo o notas dispersas.",
    },
    {
      icon: "ShieldCheck",
      title: "Seguridad de datos",
      description:
        "Cumplimos con la Ley 25.326 de Protección de Datos Personales. Tu información y la de tus clientes, protegida.",
    },
    {
      icon: "TrendingUp",
      title: "Escalabilidad real",
      description:
        "Las herramientas crecen con vos. Desde el asesor independiente hasta la agencia con equipo propio.",
    },
  ],
};

export const BOOKING = {
  sectionTitle: "Hablemos esta semana",
  body: "Agendá una llamada de 20 minutos con nuestro equipo. Sin compromiso, sin presentaciones largas — solo entender tu operatoria y mostrarte cómo NEXO puede ayudarte.",
  cta: "Reservar mi lugar",
  disclaimer: "Lugares limitados por semana para asegurar atención personalizada.",
};

export const FOOTER = {
  legal: [
    { label: "Términos y Condiciones", href: "#" },
    { label: "Política de Privacidad", href: "#" },
  ],
  copyright: `© ${new Date().getFullYear()} NEXO. Todos los derechos reservados.`,
};
