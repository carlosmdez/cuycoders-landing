---
title: 'Qué tan seguras son las apps creadas con IA'
description: 'Qué encontraron tres investigaciones recientes y cinco pruebas que puedes hacer en tu propia app antes de recibir usuarios.'
locale: es
translationKey: ai-app-security
published: 2026-12-22
category: 'Inteligencia artificial'
readTime: 4
---

Una app creada con IA puede verse terminada y tener la base de datos abierta. Quien la usa no nota nada, porque las pantallas funcionan. Estas investigaciones muestran con qué frecuencia ocurre y qué puedes revisar en la tuya.

## Lo que se ha encontrado

**Casi la mitad del código evaluado tenía fallas.** Veracode probó más de 100 modelos de IA en 2025 y reportó que [el 45 % de las muestras no pasó las pruebas de seguridad](https://www.veracode.com/blog/genai-code-security-report/). También observó que los modelos más nuevos escribían código que funcionaba mejor, pero no más seguro.

**Hay claves y datos personales a la vista.** Escape analizó cerca de 1,400 apps públicas creadas con estas herramientas. Encontró [más de 400 claves expuestas y 175 casos de datos personales](https://escape.tech/blog/methodology-how-we-discovered-vulnerabilities-apps-built-with-vibe-coding/).

**Puede sucederle a un proyecto popular.** En febrero de 2026, Wiz publicó el caso de Moltbook, una red social cuyo fundador contó que no escribió ninguna línea de código. Su base de datos [dejaba ver 35,000 correos y 1.5 millones de claves](https://www.wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys). El equipo la corrigió pocas horas después del aviso.

Veracode y Escape venden productos de seguridad, así que toma sus cifras como una señal y no como una medida de tu app. Lo que sí puedes hacer es probarla.

## Cinco pruebas para tu app

Hazlas solo en tu propia app y con cuentas de prueba.

1. **Crea dos usuarios.** Guarda algo con el primero y busca esa información con el segundo. No debería aparecer.
2. **Cambia el número en la dirección.** Si ves algo como `/pedidos/15`, prueba con `/pedidos/14`. Debería negarte el acceso si no es tuyo.
3. **Cierra la sesión y abre un enlace interno.** Debería llevarte al inicio de sesión.
4. **Busca claves en el navegador.** Abre las herramientas de desarrollador y busca palabras como `secret` o `service_role` en los archivos de la página. Algunas claves son públicas por diseño, pero las secretas nunca deben estar ahí.
5. **Pregunta por los respaldos.** Averigua dónde se guardan y cuándo se restauró uno por última vez.

## Si algo falla

Primero reemplaza cualquier clave secreta que haya quedado visible. Borrarla del código no basta, porque alguien pudo copiarla. Después corrige los permisos en la base de datos, además de los de la pantalla.

Puedes pedirle a la misma herramienta de IA que lo arregle. Repite después las cinco pruebas, porque una corrección puede abrir otro problema.

Si tu app cobra o guarda datos de otras personas, conviene que alguien más la revise. En Cuy Coders hacemos [una revisión con informe y presupuesto](/es/publicar-app-ia/) antes de publicar. También puedes leer [cómo publicar tu app paso a paso](/es/blog/es-publicar-app-ia/).
