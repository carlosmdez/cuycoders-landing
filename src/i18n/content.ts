export type Locale = 'es' | 'en';

export const locales = ['es', 'en'] as const;

const copy = {
  es: {
    hero: {
      title: 'Software a medida',
      accent: 'para tu negocio.',
      description:
        'Diseñamos y desarrollamos sitios web, aplicaciones móviles y sistemas empresariales. Podemos crear tu producto desde cero o conectar y mejorar las herramientas que ya usas.',
      primary: 'Cuéntanos tu idea',
      secondary: 'Ver servicios y precios',
    },
    about: {
      title: 'Un equipo que entiende tu negocio',
      body: 'Llevamos más de 10 años desarrollando software para empresas de distintos países. Antes de escribir código, hablamos con las personas que usarán el sistema. Les pedimos que nos muestren cómo trabajan, qué les funciona y dónde se atascan. Con esa información definimos contigo qué construir primero.',
      points: [
        'Experiencia trabajando con compañías internacionales.',
        'Revisiones continuas para cuidar la calidad durante el desarrollo.',
        'Mantenimiento y garantías definidos de acuerdo con el alcance de cada proyecto.',
        'Precios competitivos y transparentes, explicados desde el inicio.',
      ],
    },
    process: {
      title: 'Así trabajamos, paso a paso',
      intro:
        'Cada proyecto tiene su propio alcance. Mantenemos las decisiones y prioridades visibles para avanzar con confianza.',
      steps: [
        {
          title: 'Entendemos la necesidad',
          description:
            'Conversamos sobre tus objetivos, usuarios, procesos y restricciones para comprender el problema completo.',
        },
        {
          title: 'Definimos el alcance',
          description:
            'Acordamos una solución, etapas y presupuesto claros antes de comenzar a construir.',
        },
        {
          title: 'Construimos y revisamos',
          description:
            'Desarrollamos por etapas, compartimos avances y revisamos la calidad de forma continua.',
        },
        {
          title: 'Lanzamos y acompañamos',
          description:
            'Preparamos la salida y acordamos el soporte, mantenimiento y garantías según el alcance.',
        },
      ],
    },
    cases: {
      title: 'Ejemplos de lo que podemos hacer',
      intro:
        'Estos ejemplos ilustrativos muestran algunos retos que podemos abordar junto contigo.',
      items: [
        {
          title: 'Operaciones logísticas más visibles',
          description:
            'Una plataforma para reunir información de entregas, facilitar el seguimiento y dar a cada equipo una vista más clara de la operación.',
          category: 'Logística',
        },
        {
          title: 'Un SaaS pensado para crecer',
          description:
            'Un producto web con cuentas, suscripciones y herramientas de administración, diseñado alrededor de las necesidades de sus usuarios.',
          category: 'SaaS',
        },
        {
          title: 'Una app que acerca el servicio',
          description:
            'Una experiencia móvil para que las personas puedan consultar información y completar tareas cotidianas desde Android o iOS.',
          category: 'Móvil',
        },
      ],
    },
    blog: {
      title: 'Artículos sobre software',
      description:
        'Compartimos perspectivas prácticas sobre desarrollo, productos digitales y decisiones tecnológicas.',
      link: 'Visita el blog',
    },
    contact: {
      title: 'Hablemos de tu proyecto',
      description:
        'Cuéntanos qué necesitas resolver. Te ayudaremos a entender las opciones y definir un alcance adecuado para tu proyecto.',
      name: 'Nombre',
      email: 'Correo electrónico',
      service: '¿En qué podemos ayudarte?',
      message: 'Cuéntanos un poco más',
      button: 'Enviar mensaje',
      sending: 'Enviando…',
      error:
        'No pudimos confirmar el envío. Revisa tu conexión e inténtalo de nuevo.',
      successTitle: '¡Gracias por escribirnos!',
      success:
        'Recibimos tu mensaje. Nos pondremos en contacto contigo en breve.',
    },
    footer: {
      tagline: 'Software hecho con atención a lo que importa.',
      rights: 'Todos los derechos reservados.',
    },
    common: {
      skip: 'Saltar al contenido',
      menu: 'Abrir menú',
      close: 'Cerrar',
      read: 'Leer artículo',
      back: 'Volver',
      allArticles: 'Todos los artículos',
      minutes: 'min de lectura',
      example: 'Ejemplo ilustrativo',
    },
  },
  en: {
    hero: {
      title: 'Custom software',
      accent: 'built for your business.',
      description:
        'We design and build websites, mobile apps and business software. We can bring a new product to life or connect and improve the tools you already use.',
      primary: 'Tell us your idea',
      secondary: 'Services and pricing',
    },
    about: {
      title: 'A team that understands your business',
      body: 'We’ve spent over 10 years building software for companies around the world. Before we write code, we ask the people who will use the software to show us how they work, what works well and where they get stuck. Together, we decide what to build first.',
      points: [
        'Experience working with international companies.',
        'Ongoing reviews to care for quality throughout development.',
        'Maintenance and guarantees defined according to each project’s scope.',
        'Competitive, transparent pricing explained from the start.',
      ],
    },
    process: {
      title: 'How we work, step by step',
      intro:
        'Every project has its own scope. We keep decisions and priorities visible so we can move forward with confidence.',
      steps: [
        {
          title: 'Understand the need',
          description:
            'We discuss your goals, users, processes, and constraints to understand the whole problem.',
        },
        {
          title: 'Define the scope',
          description:
            'We agree on a solution, stages, and a clear budget before development begins.',
        },
        {
          title: 'Build and review',
          description:
            'We develop in stages, share progress, and review quality continuously.',
        },
        {
          title: 'Launch and support',
          description:
            'We prepare for launch and agree on support, maintenance, and guarantees based on the scope.',
        },
      ],
    },
    cases: {
      title: 'Examples of what we can do',
      intro:
        'These illustrative examples show some of the challenges we can take on together.',
      items: [
        {
          title: 'Clearer logistics operations',
          description:
            'A platform that brings delivery information together, makes tracking easier, and gives each team a clearer view of operations.',
          category: 'Logistics',
        },
        {
          title: 'A SaaS product ready to grow',
          description:
            'A web product with accounts, subscriptions, and admin tools, designed around the needs of its users.',
          category: 'SaaS',
        },
        {
          title: 'An app that brings the service closer',
          description:
            'A mobile experience that lets people check information and complete everyday tasks on Android or iOS.',
          category: 'Mobile',
        },
      ],
    },
    blog: {
      title: 'Articles about software',
      description:
        'We share practical perspectives on development, digital products, and technology decisions.',
      link: 'Visit the blog',
    },
    contact: {
      title: 'Let’s talk about your project',
      description:
        'Tell us what you need to solve. We’ll help you understand the options and define a scope that fits your project.',
      name: 'Name',
      email: 'Email address',
      service: 'How can we help?',
      message: 'Tell us a little more',
      button: 'Send message',
      sending: 'Sending…',
      error:
        'We couldn’t confirm your submission. Check your connection and try again.',
      successTitle: 'Thank you for reaching out!',
      success: 'We’ve received your message. We’ll contact you shortly.',
    },
    footer: {
      tagline: 'Software built with care for what matters.',
      rights: 'All rights reserved.',
    },
    common: {
      skip: 'Skip to content',
      menu: 'Open menu',
      close: 'Close',
      read: 'Read article',
      back: 'Back',
      allArticles: 'All articles',
      minutes: 'min read',
      example: 'Illustrative example',
    },
  },
} as const;

export function getCopy(locale: Locale) {
  return copy[locale];
}
