import type { Locale } from './content';

/** Days after delivery in which we fix faults in what we built, at no cost. */
export const supportDays = 30;

/** Commitments that apply to every project we develop. */
export function commitments(locale: Locale) {
  const es = locale === 'es';
  return {
    title: es
      ? 'Incluido en cada proyecto que desarrollamos'
      : 'Included in every project we develop',
    items: es
      ? [
          [
            'El código es tuyo',
            'Al liquidar el proyecto recibes el código fuente y los accesos.',
          ],
          [
            `${supportDays} días de soporte`,
            'Si falla algo de lo que entregamos, lo corregimos sin costo.',
          ],
          [
            'Seguridad desde el diseño',
            'Aplicamos buenas prácticas para prevenir vulnerabilidades.',
          ],
        ]
      : [
          [
            'The code is yours',
            'Once the project is paid in full, you receive the source code and access.',
          ],
          [
            `${supportDays} days of support`,
            'If something we delivered fails, we fix it at no cost.',
          ],
          [
            'Security by design',
            'We follow good practices to prevent vulnerabilities.',
          ],
        ],
    faq: (es
      ? [
          [
            '¿El código será mío?',
            'Sí. Al liquidar el proyecto, el código que desarrollamos para ti es de tu propiedad y puedes continuar con nosotros o con otro equipo. Las bibliotecas y servicios de terceros conservan su propia licencia.',
          ],
          [
            `¿Qué cubren los ${supportDays} días de soporte?`,
            'La corrección de fallas en lo que entregamos, a partir de la fecha de entrega. Las funciones nuevas y los cambios de alcance se cotizan aparte.',
          ],
        ]
      : [
          [
            'Will I own the code?',
            'Yes. Once the project is paid in full, the code we develop for you is your property, and you can continue with us or with another team. Third-party libraries and services keep their own licenses.',
          ],
          [
            `What do the ${supportDays} days of support cover?`,
            'Fixing faults in what we delivered, counted from the delivery date. New features and scope changes are quoted separately.',
          ],
        ]) as [string, string][],
  };
}
