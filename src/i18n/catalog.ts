import type { Locale } from './content';

export function routes(locale: Locale) {
  const es = locale === 'es';
  const home = '/' + locale + '/';
  return {
    home,
    services: home + (es ? 'servicios/' : 'services/'),
    hosting: home + (es ? 'alojamiento/' : 'managed-hosting/'),
    about: home + (es ? 'nosotros/' : 'about/'),
    launch: home + (es ? 'publicar-app-ia/' : 'launch-ai-app/'),
    contact: home + (es ? 'contacto/' : 'contact/'),
    blog: home + 'blog/',
  };
}

export const categories = ['web', 'mobile', 'systems', 'support'] as const;
export type Category = (typeof categories)[number];
export const money = (amount: number) => '$' + amount.toLocaleString('en-US');

export function catalog(locale: Locale) {
  const es = locale === 'es';
  const tr = (a: string, b: string) => (es ? a : b);
  const item = (
    amount: number,
    title: string,
    en: string,
    detail: string,
    english: string,
    monthly = false,
  ) => ({
    title: tr(title, en),
    detail: tr(detail, english),
    amount,
    monthly,
  });
  const data = {
    web: {
      slug: tr('paginas-web', 'websites'),
      name: tr('Páginas web', 'Websites'),
      hint: tr('Para darte a conocer', 'To introduce your business'),
      title: tr(
        'Diseño y desarrollo de páginas web en México',
        'Website design and development in Mexico',
      ),
      goal: tr(
        'Quiero conseguir clientes por internet',
        'I want to reach new customers online',
      ),
      summary: tr(
        'Date a conocer con un sitio donde se entienda quién eres, qué ofreces y qué trabajos has hecho.',
        'Introduce yourself with a site that explains who you are, what you offer and the work you’ve done.',
      ),
      advice: tr(
        'Una sola página basta para presentar lo esencial de tu negocio o un servicio. Si ofreces varios, conviene dedicar una página a cada uno para que tus clientes encuentren lo que buscan.',
        'One page is enough to present the essentials of your business or a single service. If you offer several, give each one its own page so visitors can find the right information.',
      ),
      items: [
        item(
          9900,
          'Página informativa',
          'Landing page',
          'Todo lo esencial en una sola página, con formulario o enlace a WhatsApp. También se conoce como landing page.',
          'The essentials on a single page, with an inquiry form or WhatsApp link.',
        ),
        item(
          16900,
          'Sitio profesional',
          'Professional website',
          'Hasta cinco páginas para presentar tu negocio, tus servicios y tus datos de contacto.',
          'Up to five pages covering your business, services and contact details.',
        ),
        item(
          29000,
          'Sitio autoadministrable',
          'Editable website',
          'Un editor para publicar artículos o actualizar servicios sin modificar el código.',
          'An editor to publish articles or update services without changing code.',
        ),
        item(
          34000,
          'Sitio corporativo',
          'Corporate website',
          'Secciones por área de negocio, navegación personalizada y formularios por departamento.',
          'Dedicated business areas, custom navigation and department-specific forms.',
        ),
        item(
          14000,
          'Rediseño',
          'Website redesign',
          'Revisión del sitio actual y actualización de la navegación y el diseño móvil.',
          'A review of your current website and improvements to navigation and mobile layout.',
        ),
      ],
      faq: [
        [
          tr('¿Qué debo preparar?', 'What should I prepare?'),
          tr(
            'Tu logotipo, los servicios que ofreces, fotos y datos de contacto. Si necesitas redacción o fotografía, lo aclaramos antes de cotizar.',
            'Bring your logo, a list of services, photos and contact details. We discuss any writing or photography needs before quoting.',
          ),
        ],
        [
          tr('¿Podré editar el contenido?', 'Can I edit the content?'),
          tr(
            'Con un sitio autoadministrable puedes editar las secciones acordadas. Para un sitio estático podemos cotizar actualizaciones puntuales.',
            'An editable website lets you update the sections we agree on. We can quote individual changes for static sites.',
          ),
        ],
      ],
    },
    mobile: {
      slug: tr('aplicaciones-moviles', 'mobile-apps'),
      name: tr('Aplicaciones móviles', 'Mobile apps'),
      hint: tr('Para Android y iOS', 'For Android and iOS'),
      title: tr(
        'Desarrollo de aplicaciones para Android y iOS',
        'Android and iOS app development',
      ),
      goal: tr('Quiero una aplicación para celular', 'I need a mobile app'),
      summary: tr(
        'Crea una app para vender, recibir reservaciones o registrar el trabajo de tu equipo.',
        'Build an app to sell, take bookings or log your team’s work.',
      ),
      advice: tr(
        'Para probar una idea, empieza con una sola tarea y una plataforma. Si tu equipo necesita administrar usuarios o revisar reportes desde una computadora, considera incluir un panel web.',
        'To test an idea, start with one task on one platform. If staff need to manage users or review reports from a computer, consider adding a web dashboard.',
      ),
      items: [
        item(
          79000,
          'Primera versión (MVP)',
          'First release (MVP)',
          'La función principal de tu app, en Android o iOS, para validar la idea con usuarios reales.',
          'Your app’s core feature on Android or iOS, to test the idea with real users.',
        ),
        item(
          135000,
          'App para Android e iOS',
          'App for Android and iOS',
          'Una app completa que llega a todos tus clientes, sin importar qué teléfono usen.',
          'A complete app that reaches every customer, whichever phone they use.',
        ),
        item(
          195000,
          'App con panel de administración',
          'App with admin dashboard',
          'Tus clientes usan la app y tu equipo administra pedidos, usuarios y contenido desde la computadora.',
          'Customers use the app while your team manages orders, users and content from a computer.',
        ),
      ],
      faq: [
        [
          tr(
            '¿Qué implica publicar en las tiendas?',
            'How does publishing work?',
          ),
          tr(
            'Definimos las tiendas y el apoyo para el envío en la propuesta. Las cuentas de desarrollador y sus cuotas corren por tu cuenta. Apple y Google revisan cada envío.',
            'The proposal identifies the stores and submission support. You own and pay for developer accounts. Apple and Google review submissions.',
          ),
        ],
        [
          tr('¿Puede funcionar sin conexión?', 'Can the app work offline?'),
          tr(
            'Sí, si definimos qué datos guardar en el dispositivo y cómo sincronizarlos después. Cotizamos esa función según el flujo.',
            'Yes. We scope which data stays on the device and how it synchronizes later, then quote that work separately.',
          ),
        ],
      ],
    },
    systems: {
      slug: tr('sistemas-a-medida', 'custom-software'),
      name: tr('Sistemas a medida', 'Custom systems'),
      hint: tr(
        'Clientes, inventario y reportes',
        'Customers, inventory and reports',
      ),
      title: tr(
        'Aplicaciones web y sistemas empresariales a medida',
        'Custom web apps and business software',
      ),
      goal: tr(
        'Quiero organizar la operación de mi negocio',
        'I need to manage business operations',
      ),
      summary: tr(
        'Reemplaza las hojas de cálculo que ya se quedaron cortas por un sistema con tus clientes, tu inventario y tus reportes.',
        'Replace the spreadsheets you’ve outgrown with one system for your customers, inventory and reports.',
      ),
      advice: tr(
        'Empieza por el proceso que más tiempo consume. Por ejemplo, si recibes solicitudes por correo y las asignas en una hoja de cálculo, un portal puede reunir la captura, la asignación y el seguimiento.',
        'Start with the most time-consuming process. If requests arrive by email and assignments live in a spreadsheet, a portal can handle intake, assignments and tracking.',
      ),
      items: [
        item(
          58000,
          'Aplicación web',
          'Web application',
          'Un proceso principal con acceso de usuarios, base de datos y un panel sencillo.',
          'One workflow with user sign-in, a database and a basic dashboard.',
        ),
        item(
          68000,
          'Portal de clientes',
          'Customer portal',
          'Acceso privado para consultar el estado de solicitudes o documentos.',
          'Private access to documents or request status.',
        ),
        item(
          110000,
          'Gestión empresarial y CRM',
          'Business management and CRM',
          'Seguimiento de clientes, tareas por responsable y reportes para tu equipo.',
          'Track customer relationships, assign tasks and report on team activity.',
        ),
        item(
          185000,
          'Plataforma por suscripción (SaaS)',
          'Subscription platform (SaaS)',
          'Espacios separados por cliente, usuarios y administración de planes.',
          'Separate customer workspaces, user accounts and plan management.',
        ),
        item(
          290000,
          'Gestión de recursos (ERP)',
          'Resource planning (ERP)',
          'Módulos conectados para compras, inventario y operación, con entregas por etapas.',
          'Connected purchasing, inventory and operations modules, delivered in phases.',
        ),
        item(
          38000,
          'Backend y API a medida',
          'Custom backend and API',
          'La parte que guarda tus datos, aplica las reglas de tu negocio y se conecta con tu app o con otras empresas.',
          'The part that stores your data, applies your business rules and connects to your app or to other companies.',
        ),
      ],
      faq: [
        [
          tr('¿Se pueden importar mis datos?', 'Can I import my data?'),
          tr(
            'Revisamos una muestra sin datos sensibles y cotizamos la limpieza, migración y validación antes de mover los registros.',
            'We review a sample without sensitive data and quote cleanup, migration and validation before moving records.',
          ),
        ],
        [
          tr(
            '¿Puedo empezar con un solo módulo?',
            'Can I start with one module?',
          ),
          tr(
            'Sí. Definimos quién lo usará y qué debe poder hacer. Los módulos siguientes se cotizan según las prioridades de tu equipo.',
            'Yes. We define who will use it and which tasks it must support. We quote later modules according to your priorities.',
          ),
        ],
      ],
    },
    support: {
      slug: tr('integraciones-y-soporte', 'integrations-and-support'),
      name: tr('Integraciones y soporte', 'Integrations and support'),
      hint: tr(
        'Conexión, migración y mantenimiento',
        'Connection, migration and maintenance',
      ),
      title: tr(
        'Integraciones, migración de datos y soporte de software',
        'Integrations, data migration and software support',
      ),
      goal: tr(
        'Ya tengo un sistema y necesito mejorarlo',
        'I already have a system and need to improve it',
      ),
      summary: tr(
        'Haz que tus herramientas compartan información y mantén al día el sitio o sistema que ya usas, aunque lo haya desarrollado otro equipo.',
        'Get your tools to share information and keep your current site or system up to date, even if another team built it.',
      ),
      advice: tr(
        'Indícanos qué herramientas usas y qué le quita tiempo a tu equipo. Revisamos si basta con conectarlas, si conviene trasladar tus datos o si tu sistema necesita mantenimiento.',
        'Tell us which tools you use and what costs your team time. We check whether connecting them is enough, whether to move your data or whether your system needs maintenance.',
      ),
      items: [
        item(
          18000,
          'Integración entre sistemas',
          'System integration',
          'Tu tienda, tu facturación y tu inventario comparten los datos sin que tu equipo los capture dos veces.',
          'Your store, invoicing and inventory share data, so your team never enters it twice.',
        ),
        item(
          18000,
          'Migración de datos',
          'Data migration',
          'Cambia de sistema y conserva tu información, comprobada antes y después del traslado.',
          'Change systems and keep your information, checked before and after the move.',
        ),
        item(
          1900,
          'Mantenimiento y soporte',
          'Maintenance and support',
          'Un plan mensual definido según tu sitio o sistema, para mantenerlo actualizado y atender sus fallas.',
          'A monthly plan shaped around your site or system, to keep it updated and handle its faults.',
          true,
        ),
      ],
      faq: [
        [
          tr(
            '¿Trabajan con software desarrollado por terceros?',
            'Do you work on third-party code?',
          ),
          tr(
            'Sí. Primero revisamos la tecnología, la documentación disponible y los permisos de acceso para definir el alcance.',
            'Yes. We first review the technology, available documentation and access permissions to define the scope.',
          ),
        ],
        [
          tr(
            '¿Cómo se define mi plan de mantenimiento?',
            'How is my maintenance plan defined?',
          ),
          tr(
            'Revisamos tu sitio o sistema, qué tan importante es para tu operación y qué cambios sueles necesitar. Con eso te proponemos un plan con su alcance y su costo mensual.',
            'We look at your site or system, how much your operation depends on it and the changes you usually need. Then we propose a plan with its scope and monthly cost.',
          ),
        ],
        [
          tr(
            '¿Qué diferencia hay entre mantenimiento y alojamiento?',
            'How does maintenance differ from hosting?',
          ),
          tr(
            'El alojamiento mantiene tu aplicación en línea y cubre la administración del servidor. El mantenimiento cuida el sitio o sistema en sí, aunque se encuentre en otro servidor. Las funciones nuevas se cotizan aparte.',
            'Hosting keeps your app online and covers server management. Maintenance looks after the site or system itself, even if it runs on another server. New features are quoted separately.',
          ),
        ],
      ],
    },
  };
  return categories.map((id) => ({
    ...data[id],
    id,
    href: routes(locale).services + data[id].slug + '/',
  }));
}
export type Service = ReturnType<typeof catalog>[number];

/** Services grouped by what the client brings: an idea, or something already running. */
export function serviceGroups(locale: Locale) {
  const es = locale === 'es';
  const links = routes(locale);
  const entries = catalog(locale).map(({ id, name, href, hint }) => ({
    id,
    label: name,
    href,
    hint,
  }));
  return [
    {
      title: es ? 'Para empezar desde cero' : 'To start from scratch',
      items: entries.filter(({ id }) => id !== 'support'),
    },
    {
      title: es ? 'Para lo que ya tienes' : 'For what you already have',
      items: [
        {
          id: 'launch',
          label: es
            ? 'Publicar una app creada con IA'
            : 'Launch an AI-built app',
          href: links.launch,
          hint: es
            ? 'Revisión, dominio y base de datos'
            : 'Review, domain and database',
        },
        ...entries.filter(({ id }) => id === 'support'),
        {
          id: 'hosting',
          label: es ? 'Alojamiento' : 'Hosting',
          href: links.hosting,
          hint: es
            ? 'Servidor con mantenimiento incluido'
            : 'Server with maintenance included',
        },
      ],
    },
  ];
}

export function navigation(locale: Locale) {
  const links = routes(locale);
  const es = locale === 'es';
  return [
    { label: es ? 'Servicios' : 'Services', href: links.services },
    { label: es ? 'Publica tu app' : 'Launch your app', href: links.launch },
    { label: es ? 'Alojamiento' : 'Hosting', href: links.hosting },
    { label: es ? 'Nosotros' : 'About', href: links.about },
    { label: 'Blog', href: links.blog },
    { label: es ? 'Contacto' : 'Contact', href: links.contact },
  ];
}
