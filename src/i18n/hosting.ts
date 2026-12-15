import type { Locale } from './content';

export function hosting(locale: Locale) {
  const es = locale === 'es';
  const plans = [
    {
      name: es ? 'Inicial' : 'Starter',
      price: 300,
      gb: 1,
      traffic: 20,
      use: es
        ? 'Sitios y herramientas internas'
        : 'Websites and internal tools',
    },
    {
      name: 'Plus',
      price: 500,
      gb: 3,
      traffic: 50,
      use: es
        ? 'Portales de clientes y reservas'
        : 'Customer portals and bookings',
    },
    {
      name: 'Pro',
      price: 800,
      gb: 5,
      traffic: 100,
      use: es
        ? 'Aplicaciones con mayor tráfico'
        : 'Higher-traffic applications',
    },
    {
      name: es ? 'Empresarial' : 'Enterprise',
      price: 1500,
      use: es
        ? 'Capacidad a medida y opción de VPS exclusivo'
        : 'Custom capacity and optional private VPS',
    },
  ].map((plan) => ({
    ...plan,
    amount: '$' + plan.price.toLocaleString('en-US'),
  }));
  return {
    plans,
    terms: es ? 'Condiciones de alojamiento' : 'Hosting terms',
    path: `/${locale}/hosting/`,
    service: es ? 'Alojamiento' : 'Hosting',
  };
}
