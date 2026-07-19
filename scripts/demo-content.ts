export const DEMO_MANIFEST_PATH = ".demo-assets.json";

export const DEMO_COURSES = [
  {
    slug: "computer-science",
    category: "Computer Science",
    title: "Desarrollo Web Moderno con Next.js",
    description:
      "<p>Aprende a construir aplicaciones web modernas con Next.js, React y TypeScript. Desde los fundamentos del App Router hasta la creación de una experiencia completa lista para producción.</p>",
    price: 49.99,
    coverFile: "course cover image-programming.jpg",
    videoFile: "video-1-tec.mp4",
    attachmentFile: "guia-arquitecto-software.png",
    chapters: [
      {
        title: "Fundamentos del desarrollo moderno",
        description:
          "<p>Conoce la arquitectura de una aplicación moderna, el papel de React y las ventajas principales de Next.js.</p>",
      },
      {
        title: "Componentes y navegación",
        description:
          "<p>Construye componentes reutilizables y organiza la navegación con el App Router de Next.js.</p>",
      },
      {
        title: "Construcción del proyecto final",
        description:
          "<p>Integra los conceptos del curso en una aplicación completa y preparada para ser desplegada.</p>",
      },
    ],
  },
  {
    slug: "music",
    category: "Music",
    title: "Fundamentos de Producción Musical",
    description:
      "<p>Descubre las bases del sonido, la composición y la producción digital para transformar una idea musical en una pista terminada.</p>",
    price: 34.99,
    coverFile: "course cover image-music.jpeg",
    videoFile: "video-3-random.mp4",
    chapters: [
      {
        title: "Introducción al sonido",
        description:
          "<p>Comprende frecuencia, amplitud, timbre y los elementos esenciales de una señal de audio.</p>",
      },
      {
        title: "Ritmo, melodía y armonía",
        description:
          "<p>Combina los elementos musicales que dan estructura, emoción e identidad a una composición.</p>",
      },
      {
        title: "Producción de una pista",
        description:
          "<p>Organiza, mezcla y presenta una pieza musical utilizando un flujo de producción práctico.</p>",
      },
    ],
  },
  {
    slug: "fitness",
    category: "Fitness",
    title: "Entrenamiento Funcional desde Cero",
    description:
      "<p>Desarrolla fuerza, movilidad y resistencia con rutinas funcionales progresivas que puedes adaptar a tu nivel.</p>",
    price: 29.99,
    coverFile: "course cover image-fitness.jpg",
    videoFile: "video-3-random.mp4",
    chapters: [
      {
        title: "Preparación y movilidad",
        description:
          "<p>Aprende a preparar articulaciones y músculos para entrenar con mayor seguridad y control.</p>",
      },
      {
        title: "Rutina de fuerza funcional",
        description:
          "<p>Practica patrones fundamentales de movimiento para fortalecer todo el cuerpo.</p>",
      },
      {
        title: "Plan semanal de entrenamiento",
        description:
          "<p>Organiza sesiones equilibradas de fuerza, movilidad y recuperación durante la semana.</p>",
      },
    ],
  },
  {
    slug: "photography",
    category: "Photography",
    title: "Fotografía Digital: Composición y Luz",
    description:
      "<p>Domina los fundamentos de cámara, composición e iluminación para crear fotografías claras, expresivas y profesionales.</p>",
    price: 39.99,
    coverFile: "course cover image-business.jpg",
    videoFile: "video-4-business.mp4",
    chapters: [
      {
        title: "Configuración de la cámara",
        description:
          "<p>Controla apertura, velocidad e ISO para exponer correctamente cada fotografía.</p>",
      },
      {
        title: "Composición visual",
        description:
          "<p>Utiliza encuadre, equilibrio y puntos de interés para dirigir la mirada del espectador.</p>",
      },
      {
        title: "Iluminación y edición",
        description:
          "<p>Trabaja con luz natural y ajustes de edición para reforzar el resultado final.</p>",
      },
    ],
  },
  {
    slug: "accounting",
    category: "Accounting",
    title: "Contabilidad Práctica para Emprendedores",
    description:
      "<p>Organiza las finanzas de un negocio comprendiendo ingresos, gastos, balances y decisiones basadas en información contable.</p>",
    price: 44.99,
    coverFile: "course cover image-accounting.jpg",
    videoFile: "video-4-business.mp4",
    chapters: [
      {
        title: "Conceptos contables esenciales",
        description:
          "<p>Identifica activos, pasivos, patrimonio y los principios que sostienen un registro ordenado.</p>",
      },
      {
        title: "Ingresos, gastos y balances",
        description:
          "<p>Registra operaciones y analiza cómo afectan la situación financiera del negocio.</p>",
      },
      {
        title: "Control financiero del negocio",
        description:
          "<p>Interpreta reportes sencillos para planificar, controlar costos y tomar mejores decisiones.</p>",
      },
    ],
  },
  {
    slug: "engineering",
    category: "Engineering",
    title: "Fundamentos de Ingeniería de Software",
    description:
      "<p>Aprende a analizar, diseñar y mantener sistemas de software con prácticas que mejoran su calidad y evolución.</p>",
    price: 54.99,
    coverFile: "course cover image-engineerring.jpg",
    videoFile: "video-2-tec.mp4",
    chapters: [
      {
        title: "Análisis y requisitos",
        description:
          "<p>Transforma necesidades reales en requisitos claros, verificables y útiles para el equipo.</p>",
      },
      {
        title: "Arquitectura y diseño",
        description:
          "<p>Organiza componentes y responsabilidades para construir sistemas comprensibles y escalables.</p>",
      },
      {
        title: "Calidad y mantenimiento",
        description:
          "<p>Aplica pruebas, revisión y mejora continua para reducir riesgos durante la evolución del software.</p>",
      },
    ],
  },
  {
    slug: "filming",
    category: "Filming",
    title: "Producción Audiovisual: de la Idea al Rodaje",
    description:
      "<p>Convierte una idea en una pieza audiovisual mediante planificación, lenguaje visual, grabación y posproducción.</p>",
    price: 39.99,
    coverFile: "course cover image-filming.webp",
    videoFile: "video-1-tec.mp4",
    chapters: [
      {
        title: "Desarrollo de la idea",
        description:
          "<p>Define el propósito, la audiencia y la estructura narrativa de una producción audiovisual.</p>",
      },
      {
        title: "Preproducción y planificación",
        description:
          "<p>Organiza guion, recursos, locaciones y tiempos antes de iniciar el rodaje.</p>",
      },
      {
        title: "Grabación y posproducción",
        description:
          "<p>Captura material consistente y construye el resultado final mediante edición y acabado.</p>",
      },
    ],
  },
] as const;

export type DemoCourse = (typeof DEMO_COURSES)[number];

export interface DemoUploadedFile {
  key: string;
  url: string;
}

export interface DemoMuxAsset {
  assetId: string;
  playbackId: string;
  sourceFile: string;
}

export interface DemoAssetManifest {
  version: 1;
  files: Record<string, DemoUploadedFile>;
  mux: Record<string, DemoMuxAsset>;
}
