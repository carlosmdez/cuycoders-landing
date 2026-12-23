import { catalog, type Category } from './catalog';
import type { Locale } from './content';
import { hosting } from './hosting';

const starter = hosting('es').plans[0];
const hostingCost = {
  es: `Desde ${starter.amount} al mes o ${starter.yearly.amount} al año`,
  en: `From ${starter.amount} a month or ${starter.yearly.amount} a year`,
};

/** What a client compares between options. Listed in the same order as the catalog items. */
interface Offer {
  ideal: string;
  scope: string;
  time: string;
  includes: string[];
}
interface Offers {
  options: Offer[];
  /** Costs outside our price: concept, how often it is paid, amount or how to decide. */
  extras: [string, string, string][];
}

const webBase = {
  es: [
    'Diseño adaptado a celular, tableta y computadora',
    'Títulos y descripciones preparados para Google',
    'Publicación en tu dominio con HTTPS',
  ],
  en: [
    'Design for phone, tablet and computer',
    'Titles and descriptions prepared for Google',
    'Published on your domain with HTTPS',
  ],
};

const es: Record<Category, Offers> = {
  web: {
    options: [
      {
        ideal: 'Presentar un negocio, un servicio o un evento',
        scope: '1 página',
        time: '1 a 2 semanas',
        includes: ['Formulario o botón de WhatsApp', ...webBase.es],
      },
      {
        ideal: 'Profesionistas, consultorios y negocios locales',
        scope: 'Hasta 5 páginas',
        time: '2 a 4 semanas',
        includes: [
          'Inicio, servicios, nosotros y contacto',
          'Formulario y botón de WhatsApp',
          ...webBase.es,
        ],
      },
      {
        ideal: 'Negocios que publican o actualizan cada mes',
        scope: 'Páginas y secciones editables',
        time: '4 a 6 semanas',
        includes: [
          'Editor para textos, fotos y artículos',
          'Capacitación para usarlo',
          ...webBase.es,
        ],
      },
      {
        ideal: 'Empresas con varias áreas o sucursales',
        scope: 'Secciones por área de negocio',
        time: '5 a 8 semanas',
        includes: [
          'Navegación según tus áreas',
          'Formularios que llegan a cada departamento',
          ...webBase.es,
        ],
      },
      {
        ideal: 'Sitios lentos, desactualizados o difíciles de usar',
        scope: 'Tu sitio actual',
        time: '3 a 5 semanas',
        includes: [
          'Revisión de lo que conviene conservar',
          'Navegación y diseño móvil nuevos',
          'Redirección de las direcciones que cambien',
        ],
      },
    ],
    extras: [
      ['Dominio', 'Cada año', 'Lo cobra el registrador, a tu nombre'],
      ['Alojamiento', 'Mensual o anual', hostingCost.es],
      ['Correos con tu dominio', 'Cada mes o año', 'Según el proveedor'],
      [
        'Mantenimiento web',
        'Cada mes, opcional',
        '$1,900 con 1 hora de ajustes',
      ],
    ],
  },
  mobile: {
    options: [
      {
        ideal: 'Probar una idea antes de invertir más',
        scope: '1 función principal en 1 plataforma',
        time: '6 a 10 semanas',
        includes: [
          'Prototipo para aprobar antes de programar',
          'Versiones de prueba en tu teléfono',
          'Lista de mejoras para la siguiente etapa',
        ],
      },
      {
        ideal: 'Negocios que ya tienen un sistema en línea',
        scope: 'App completa para 1 plataforma',
        time: '8 a 12 semanas',
        includes: [
          'Diseño personalizado',
          'Conexión con tu servicio actual',
          'Versiones de prueba en tu teléfono',
        ],
      },
      {
        ideal: 'Clientes que usan iPhone y Android',
        scope: 'App completa para 2 plataformas',
        time: '10 a 16 semanas',
        includes: [
          'Diseño personalizado',
          'Una sola base de código que mantener',
          'Pruebas en ambos sistemas',
        ],
      },
      {
        ideal: 'Pedidos, reservaciones o personal en campo',
        scope: 'App, servidor y panel web',
        time: '4 a 6 meses',
        includes: [
          'Base de datos y cuentas de usuario',
          'Panel para administrar usuarios y contenido',
          'Permisos según el puesto',
          'Entregas por etapas para probar',
        ],
      },
    ],
    extras: [
      ['Cuenta de Apple', 'Cada año', '99 dólares'],
      ['Cuenta de Google Play', 'Una sola vez', '25 dólares'],
      [
        'Servidor y base de datos',
        'Mensual o anual, si la app los usa',
        hostingCost.es,
      ],
      [
        'Soporte mensual',
        'Después de los 30 días, opcional',
        '$3,900 con hasta 3 horas',
      ],
    ],
  },
  systems: {
    options: [
      {
        ideal: 'Reemplazar una hoja de cálculo compartida',
        scope: '1 proceso principal',
        time: '5 a 8 semanas',
        includes: [
          'Acceso con usuario y contraseña',
          'Base de datos con búsqueda y filtros',
          'Panel sencillo de seguimiento',
        ],
      },
      {
        ideal: 'Despachos, talleres y servicios por solicitud',
        scope: 'Área privada para tus clientes',
        time: '6 a 9 semanas',
        includes: [
          'Consulta del estado de cada solicitud',
          'Descarga de documentos',
          'Panel para que tu equipo actualice la información',
        ],
      },
      {
        ideal: 'Equipos de ventas y atención a clientes',
        scope: 'Clientes, tareas y reportes',
        time: '2 a 4 meses',
        includes: [
          'Historial y responsable de cada cliente',
          'Etapas según tu forma de vender',
          'Permisos por puesto',
          'Reportes para dirección',
        ],
      },
      {
        ideal: 'Vender tu propia herramienta a otras empresas',
        scope: 'Plataforma para varias empresas',
        time: '4 a 6 meses',
        includes: [
          'Datos separados por empresa',
          'Usuarios e invitaciones',
          'Administración de planes',
          'Panel para operar la plataforma',
        ],
      },
      {
        ideal: 'Operaciones con compras, inventario y varias áreas',
        scope: 'Módulos conectados, por etapas',
        time: 'Primera etapa en 2 a 4 meses',
        includes: [
          'Diagnóstico del proceso actual',
          'Módulos de compras, inventario y operación',
          'Permisos por área',
          'Cada etapa se prueba antes de la siguiente',
        ],
      },
    ],
    extras: [
      ['Alojamiento', 'Mensual o anual', hostingCost.es],
      ['Migración de datos', 'Una vez, si la necesitas', 'Desde $18,000'],
      ['Servicios externos', 'Según el uso', 'Pagos, mensajes o facturación'],
      [
        'Soporte mensual',
        'Después de los 30 días, opcional',
        '$3,900 con hasta 3 horas',
      ],
    ],
  },
  tech: {
    options: [
      {
        ideal: 'Dejar de capturar lo mismo dos veces',
        scope: '2 herramientas con conexión documentada',
        time: '1 a 3 semanas',
        includes: [
          'Relación de los datos que se comparten',
          'Pruebas con casos reales',
          'Registro de errores para revisarlos',
        ],
      },
      {
        ideal: 'Compartir información con otra app o empresa',
        scope: 'Consulta y actualización de datos',
        time: '3 a 5 semanas',
        includes: [
          'Accesos con clave por aplicación',
          'Documentación para otros desarrolladores',
          'Pruebas de cada operación',
        ],
      },
      {
        ideal: 'Apps con pantallas listas y sin servidor',
        scope: 'Datos, reglas y permisos',
        time: '4 a 8 semanas',
        includes: [
          'Diseño de la base de datos',
          'Inicio de sesión y permisos',
          'API documentada para tu app',
        ],
      },
      {
        ideal: 'Cambiar de sistema sin perder registros',
        scope: '2 bases de datos',
        time: '2 a 4 semanas',
        includes: [
          'Prueba con una muestra',
          'Limpieza de datos según lo acordado',
          'Comprobación de registros al terminar',
        ],
      },
      {
        ideal: 'Apps terminadas que siguen en vista previa',
        scope: '1 aplicación existente',
        time: '1 a 2 semanas',
        includes: [
          'Revisión de accesos y claves',
          'Servidor y base de datos configurados',
          'Dominio con HTTPS',
        ],
      },
      {
        ideal: 'Sitios que cambian poco',
        scope: 'Hasta 1 hora de ajustes',
        time: 'Servicio mensual',
        includes: [
          'Revisión del sitio',
          'Actualizaciones',
          'Cambios de texto o imagen',
        ],
      },
      {
        ideal: 'Apps y sistemas en uso diario',
        scope: 'Hasta 3 horas de trabajo',
        time: 'Servicio mensual',
        includes: [
          'Diagnóstico de fallas',
          'Correcciones',
          'Pruebas de cada cambio',
        ],
      },
    ],
    extras: [
      ['Alojamiento', 'Mensual o anual', hostingCost.es],
      [
        'Licencias y API externas',
        'Según el proveedor',
        'Se pagan desde tu cuenta',
      ],
      [
        'Funciones nuevas',
        'Cuando las solicites',
        'Se cotizan antes de empezar',
      ],
    ],
  },
};

const en: Record<Category, Offers> = {
  web: {
    options: [
      {
        ideal: 'Presenting a business, a service or an event',
        scope: '1 page',
        time: '1 to 2 weeks',
        includes: ['Form or WhatsApp button', ...webBase.en],
      },
      {
        ideal: 'Professionals, clinics and local businesses',
        scope: 'Up to 5 pages',
        time: '2 to 4 weeks',
        includes: [
          'Home, services, about and contact',
          'Form and WhatsApp button',
          ...webBase.en,
        ],
      },
      {
        ideal: 'Businesses that publish or update monthly',
        scope: 'Editable pages and sections',
        time: '4 to 6 weeks',
        includes: [
          'Editor for copy, photos and articles',
          'Training to use it',
          ...webBase.en,
        ],
      },
      {
        ideal: 'Companies with several departments or branches',
        scope: 'Sections for each business area',
        time: '5 to 8 weeks',
        includes: [
          'Navigation based on your departments',
          'Forms that reach the right team',
          ...webBase.en,
        ],
      },
      {
        ideal: 'Slow, outdated or hard-to-use sites',
        scope: 'Your current site',
        time: '3 to 5 weeks',
        includes: [
          'Review of what is worth keeping',
          'New navigation and mobile design',
          'Redirects for any address that changes',
        ],
      },
    ],
    extras: [
      ['Domain', 'Yearly', 'Charged by the registrar, in your name'],
      ['Hosting', 'Monthly or annual', hostingCost.en],
      ['Email on your domain', 'Monthly or yearly', 'Depends on the provider'],
      [
        'Website maintenance',
        'Monthly, optional',
        '$1,900 with 1 hour of changes',
      ],
    ],
  },
  mobile: {
    options: [
      {
        ideal: 'Testing an idea before investing more',
        scope: '1 main feature on 1 platform',
        time: '6 to 10 weeks',
        includes: [
          'Prototype to approve before coding',
          'Test versions on your phone',
          'List of improvements for the next phase',
        ],
      },
      {
        ideal: 'Businesses that already run an online system',
        scope: 'Full app for 1 platform',
        time: '8 to 12 weeks',
        includes: [
          'Custom design',
          'Connection to your current service',
          'Test versions on your phone',
        ],
      },
      {
        ideal: 'Customers on both iPhone and Android',
        scope: 'Full app for 2 platforms',
        time: '10 to 16 weeks',
        includes: [
          'Custom design',
          'A single codebase to maintain',
          'Testing on both systems',
        ],
      },
      {
        ideal: 'Orders, bookings or field teams',
        scope: 'App, server and web dashboard',
        time: '4 to 6 months',
        includes: [
          'Database and user accounts',
          'Dashboard to manage users and content',
          'Permissions by role',
          'Phased deliveries to test',
        ],
      },
    ],
    extras: [
      ['Apple account', 'Yearly', '99 US dollars'],
      ['Google Play account', 'Once', '25 US dollars'],
      ['Server and database', 'Monthly or annual, if needed', hostingCost.en],
      [
        'Monthly support',
        'After the 30 days, optional',
        '$3,900 with up to 3 hours',
      ],
    ],
  },
  systems: {
    options: [
      {
        ideal: 'Replacing a shared spreadsheet',
        scope: '1 main process',
        time: '5 to 8 weeks',
        includes: [
          'Sign-in with username and password',
          'Database with search and filters',
          'Simple tracking dashboard',
        ],
      },
      {
        ideal: 'Firms, workshops and request-based services',
        scope: 'Private area for your customers',
        time: '6 to 9 weeks',
        includes: [
          'Status of every request',
          'Document downloads',
          'Dashboard for your team to update information',
        ],
      },
      {
        ideal: 'Sales and customer service teams',
        scope: 'Customers, tasks and reports',
        time: '2 to 4 months',
        includes: [
          'History and owner for every customer',
          'Stages that match how you sell',
          'Permissions by role',
          'Management reports',
        ],
      },
      {
        ideal: 'Selling your own tool to other companies',
        scope: 'Platform for several companies',
        time: '4 to 6 months',
        includes: [
          'Separate data for each company',
          'Users and invitations',
          'Plan management',
          'Dashboard to run the platform',
        ],
      },
      {
        ideal: 'Operations with purchasing, inventory and several teams',
        scope: 'Connected modules, in phases',
        time: 'First phase in 2 to 4 months',
        includes: [
          'Assessment of the current process',
          'Purchasing, inventory and operations modules',
          'Permissions by department',
          'Each phase is tested before the next',
        ],
      },
    ],
    extras: [
      ['Hosting', 'Monthly or annual', hostingCost.en],
      ['Data migration', 'Once, if you need it', 'From $18,000'],
      [
        'External services',
        'Based on usage',
        'Payments, messages or invoicing',
      ],
      [
        'Monthly support',
        'After the 30 days, optional',
        '$3,900 with up to 3 hours',
      ],
    ],
  },
  tech: {
    options: [
      {
        ideal: 'No longer entering the same data twice',
        scope: '2 tools with a documented connection',
        time: '1 to 3 weeks',
        includes: [
          'Map of the data they share',
          'Testing with real cases',
          'Error log for review',
        ],
      },
      {
        ideal: 'Sharing information with another app or company',
        scope: 'Reading and updating data',
        time: '3 to 5 weeks',
        includes: [
          'Separate access key for each app',
          'Documentation for other developers',
          'Tests for every operation',
        ],
      },
      {
        ideal: 'Apps with finished screens and no server',
        scope: 'Data, rules and permissions',
        time: '4 to 8 weeks',
        includes: [
          'Database design',
          'Sign-in and permissions',
          'Documented API for your app',
        ],
      },
      {
        ideal: 'Changing systems without losing records',
        scope: '2 databases',
        time: '2 to 4 weeks',
        includes: [
          'Trial run with a sample',
          'Data cleanup as agreed',
          'Record check at the end',
        ],
      },
      {
        ideal: 'Finished apps still in preview',
        scope: '1 existing application',
        time: '1 to 2 weeks',
        includes: [
          'Access and key review',
          'Server and database setup',
          'Domain with HTTPS',
        ],
      },
      {
        ideal: 'Sites that rarely change',
        scope: 'Up to 1 hour of changes',
        time: 'Monthly service',
        includes: ['Site review', 'Updates', 'Copy or image changes'],
      },
      {
        ideal: 'Apps and systems in daily use',
        scope: 'Up to 3 hours of work',
        time: 'Monthly service',
        includes: ['Problem diagnosis', 'Fixes', 'Testing of each change'],
      },
    ],
    extras: [
      ['Hosting', 'Monthly or annual', hostingCost.en],
      [
        'Licenses and external APIs',
        'Depends on the provider',
        'Paid from your account',
      ],
      ['New features', 'When you request them', 'Quoted before we start'],
    ],
  },
};

export function offers(locale: Locale, id: Category) {
  const { options, extras } = (locale === 'es' ? es : en)[id];
  const { items } = catalog(locale).find((service) => service.id === id)!;
  if (options.length !== items.length)
    throw new Error(`Every ${id} option needs its offer details (${locale})`);
  return {
    options: items.map((item, i) => ({ ...item, ...options[i] })),
    extras,
  };
}
