import type { Category } from './catalog';
import type { Locale } from './content';

/** A reader's situation, with the option that fits: an item of the catalog or another service. */
interface Situation {
  when: string;
  why: string;
  pick: number | Category;
}
interface Guide {
  situations: Situation[];
  /** What we settle with the client before quoting. */
  before: [string, string][];
  faq: [string, string][];
  /** Related articles, by translation key. */
  reading: string[];
}

const es: Record<Category, Guide> = {
  web: {
    situations: [
      {
        when: 'Quieres presentar lo esencial en una sola página',
        why: 'Qué ofreces, a quién atiendes y cómo contactarte, a la vista desde el inicio.',
        pick: 0,
      },
      {
        when: 'Quieres que conozcan tu trabajo y tu negocio',
        why: 'Quién eres, qué ofreces, qué has hecho y cómo contactarte, cada cosa en su lugar.',
        pick: 1,
      },
      {
        when: 'Publicas artículos o cambias precios con frecuencia',
        why: 'Actualizas el contenido sin depender de un desarrollador.',
        pick: 2,
      },
      {
        when: 'Tu empresa tiene varias áreas',
        why: 'Cada área tiene su sección y sus mensajes llegan a la persona correcta.',
        pick: 3,
      },
      {
        when: 'Ya tienes un sitio, pero cuesta usarlo en el celular',
        why: 'Conservamos lo que funciona y reorganizamos lo demás.',
        pick: 4,
      },
    ],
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
    reading: ['website-cost', 'google-ai-search', 'privacy-notice'],
  },
  mobile: {
    situations: [
      {
        when: 'Tienes una idea y quieres probarla con usuarios',
        why: 'Empiezas con la función principal en una plataforma y decides lo siguiente con lo que aprendas.',
        pick: 0,
      },
      {
        when: 'Ya tienes un sistema y quieres llevarlo al celular',
        why: 'La app se conecta al servicio que ya usas, sin desarrollarlo de nuevo.',
        pick: 1,
      },
      {
        when: 'Tus clientes usan tanto iPhone como Android',
        why: 'Ambas versiones comparten el código, así que la mayoría de los cambios se hace una sola vez.',
        pick: 2,
      },
      {
        when: 'Tu equipo administrará usuarios, pedidos o contenido',
        why: 'Además de la app, tienes un panel web para trabajar desde la computadora.',
        pick: 3,
      },
      {
        when: 'Solo quieres mostrar información',
        why: 'Quizá no necesitas una app. Un sitio se abre desde un enlace, no se instala y cuesta menos.',
        pick: 'web',
      },
    ],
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
        '¿Cuánto cuestan las cuentas de las tiendas?',
        'Apple cobra 99 dólares al año y Google Play un registro único de 25 dólares. Las cuentas quedan a tu nombre.',
      ],
      [
        '¿Debo lanzar en Android y iOS al mismo tiempo?',
        'No siempre. Si la mayoría de tus clientes usa un solo sistema, puedes empezar por ese y agregar el otro después.',
      ],
    ],
    reading: ['app-stores', 'understand-business', 'privacy-notice'],
  },
  systems: {
    situations: [
      {
        when: 'Un proceso depende de hojas de cálculo y mensajes',
        why: 'Tu equipo registra todo en el mismo lugar y cada persona ve lo que le corresponde.',
        pick: 0,
      },
      {
        when: 'Tus clientes escriben para preguntar cómo va su trámite',
        why: 'Entran a su cuenta, consultan el estado y descargan sus documentos.',
        pick: 1,
      },
      {
        when: 'Se pierden ventas porque nadie da seguimiento',
        why: 'Cada cliente tiene un responsable, un historial y una siguiente tarea.',
        pick: 2,
      },
      {
        when: 'Quieres vender tu herramienta a otras empresas',
        why: 'Cada empresa tiene su espacio separado, sus usuarios y su plan.',
        pick: 3,
      },
      {
        when: 'Compras, inventario y operación no coinciden',
        why: 'Los módulos comparten la misma información y se entregan por etapas.',
        pick: 4,
      },
    ],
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
    reading: ['custom-software', 'understand-business', 'purposeful-ai'],
  },
  tech: {
    situations: [
      {
        when: 'Capturas los mismos datos en dos sistemas',
        why: 'Los conectamos para que la información pase de uno a otro.',
        pick: 0,
      },
      {
        when: 'Otra app o empresa necesita consultar tu información',
        why: 'Recibe acceso solo a los datos que autorices, con documentación para usarlos.',
        pick: 1,
      },
      {
        when: 'Tienes las pantallas de tu app, pero falta lo que hay detrás',
        why: 'Desarrollamos la parte que guarda los datos, aplica las reglas y controla los accesos.',
        pick: 2,
      },
      {
        when: 'Vas a cambiar de sistema y necesitas conservar tus registros',
        why: 'Relacionamos los campos, trasladamos los datos y comprobamos el resultado.',
        pick: 3,
      },
      {
        when: 'Tu app funciona, pero nadie le da mantenimiento',
        why: 'Tienes horas cada mes para diagnosticar y corregir errores.',
        pick: 6,
      },
    ],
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
    reading: ['ai-app-security', 'launch-ai-app', 'purposeful-ai'],
  },
};

const en: Record<Category, Guide> = {
  web: {
    situations: [
      {
        when: 'You want the essentials on a single page',
        why: 'What you offer, who you help and how to reach you, visible from the start.',
        pick: 0,
      },
      {
        when: 'You want people to know your work and your business',
        why: 'Who you are, what you offer, what you’ve done and how to reach you, each in its place.',
        pick: 1,
      },
      {
        when: 'You publish articles or change prices often',
        why: 'You update the content without relying on a developer.',
        pick: 2,
      },
      {
        when: 'Your company has several departments',
        why: 'Each one has its own section, and messages reach the right person.',
        pick: 3,
      },
      {
        when: 'You have a site, but it’s hard to use on a phone',
        why: 'We keep what works and reorganize the rest.',
        pick: 4,
      },
    ],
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
    reading: ['website-cost', 'google-ai-search', 'privacy-notice'],
  },
  mobile: {
    situations: [
      {
        when: 'You have an idea and want to test it with users',
        why: 'You start with the main feature on one platform and use what you learn to decide the next step.',
        pick: 0,
      },
      {
        when: 'You already have a system and want it on phones',
        why: 'The app connects to the service you already use, without rebuilding it.',
        pick: 1,
      },
      {
        when: 'Your customers use both iPhone and Android',
        why: 'Both versions share their code, so most changes are made once.',
        pick: 2,
      },
      {
        when: 'Your team will manage users, orders or content',
        why: 'Besides the app, you get a web dashboard to work from a computer.',
        pick: 3,
      },
      {
        when: 'You only want to show information',
        why: 'You may not need an app. A website opens from a link, needs no install and costs less.',
        pick: 'web',
      },
    ],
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
        'How much do store accounts cost?',
        'Apple charges 99 US dollars a year and Google Play a one-time 25 dollar registration. The accounts stay in your name.',
      ],
      [
        'Should I launch on Android and iOS at the same time?',
        'Not always. If most of your customers use one system, you can start there and add the other later.',
      ],
    ],
    reading: ['app-stores', 'understand-business', 'privacy-notice'],
  },
  systems: {
    situations: [
      {
        when: 'A process depends on spreadsheets and messages',
        why: 'Your team records everything in one place and each person sees what concerns them.',
        pick: 0,
      },
      {
        when: 'Customers write to ask how their request is going',
        why: 'They sign in, check the status and download their documents.',
        pick: 1,
      },
      {
        when: 'Sales are lost because nobody follows up',
        why: 'Every customer has an owner, a history and a next task.',
        pick: 2,
      },
      {
        when: 'You want to sell your tool to other companies',
        why: 'Each company has a separate workspace, its users and its plan.',
        pick: 3,
      },
      {
        when: 'Purchasing, inventory and operations don’t match',
        why: 'The modules share the same information and are delivered in phases.',
        pick: 4,
      },
    ],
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
    reading: ['custom-software', 'understand-business', 'purposeful-ai'],
  },
  tech: {
    situations: [
      {
        when: 'You enter the same data in two systems',
        why: 'We connect them so information moves from one to the other.',
        pick: 0,
      },
      {
        when: 'Another app or company needs to read your data',
        why: 'They get access only to what you authorize, with documentation to use it.',
        pick: 1,
      },
      {
        when: 'You have your app’s screens but not what’s behind them',
        why: 'We build the part that stores data, applies the rules and controls access.',
        pick: 2,
      },
      {
        when: 'You’re changing systems and must keep your records',
        why: 'We match the fields, move the data and check the result.',
        pick: 3,
      },
      {
        when: 'Your app works, but nobody maintains it',
        why: 'You get hours each month to diagnose and fix problems.',
        pick: 6,
      },
    ],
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
    reading: ['ai-app-security', 'launch-ai-app', 'purposeful-ai'],
  },
};

export const guide = (locale: Locale, id: Category) =>
  (locale === 'es' ? es : en)[id];
