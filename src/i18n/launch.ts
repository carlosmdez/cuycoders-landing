import { money } from './catalog';
import { hosting } from './hosting';
import type { Locale } from './content';

/** Offer for people who built an app with AI tools and need it in production. */
export function launch(locale: Locale) {
  const es = locale === 'es';
  const tr = (a: string, b: string) => (es ? a : b);
  return {
    service: tr('Publicar una app creada con IA', 'Launch an AI-built app'),
    title: tr(
      'Publica la app que creaste con IA',
      'Launch the app you built with AI',
    ),
    summary: tr(
      'Cambia el enlace de vista previa por tu propio dominio. Antes revisamos accesos, claves y base de datos, y te decimos qué conviene corregir. Trabajamos con apps de Lovable, Bolt, Cursor, Replit, v0 y Claude Code.',
      'Replace the preview link with your own domain. First we review access, keys and the database, and tell you what to fix. We work with apps from Lovable, Bolt, Cursor, Replit, v0 and Claude Code.',
    ),
    packages: [
      {
        id: 'revision',
        name: tr('Revisión', 'Review'),
        price: 3500,
        detail: tr(
          'Un diagnóstico para saber qué le falta a tu app antes de publicarla.',
          'A diagnosis of what your app needs before it goes live.',
        ),
        features: [
          tr(
            'Plazo estimado: 3 a 5 días hábiles',
            'Estimated time: 3 to 5 business days',
          ),
          tr(
            'Revisión de accesos, claves y base de datos',
            'Access, secrets and database review',
          ),
          tr(
            'Informe con las fallas por orden de urgencia',
            'A report of issues ranked by urgency',
          ),
          tr(
            'Presupuesto cerrado para publicarla',
            'A fixed quote to launch it',
          ),
          tr(
            'Se descuenta si publicas con nosotros',
            'Credited if you launch with us',
          ),
        ],
      },
      {
        id: 'publicacion',
        name: tr('Publicación', 'Launch'),
        price: 7500,
        from: true,
        detail: tr(
          'Tu app en línea, con tu dominio y su propia base de datos.',
          'Your app online, with your domain and its own database.',
        ),
        features: [
          tr('Plazo estimado: 1 a 2 semanas', 'Estimated time: 1 to 2 weeks'),
          tr('Incluye la Revisión', 'Review included'),
          tr(
            'Servidor y base de datos configurados',
            'Server and database setup',
          ),
          tr('Tu dominio con HTTPS', 'Your domain with HTTPS'),
          tr(
            'Publicación automática desde GitHub',
            'Automatic deploys from GitHub',
          ),
        ],
      },
      {
        id: 'produccion',
        name: tr('Empresarial', 'Business'),
        price: 19000,
        from: true,
        detail: tr(
          'Para apps que cobran, guardan datos de clientes o sostienen tu operación.',
          'For apps that take payments, store customer data or run your operations.',
        ),
        features: [
          tr('Plazo estimado: 2 a 4 semanas', 'Estimated time: 2 to 4 weeks'),
          tr('Incluye la Publicación', 'Launch included'),
          tr('Corrección de permisos y accesos', 'Permission and access fixes'),
          tr(
            'Pruebas de registro, pagos y correos',
            'Sign-up, payment and email testing',
          ),
          tr('Respaldos automáticos configurados', 'Automated backups set up'),
        ],
      },
    ].map((item) => ({ ...item, amount: money(item.price) })),
    checks: [
      [
        tr('Claves expuestas', 'Exposed keys'),
        tr(
          'Cualquiera puede copiar una clave que quedó en el código del navegador y generar cargos en tu cuenta. Las localizamos y te indicamos cuáles reemplazar.',
          'Anyone can copy a key left in browser code and run up charges on your account. We find them and tell you which to replace.',
        ),
      ],
      [
        tr('Permisos de cada usuario', 'User permissions'),
        tr(
          'A veces basta con cambiar un número en la dirección para ver los datos de otra persona. Probamos si eso ocurre en tu app.',
          'Sometimes changing a number in the URL is enough to see someone else’s data. We test whether that happens in your app.',
        ),
      ],
      [
        tr('Base de datos', 'Database'),
        tr(
          'Revisamos dónde se guardan tus datos, si tienen respaldo y qué hace falta para pasarlos a PostgreSQL.',
          'We check where your data lives, whether it’s backed up and what it takes to move it to PostgreSQL.',
        ),
      ],
      [
        tr('Funciona fuera de tu computadora', 'Works beyond your computer'),
        tr(
          'Buscamos direcciones locales, variables faltantes y pagos en modo de prueba, que suelen fallar justo al publicar.',
          'We look for local addresses, missing variables and payments in test mode, which tend to fail right at launch.',
        ),
      ],
    ],
    steps: [
      [
        tr('Conocemos tu app', 'Tell us about your app'),
        tr(
          'Indícanos con qué herramienta la creaste, qué hace y quién la usará.',
          'Tell us what you used, what the app does and who will use it.',
        ),
      ],
      [
        tr('La revisamos', 'We review it'),
        tr(
          'Analizamos el código con acceso de solo lectura y te entregamos una lista de correcciones con su costo.',
          'With read-only access to the code, we give you a priced list of what’s missing.',
        ),
      ],
      [
        tr('La publicamos', 'We launch it'),
        tr(
          'Configuramos servidor, base de datos y dominio. Puedes probarla antes de su lanzamiento.',
          'We set up the server, database and domain. You try it before it opens to the public.',
        ),
      ],
      [
        tr('La mantenemos', 'We maintain it'),
        tr(
          'Con un plan de alojamiento mensual, la mantenemos en línea mientras sigues mejorándola.',
          'With a monthly hosting plan, we keep it online while you keep improving it.',
        ),
      ],
    ],
    faq: [
      [
        tr(
          '¿Puedo seguir haciendo cambios con IA?',
          'Can I keep making changes with AI?',
        ),
        tr(
          'Sí. Conectamos tu repositorio de GitHub para que cada cambio que apruebes se publique. Si se presenta un error, restauramos la versión anterior.',
          'Yes. We connect your GitHub repository so every change you approve goes live. If something breaks, we roll back to the previous version.',
        ),
      ],
      [
        tr('¿El código sigue siendo mío?', 'Do I still own the code?'),
        tr(
          'Sí. El código, el dominio y las cuentas quedan a tu nombre. Si decides cambiar de servidor, te entregamos una copia de tu base de datos.',
          'Yes. The code, domain and accounts stay in your name. If you ever move to another server, we hand over a copy of your database.',
        ),
      ],
      [
        tr(
          '¿Qué sucede si mi app debe desarrollarse de nuevo?',
          'What if my app needs a rebuild?',
        ),
        tr(
          'Te lo informamos en la revisión, con los motivos y las opciones. Tú decides si corregimos una parte, la desarrollamos de nuevo o conservas solo el informe.',
          'We tell you in the review, with reasons and options. You decide whether we fix part of it, rebuild it or simply hand you the report.',
        ),
      ],
      [
        tr(
          '¿Cuánto pago al mes después de publicar?',
          'What do I pay each month after launch?',
        ),
        tr(
          `El alojamiento administrado empieza en ${hosting(locale).plans[0].amount} MXN al mes con impuestos incluidos. El dominio y servicios externos como el envío de correos se pagan aparte.`,
          `Managed hosting starts at ${hosting(locale).plans[0].amount} MXN per month including taxes. Domains and external services such as email delivery cost extra.`,
        ),
      ],
      [
        tr(
          '¿También publican apps para celular?',
          'Do you publish mobile apps too?',
        ),
        tr(
          'Sí, pero el envío a App Store y Google Play se cotiza aparte porque cada tienda revisa la app y requiere su propia cuenta de desarrollador.',
          'Yes, but App Store and Google Play submissions are quoted separately because each store reviews the app and requires its own developer account.',
        ),
      ],
    ],
  };
}
