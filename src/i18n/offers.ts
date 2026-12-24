import { catalog, type Category } from './catalog';
import type { Locale } from './content';

/** What a client compares between options. Listed in the same order as the catalog items. */
interface Offer {
  ideal: string;
  /** Only where the work is predictable; the rest is dated in the proposal. */
  time?: string;
  includes: string[];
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

const es: Record<Category, Offer[]> = {
  web: [
    {
      ideal: 'Presentar un negocio, un servicio o un evento',
      time: '1 a 2 semanas',
      includes: ['Formulario o botón de WhatsApp', ...webBase.es],
    },
    {
      ideal: 'Profesionistas, consultorios y negocios locales',
      time: '2 a 4 semanas',
      includes: [
        'Inicio, servicios, nosotros y contacto',
        'Formulario y botón de WhatsApp',
        ...webBase.es,
      ],
    },
    {
      ideal: 'Negocios que publican o actualizan cada mes',
      time: '4 a 6 semanas',
      includes: [
        'Editor para textos, fotos y artículos',
        'Capacitación para usarlo',
        ...webBase.es,
      ],
    },
    {
      ideal: 'Empresas con varias áreas o sucursales',
      time: '5 a 8 semanas',
      includes: [
        'Navegación según tus áreas',
        'Formularios que llegan a cada departamento',
        ...webBase.es,
      ],
    },
    {
      ideal: 'Sitios lentos, desactualizados o difíciles de usar',
      time: '3 a 5 semanas',
      includes: [
        'Revisión de lo que conviene conservar',
        'Navegación y diseño móvil nuevos',
        'Redirección de las direcciones que cambien',
      ],
    },
  ],
  mobile: [
    {
      ideal: 'Probar una idea antes de invertir más',
      includes: [
        'Prototipo para aprobar antes de programar',
        'Versiones de prueba en tu teléfono',
        'Lista de mejoras para la siguiente etapa',
      ],
    },
    {
      ideal: 'Clientes que usan iPhone y Android',
      includes: [
        'Diseño personalizado',
        'Una sola base de código que mantener',
        'Pruebas en ambos sistemas',
      ],
    },
    {
      ideal: 'Pedidos, reservaciones o personal en campo',
      includes: [
        'Base de datos y cuentas de usuario',
        'Panel para administrar usuarios y contenido',
        'Permisos según el puesto',
        'Entregas por etapas para probar',
      ],
    },
  ],
  systems: [
    {
      ideal: 'Reemplazar una hoja de cálculo compartida',
      includes: [
        'Acceso con usuario y contraseña',
        'Base de datos con búsqueda y filtros',
        'Panel sencillo de seguimiento',
      ],
    },
    {
      ideal: 'Despachos, talleres y servicios por solicitud',
      includes: [
        'Consulta del estado de cada solicitud',
        'Descarga de documentos',
        'Panel para que tu equipo actualice la información',
      ],
    },
    {
      ideal: 'Equipos de ventas y atención a clientes',
      includes: [
        'Historial y responsable de cada cliente',
        'Etapas según tu forma de vender',
        'Permisos por puesto',
        'Reportes para dirección',
      ],
    },
    {
      ideal: 'Vender tu propia herramienta a otras empresas',
      includes: [
        'Datos separados por empresa',
        'Usuarios e invitaciones',
        'Administración de planes',
        'Panel para operar la plataforma',
      ],
    },
    {
      ideal: 'Operaciones con compras, inventario y varias áreas',
      includes: [
        'Diagnóstico del proceso actual',
        'Módulos de compras, inventario y operación',
        'Permisos por área',
        'Cada etapa se prueba antes de la siguiente',
      ],
    },
    {
      ideal:
        'Apps con pantallas listas o que comparten datos con otras empresas',
      includes: [
        'Base de datos y permisos de acceso',
        'API documentada para tu app o tus socios',
        'Pruebas de cada operación',
      ],
    },
  ],
  support: [
    {
      ideal: 'Equipos que capturan lo mismo en dos lugares',
      includes: [
        'Conexión entre dos herramientas',
        'Pruebas con casos reales',
        'Registro de errores para revisarlos',
      ],
    },
    {
      ideal: 'Negocios que van a cambiar de sistema',
      includes: [
        'Prueba con una muestra',
        'Limpieza de datos según lo acordado',
        'Comprobación de registros al terminar',
      ],
    },
    {
      ideal: 'Sitios y sistemas en uso, también de otros desarrolladores',
      includes: [
        'Revisión y actualizaciones',
        'Atención de fallas',
        'Cambios menores de contenido',
      ],
    },
  ],
};

const en: Record<Category, Offer[]> = {
  web: [
    {
      ideal: 'Presenting a business, a service or an event',
      time: '1 to 2 weeks',
      includes: ['Form or WhatsApp button', ...webBase.en],
    },
    {
      ideal: 'Professionals, clinics and local businesses',
      time: '2 to 4 weeks',
      includes: [
        'Home, services, about and contact',
        'Form and WhatsApp button',
        ...webBase.en,
      ],
    },
    {
      ideal: 'Businesses that publish or update monthly',
      time: '4 to 6 weeks',
      includes: [
        'Editor for copy, photos and articles',
        'Training to use it',
        ...webBase.en,
      ],
    },
    {
      ideal: 'Companies with several departments or branches',
      time: '5 to 8 weeks',
      includes: [
        'Navigation based on your departments',
        'Forms that reach the right team',
        ...webBase.en,
      ],
    },
    {
      ideal: 'Slow, outdated or hard-to-use sites',
      time: '3 to 5 weeks',
      includes: [
        'Review of what is worth keeping',
        'New navigation and mobile design',
        'Redirects for any address that changes',
      ],
    },
  ],
  mobile: [
    {
      ideal: 'Testing an idea before investing more',
      includes: [
        'Prototype to approve before coding',
        'Test versions on your phone',
        'List of improvements for the next phase',
      ],
    },
    {
      ideal: 'Customers on both iPhone and Android',
      includes: [
        'Custom design',
        'A single codebase to maintain',
        'Testing on both systems',
      ],
    },
    {
      ideal: 'Orders, bookings or field teams',
      includes: [
        'Database and user accounts',
        'Dashboard to manage users and content',
        'Permissions by role',
        'Phased deliveries to test',
      ],
    },
  ],
  systems: [
    {
      ideal: 'Replacing a shared spreadsheet',
      includes: [
        'Sign-in with username and password',
        'Database with search and filters',
        'Simple tracking dashboard',
      ],
    },
    {
      ideal: 'Firms, workshops and request-based services',
      includes: [
        'Status of every request',
        'Document downloads',
        'Dashboard for your team to update information',
      ],
    },
    {
      ideal: 'Sales and customer service teams',
      includes: [
        'History and owner for every customer',
        'Stages that match how you sell',
        'Permissions by role',
        'Management reports',
      ],
    },
    {
      ideal: 'Selling your own tool to other companies',
      includes: [
        'Separate data for each company',
        'Users and invitations',
        'Plan management',
        'Dashboard to run the platform',
      ],
    },
    {
      ideal: 'Operations with purchasing, inventory and several teams',
      includes: [
        'Assessment of the current process',
        'Purchasing, inventory and operations modules',
        'Permissions by department',
        'Each phase is tested before the next',
      ],
    },
    {
      ideal:
        'Apps with finished screens, or that share data with other companies',
      includes: [
        'Database and access permissions',
        'Documented API for your app or partners',
        'Tests for every operation',
      ],
    },
  ],
  support: [
    {
      ideal: 'Teams that enter the same data in two places',
      includes: [
        'Connection between two tools',
        'Testing with real cases',
        'Error log for review',
      ],
    },
    {
      ideal: 'Businesses about to change systems',
      includes: [
        'Trial run with a sample',
        'Data cleanup as agreed',
        'Record check at the end',
      ],
    },
    {
      ideal: 'Sites and systems in use, including those built by others',
      includes: [
        'Review and updates',
        'Fault handling',
        'Minor content changes',
      ],
    },
  ],
};

export function offers(locale: Locale, id: Category) {
  const details = (locale === 'es' ? es : en)[id];
  const { items } = catalog(locale).find((service) => service.id === id)!;
  if (details.length !== items.length)
    throw new Error(`Every ${id} option needs its offer details (${locale})`);
  return items.map((item, i) => ({ ...item, ...details[i] }));
}
