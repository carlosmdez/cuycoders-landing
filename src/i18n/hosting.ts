import { money } from './catalog';
import type { Locale } from './content';

export function hosting(locale: Locale) {
  const es = locale === 'es';
  const tr = (a: string, b: string) => (es ? a : b);
  const capacity = (gb: number, traffic: number) => [
    tr(`${gb} GB de base de datos`, `${gb} GB database`),
    tr(`${traffic} GB de tráfico al mes`, `${traffic} GB monthly traffic`),
  ];
  const plans = [
    {
      id: 'inicial',
      name: tr('Inicial', 'Starter'),
      price: 690,
      use: tr(
        'Para publicar un primer proyecto o una herramienta interna.',
        'For a first project or an internal tool.',
      ),
      features: [
        tr('Mantenimiento del servidor', 'Server maintenance'),
        ...capacity(1, 20),
      ],
      excluded: tr(
        'Cambios al código por cotización',
        'Code changes quoted separately',
      ),
    },
    {
      id: 'plus',
      name: 'Plus',
      price: 1490,
      use: tr(
        'Para una app en uso que necesita correcciones de vez en cuando.',
        'For an app in use that needs occasional fixes.',
      ),
      features: [
        tr(
          '1 hora al mes para ajustes en tu app',
          '1 hour of app changes per month',
        ),
        tr('Mantenimiento del servidor', 'Server maintenance'),
        ...capacity(3, 50),
      ],
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 2990,
      use: tr(
        'Para una app que recibe más usuarios y cambia cada mes.',
        'For an app with more users that changes every month.',
      ),
      features: [
        tr(
          '3 horas al mes para ajustes en tu app',
          '3 hours of app changes per month',
        ),
        tr('Mantenimiento del servidor', 'Server maintenance'),
        ...capacity(5, 100),
      ],
    },
    {
      id: 'empresarial',
      name: tr('Empresarial', 'Enterprise'),
      price: 5900,
      from: true,
      use: tr(
        'Para operaciones que requieren su propio servidor.',
        'For operations that need their own server.',
      ),
      features: [
        tr('Servidor virtual exclusivo', 'Private virtual server'),
        tr('Horas de ajustes a la medida', 'Custom hours for app changes'),
        tr('Mantenimiento del servidor', 'Server maintenance'),
        tr('Capacidad a la medida', 'Custom capacity'),
      ],
    },
  ].map((plan) => {
    const annual = plan.price * 10;
    return {
      ...plan,
      amount: money(plan.price),
      yearly: {
        price: annual,
        amount: money(annual),
        equivalent: money(Math.round((annual * 100) / 12) / 100),
        savings: money(plan.price * 12 - annual),
      },
    };
  });
  return {
    plans,
    terms: tr('Condiciones de alojamiento', 'Hosting terms'),
    path: `/${locale}/hosting/`,
    service: tr('Alojamiento', 'Hosting'),
  };
}
