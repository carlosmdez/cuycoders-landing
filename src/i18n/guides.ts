import type { Category } from './catalog';
import type { Locale } from './content';

interface Guide {
  /** What we settle with the client before quoting. */
  before: [string, string][];
  faq: [string, string][];
}

const es: Record<Category, Guide> = {
  web: {
    before: [
      [
        'Tu objetivo',
        'Qué quieres que haga quien te visita: llamar, escribir, agendar o comprar.',
      ],
      [
        'El contenido',
        'Qué textos y fotos ya tienes y cuáles hay que preparar.',
      ],
      [
        'Las conexiones',
        'Si necesitas pagos, citas, WhatsApp o enviar los contactos a otra herramienta.',
      ],
      [
        'Las actualizaciones',
        'Quién cambiará el contenido después de la entrega.',
      ],
    ],
    faq: [
      [
        '¿Mi sitio aparecerá en Google?',
        'Lo preparamos para que Google pueda leerlo, pero nadie puede garantizar una posición. También influyen tu contenido, tu competencia y el tiempo que lleve publicado.',
      ],
      [
        '¿Necesito dominio y alojamiento?',
        'Sí. Si todavía no los tienes, te orientamos para elegirlos. El dominio queda a tu nombre y ambos se pagan aparte.',
      ],
    ],
  },
  mobile: {
    before: [
      [
        'La tarea principal',
        'Qué debe poder hacer una persona en su primer minuto con la app.',
      ],
      ['Las plataformas', 'Qué teléfonos usan tus clientes o tu equipo.'],
      [
        'Los datos',
        'De dónde viene la información y si debe funcionar sin conexión.',
      ],
      [
        'Las funciones del teléfono',
        'Si necesitas cámara, ubicación, notificaciones o pagos.',
      ],
    ],
    faq: [
      [
        '¿Necesito una app o basta con un sitio web?',
        'Si solo quieres mostrar información, un sitio se abre desde un enlace, no se instala y cuesta menos. Una app conviene cuando tus clientes la usarán con frecuencia o necesitas funciones del teléfono.',
      ],
      [
        '¿Cuánto cuestan las cuentas de las tiendas?',
        'Apple cobra 99 dólares al año y Google Play un registro único de 25 dólares. Las cuentas quedan a tu nombre.',
      ],
      [
        '¿Debo lanzar en Android y iOS al mismo tiempo?',
        'No siempre. Si la mayoría de tus clientes usa un solo sistema, puedes empezar por ese y agregar el otro después.',
      ],
    ],
  },
  systems: {
    before: [
      [
        'El proceso actual',
        'Cómo se hace hoy, quién participa y en qué paso se detiene.',
      ],
      ['Los permisos', 'Qué puede ver, cambiar y aprobar cada persona.'],
      [
        'Tus datos',
        'Qué información hay que conservar y en qué estado se encuentra.',
      ],
      [
        'La primera etapa',
        'Qué parte resuelve el problema más costoso y puede usarse primero.',
      ],
    ],
    faq: [
      [
        '¿Conviene un sistema propio o uno ya hecho?',
        'Si una herramienta existente cubre tu proceso, suele ser más rápida y económica. Un sistema propio conviene cuando tu forma de trabajar no cabe en ella o cuando pagas por varias que no se comunican.',
      ],
      [
        '¿Cómo se protege la información?',
        'Definimos qué puede ver y hacer cada persona. Los respaldos y su frecuencia se acuerdan en el alcance del proyecto.',
      ],
    ],
  },
  support: {
    before: [
      ['Los accesos', 'Quién tiene el código, las cuentas y la documentación.'],
      ['El estado actual', 'Qué funciona, qué falla y desde cuándo.'],
      [
        'Los horarios',
        'Qué no puede detenerse y en qué momento conviene hacer cambios.',
      ],
      ['La operación', 'Quién se encargará del sistema después de la entrega.'],
    ],
    faq: [
      [
        '¿Qué pasa si no tengo documentación?',
        'Empezamos con una revisión del código. Con ella estimamos el trabajo y te decimos qué partes requieren más cuidado.',
      ],
      [
        '¿Pueden trabajar con mi equipo interno?',
        'Sí. Acordamos quién hace cada parte, cómo se entregan los cambios y quién aprueba cada publicación.',
      ],
    ],
  },
};

const en: Record<Category, Guide> = {
  web: {
    before: [
      ['Your goal', 'What you want visitors to do: call, write, book or buy.'],
      ['The content', 'Which copy and photos you have and which are missing.'],
      [
        'The connections',
        'Whether you need payments, bookings, WhatsApp or contacts sent to another tool.',
      ],
      ['The updates', 'Who will change the content after delivery.'],
    ],
    faq: [
      [
        'Will my site appear on Google?',
        'We prepare it so Google can read it, but nobody can guarantee a position. Your content, your competition and how long the site has been live also matter.',
      ],
      [
        'Do I need a domain and hosting?',
        'Yes. If you don’t have them yet, we help you choose. The domain stays in your name and both are paid separately.',
      ],
    ],
  },
  mobile: {
    before: [
      [
        'The main task',
        'What someone should be able to do in their first minute with the app.',
      ],
      ['The platforms', 'Which phones your customers or team use.'],
      [
        'The data',
        'Where information comes from and whether it must work offline.',
      ],
      [
        'Phone features',
        'Whether you need the camera, location, notifications or payments.',
      ],
    ],
    faq: [
      [
        'Do I need an app or is a website enough?',
        'If you only want to show information, a website opens from a link, needs no install and costs less. An app makes sense when customers will use it often or you need phone features.',
      ],
      [
        'How much do store accounts cost?',
        'Apple charges 99 US dollars a year and Google Play a one-time 25 dollar registration. The accounts stay in your name.',
      ],
      [
        'Should I launch on Android and iOS at the same time?',
        'Not always. If most of your customers use one system, you can start there and add the other later.',
      ],
    ],
  },
  systems: {
    before: [
      [
        'The current process',
        'How it works today, who takes part and where it gets stuck.',
      ],
      ['Permissions', 'What each person can see, change and approve.'],
      ['Your data', 'Which records must be kept and what state they’re in.'],
      [
        'The first phase',
        'Which part solves the most expensive problem and can be used first.',
      ],
    ],
    faq: [
      [
        'Custom system or an existing tool?',
        'If an existing tool covers your process, it’s usually faster and cheaper. A custom system makes sense when your way of working doesn’t fit one or when you pay for several that don’t talk to each other.',
      ],
      [
        'How is the information protected?',
        'We define what each person can see and do. Backups and their frequency are agreed in the project scope.',
      ],
    ],
  },
  support: {
    before: [
      ['Access', 'Who has the code, the accounts and the documentation.'],
      ['The current state', 'What works, what fails and since when.'],
      ['Timing', 'What can’t stop and when changes are safest.'],
      ['Operations', 'Who will run the system after delivery.'],
    ],
    faq: [
      [
        'What if I have no documentation?',
        'We start with a code review. It lets us estimate the work and tell you which parts need the most care.',
      ],
      [
        'Can you work with my in-house team?',
        'Yes. We agree on who does what, how changes are delivered and who approves each release.',
      ],
    ],
  },
};

export const guide = (locale: Locale, id: Category) =>
  (locale === 'es' ? es : en)[id];
