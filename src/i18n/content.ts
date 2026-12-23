import { supportDays } from './values';

export type Locale = 'es' | 'en';

export const locales = ['es', 'en'] as const;

const copy = {
  es: {
    hero: {
      title: 'Crea tu app, tu sistema',
      accent: 'o tu página web.',
      description:
        'Date a conocer, vende desde el celular u organiza la operación de tu negocio. Un equipo de ingeniería lo desarrolla contigo, desde cero o a partir de la app que ya creaste con IA.',
      primary: 'Cuéntanos tu idea',
      secondary: 'Ver servicios y precios',
    },
    about: {
      title: 'Primero entendemos tu negocio',
      body: 'Antes de escribir código, hablamos con las personas que usarán el sistema y observamos cómo trabajan. Así sabes qué conviene construir primero y qué funciones pueden esperar. Llevamos más de 10 años desarrollando software para empresas de distintos países.',
      points: [
        'Experiencia trabajando con compañías internacionales.',
        'Pruebas cada avance y solicitas ajustes durante el desarrollo.',
        `El código es tuyo al liquidar el proyecto, e incluimos ${supportDays} días de soporte.`,
        'Consultas los precios en el sitio y recibes un presupuesto por escrito antes de empezar.',
      ],
    },
    process: {
      title: 'Así trabajamos, paso a paso',
      intro:
        'En todo momento conoces la etapa de tu proyecto, los siguientes pasos y la información que necesitamos.',
      steps: [
        {
          title: 'Nos cuentas qué necesitas',
          description:
            'Hablamos de tus objetivos, de quién usará el software y de lo que hoy le quita tiempo a tu equipo.',
        },
        {
          title: 'Apruebas el alcance y el costo',
          description:
            'Recibes una propuesta con la solución, las etapas y el presupuesto antes de comenzar.',
        },
        {
          title: 'Pruebas cada avance',
          description:
            'Usas el software al terminar cada etapa y solicitas ajustes antes de pasar a la siguiente.',
        },
        {
          title: 'Lanzas con nuestro apoyo',
          description: `Preparamos el lanzamiento, te entregamos el código y te acompañamos con ${supportDays} días de soporte.`,
        },
      ],
    },
    cases: {
      title: 'Ejemplos de lo que podemos hacer',
      intro:
        'Son ejemplos ilustrativos, no proyectos de clientes. Si el tuyo se parece a alguno, ya tienes por dónde empezar.',
      items: [
        {
          title: 'Seguimiento de entregas',
          description:
            'El almacén registra la salida, el repartidor confirma la entrega y el cliente consulta dónde va su pedido.',
        },
        {
          title: 'Plataforma por suscripción',
          description:
            'Cada empresa tiene su propio espacio, invita a sus usuarios y paga un plan mensual. Tú administras todo desde un panel.',
        },
        {
          title: 'App de reservaciones',
          description:
            'El cliente elige un horario desde su celular y recibe un recordatorio antes de su cita.',
        },
      ],
    },
    blog: {
      title: 'Artículos sobre software',
      description:
        'Lecturas para decidir qué construir, cuánto presupuestar y qué revisar antes de publicar.',
      link: 'Visita el blog',
    },
    contact: {
      title: 'Hablemos de tu proyecto',
      description:
        'Cuéntanos qué necesitas y te recomendaremos una opción, con su costo y los primeros pasos.',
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
      tagline:
        'Páginas web, aplicaciones y sistemas a medida para negocios en México y otros países.',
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
      title: 'Build your website,',
      accent: 'app or business system.',
      description:
        'Introduce your business, sell from a phone or organize your operations. An engineering team builds it with you, from scratch or from the app you already made with AI.',
      primary: 'Tell us your idea',
      secondary: 'Services and pricing',
    },
    about: {
      title: 'We start by understanding your business',
      body: 'Before we write code, we ask the people who will use the software to show us how they work. That tells you what to build first and which features can wait. We’ve spent over 10 years building software for companies around the world.',
      points: [
        'Experience working with international companies.',
        'You try each delivery and request changes during development.',
        `You own the code once the project is paid in full, with ${supportDays} days of support included.`,
        'You see prices on this site and get a written quote before work begins.',
      ],
    },
    process: {
      title: 'How we work, step by step',
      intro:
        'You always know which stage your project is in, what comes next and what we need from you.',
      steps: [
        {
          title: 'Tell us what you need',
          description:
            'We talk about your goals, who will use the software and what costs your team time today.',
        },
        {
          title: 'Approve the scope and cost',
          description:
            'You get a proposal with the solution, phases and budget before development begins.',
        },
        {
          title: 'Try each delivery',
          description:
            'You use the software at the end of each phase and request changes before the next one.',
        },
        {
          title: 'Launch with our support',
          description: `We prepare the launch, hand over the code and stay with you for ${supportDays} days of support.`,
        },
      ],
    },
    cases: {
      title: 'Examples of what we can do',
      intro:
        'These are illustrative examples, not client projects. If yours looks like one of them, you have a place to start.',
      items: [
        {
          title: 'Delivery tracking',
          description:
            'The warehouse logs each shipment, the driver confirms the delivery and the customer checks where their order is.',
        },
        {
          title: 'Subscription platform',
          description:
            'Each company has its own workspace, invites its users and pays a monthly plan. You manage everything from one dashboard.',
        },
        {
          title: 'Booking app',
          description:
            'Customers pick a time on their phone and get a reminder before the appointment.',
        },
      ],
    },
    blog: {
      title: 'Articles about software',
      description:
        'Reading to help you decide what to build, how much to budget and what to check before launch.',
      link: 'Visit the blog',
    },
    contact: {
      title: 'Let’s talk about your project',
      description:
        'Tell us what you need. We’ll explain which option fits, what it costs and where to start.',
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
      tagline:
        'Websites, apps and custom systems for businesses in Mexico and abroad.',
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
