import type { Locale } from './content';

export function routes(locale: Locale) {
  const es = locale === 'es';
  const home = '/' + locale + '/';
  return {
    home,
    services: home + (es ? 'servicios/' : 'services/'),
    hosting: home + (es ? 'alojamiento/' : 'managed-hosting/'),
    about: home + (es ? 'nosotros/' : 'about/'),
    contact: home + (es ? 'contacto/' : 'contact/'),
    blog: home + 'blog/',
  };
}

export const categories = ['web', 'mobile', 'systems', 'tech'] as const;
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
      title: tr(
        'Diseño y desarrollo de páginas web en México',
        'Website design and development in Mexico',
      ),
      goal: tr(
        'Quiero conseguir clientes por internet',
        'I want to reach new customers online',
      ),
      summary: tr(
        'Presenta tus servicios y recibe solicitudes de clientes desde tu propio sitio.',
        'Showcase your services and receive inquiries through your own website.',
      ),
      advice: tr(
        'Una sola página funciona para una campaña con un objetivo concreto. Si ofreces varios servicios, conviene dedicar una página a cada uno para que tus clientes encuentren lo que buscan.',
        'One page works well for a campaign with a single goal. If you offer several services, give each one its own page so visitors can find the right information.',
      ),
      items: [
        item(
          7500,
          'Página de campaña',
          'Landing page',
          'Una página para promocionar un servicio, con formulario o enlace a WhatsApp.',
          'A single page for one offer, with an inquiry form or WhatsApp link.',
        ),
        item(
          12000,
          'Sitio profesional',
          'Professional website',
          'Hasta cinco páginas para presentar tu negocio, tus servicios y tus datos de contacto.',
          'Up to five pages covering your business, services and contact details.',
        ),
        item(
          20000,
          'Sitio corporativo',
          'Corporate website',
          'Secciones por área de negocio, navegación personalizada y formularios por departamento.',
          'Dedicated business areas, custom navigation and department-specific forms.',
        ),
        item(
          25000,
          'Sitio autoadministrable',
          'Editable website',
          'Un editor para publicar artículos o actualizar servicios sin modificar el código.',
          'An editor to publish articles or update services without changing code.',
        ),
        item(
          8000,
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
      title: tr(
        'Desarrollo de aplicaciones para Android y iOS',
        'Android and iOS app development',
      ),
      goal: tr('Quiero una aplicación para celular', 'I need a mobile app'),
      summary: tr(
        'Crea una app para tus clientes o dale a tu equipo acceso a sus herramientas desde el celular.',
        'Build an app for your customers or give your team mobile access to the tools they use.',
      ),
      advice: tr(
        'Para probar una idea, empieza con una sola tarea y una plataforma. Si tu equipo necesita administrar usuarios o revisar reportes desde una computadora, considera incluir un panel web.',
        'To test an idea, start with one task on one platform. If staff need to manage users or review reports from a computer, consider adding a web dashboard.',
      ),
      items: [
        item(
          40000,
          'Primera versión (MVP)',
          'First release (MVP)',
          'Un flujo principal en una plataforma para validar la idea con usuarios reales.',
          'One core workflow on a single platform to test your idea with real users.',
        ),
        item(
          50000,
          'Android o iOS',
          'Android or iOS',
          'Diseño personalizado para una plataforma y conexión a un servicio existente.',
          'A custom interface on one platform connected to an existing service.',
        ),
        item(
          70000,
          'Android e iOS',
          'Android and iOS',
          'Una base de código compartida con pruebas en ambos sistemas.',
          'One shared codebase tested on both platforms.',
        ),
        item(
          90000,
          'Aplicación con administración',
          'App with administration',
          'Aplicación, servidor de datos y panel web para administrar usuarios y contenido.',
          'A mobile app, backend and web dashboard for user and content management.',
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
      title: tr(
        'Aplicaciones web y sistemas empresariales a medida',
        'Custom web apps and business software',
      ),
      goal: tr(
        'Quiero organizar la operación de mi negocio',
        'I need to manage business operations',
      ),
      summary: tr(
        'Reúne la información de tus clientes, asigna tareas y consulta el avance de cada proyecto.',
        'Keep customer information in one place, assign tasks and track progress on each project.',
      ),
      advice: tr(
        'Empieza por el proceso que más tiempo te quita. Por ejemplo, si recibes solicitudes por correo y las asignas en una hoja de cálculo, un portal puede reunir la captura, la asignación y el seguimiento.',
        'Start with the most time-consuming process. If requests arrive by email and assignments live in a spreadsheet, a portal can handle intake, assignments and tracking.',
      ),
      items: [
        item(
          30000,
          'Aplicación web',
          'Web application',
          'Un proceso principal con acceso de usuarios, base de datos y un panel sencillo.',
          'One workflow with user sign-in, a database and a basic dashboard.',
        ),
        item(
          35000,
          'Portal de clientes',
          'Customer portal',
          'Acceso privado para consultar el estado de solicitudes o documentos.',
          'Private access to documents or request status.',
        ),
        item(
          60000,
          'Gestión empresarial y CRM',
          'Business management and CRM',
          'Seguimiento de clientes, tareas por responsable y reportes para tu equipo.',
          'Track customer relationships, assign tasks and report on team activity.',
        ),
        item(
          100000,
          'Plataforma por suscripción (SaaS)',
          'Subscription platform (SaaS)',
          'Espacios separados por cliente, usuarios y administración de planes.',
          'Separate customer workspaces, user accounts and plan management.',
        ),
        item(
          150000,
          'Gestión de recursos (ERP)',
          'Resource planning (ERP)',
          'Módulos conectados para compras, inventario y operación, con entregas por etapas.',
          'Connected purchasing, inventory and operations modules, delivered in phases.',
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
    tech: {
      slug: tr('servicios-tecnologicos', 'technical-services'),
      name: tr('Servicios tecnológicos', 'Technical services'),
      title: tr(
        'Backend, integraciones y mantenimiento de software',
        'Backend development, integrations and maintenance',
      ),
      goal: tr(
        'Necesito mejorar un sistema existente',
        'I need help with an existing system',
      ),
      summary: tr(
        'Conecta herramientas, mueve tus datos o mantén en funcionamiento el software que ya usas.',
        'Connect tools, migrate data or maintain software you already use.',
      ),
      advice: tr(
        'Si dos sistemas ya ofrecen una forma de intercambiar datos, suele bastar con una integración. Cuando hay que crear las reglas, permisos y almacenamiento, conviene cotizar un backend propio.',
        'If two tools already support data exchange, an integration may be enough. When you need custom rules, permissions and storage, consider a dedicated backend.',
      ),
      items: [
        item(
          8000,
          'Integraciones',
          'Integrations',
          'Conexión de dos herramientas mediante una interfaz existente y documentada.',
          'Connect two tools using an existing documented interface.',
        ),
        item(
          20000,
          'Desarrollo de API REST',
          'REST API development',
          'Una interfaz documentada para consultar y actualizar datos desde otras aplicaciones.',
          'A documented interface for reading and updating records from other apps.',
        ),
        item(
          30000,
          'Backend a medida',
          'Custom backend',
          'Reglas de negocio, acceso a datos y permisos para tu aplicación.',
          'Business logic, data access and permissions for your app.',
        ),
        item(
          12000,
          'Migración de datos',
          'Data migration',
          'Mapeo, traslado y comprobación de registros entre dos bases de datos.',
          'Map, move and verify records across two databases.',
        ),
        item(
          3500,
          'Despliegue de aplicaciones',
          'Application deployment',
          'Configuración y publicación de una aplicación existente en tu servidor.',
          'Configure and deploy an existing app to your server.',
        ),
        item(
          900,
          'Mantenimiento web',
          'Website maintenance',
          'Revisiones programadas y ajustes menores dentro del tiempo contratado.',
          'Scheduled reviews and minor changes within agreed hours.',
          true,
        ),
        item(
          1500,
          'Soporte de aplicaciones',
          'Application support',
          'Diagnóstico, correcciones y pruebas según el alcance mensual acordado.',
          'Diagnosis, fixes and testing within the monthly scope.',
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
            '¿Qué diferencia hay entre mantenimiento y alojamiento?',
            'How does maintenance differ from hosting?',
          ),
          tr(
            'El alojamiento cubre el servidor. El mantenimiento cubre el código y las funciones existentes. Cotizamos las nuevas funciones por separado.',
            'Hosting covers the server. Maintenance covers code and existing features. We quote new features separately.',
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

export function navigation(locale: Locale) {
  const links = routes(locale);
  const es = locale === 'es';
  return [
    { label: es ? 'Servicios' : 'Services', href: links.services },
    { label: es ? 'Alojamiento' : 'Hosting', href: links.hosting },
    { label: es ? 'Nosotros' : 'About', href: links.about },
    { label: 'Blog', href: links.blog },
    { label: es ? 'Contacto' : 'Contact', href: links.contact },
  ];
}
