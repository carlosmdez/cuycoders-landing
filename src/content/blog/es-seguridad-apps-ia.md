---
title: 'Qué tan seguras son las apps creadas con IA'
description: 'Qué encontraron tres investigaciones recientes y cinco pruebas que puedes hacer en tu propia app antes de recibir usuarios.'
locale: es
translationKey: ai-app-security
published: 2026-12-22
category: 'Inteligencia artificial'
readTime: 4
takeaways:
  - 'Una app puede funcionar bien y dejar datos a la vista.'
  - 'Con dos cuentas de prueba puedes detectar una de las fallas más serias.'
  - 'Si aparece una clave secreta, reemplázala. Borrarla no basta.'
---

Una app creada con IA puede verse terminada y tener la base de datos abierta. Quien la usa no nota nada, porque las pantallas funcionan. Estas investigaciones muestran con qué frecuencia ocurre y qué puedes revisar en la tuya.

## Lo que se ha encontrado

<div class="stats">
<p><b>45 %</b> de las muestras de código no pasó las pruebas de Veracode</p>
<p><b>400+</b> claves expuestas en el estudio de Escape</p>
<p><b>175</b> casos de datos personales visibles en ese mismo estudio</p>
</div>

**Casi la mitad del código evaluado tenía fallas.** Veracode probó más de 100 modelos de IA en 2025 y reportó que [el 45 % de las muestras no pasó las pruebas de seguridad](https://www.veracode.com/blog/genai-code-security-report/). También observó que los modelos más nuevos escribían código que funcionaba mejor, pero no más seguro.

**Hay claves y datos personales a la vista.** Escape analizó cerca de 1,400 apps públicas creadas con estas herramientas. Encontró [más de 400 claves expuestas y 175 casos de datos personales](https://escape.tech/blog/methodology-how-we-discovered-vulnerabilities-apps-built-with-vibe-coding/).

**Puede sucederle a un proyecto popular.** En febrero de 2026, Wiz publicó el caso de Moltbook, una red social cuyo fundador contó que no escribió ninguna línea de código. Su base de datos [dejaba ver 35,000 correos y 1.5 millones de claves](https://www.wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys). El equipo la corrigió pocas horas después del aviso.

Veracode y Escape venden productos de seguridad, así que toma sus cifras como una señal y no como una medida de tu app. Lo que sí puedes hacer es probarla.

## Cinco pruebas para tu app

Hazlas solo en tu propia app y con cuentas de prueba.

| Prueba       | Qué hacer                                                    | Resultado correcto           |
| ------------ | ------------------------------------------------------------ | ---------------------------- |
| Dos usuarios | Guarda algo con uno y búscalo con el otro                    | No aparece                   |
| Dirección    | Cambia `/pedidos/15` por `/pedidos/14`                       | Acceso negado si no es tuyo  |
| Sin sesión   | Cierra sesión y abre un enlace interno                       | Te lleva al inicio de sesión |
| Claves       | Busca `secret` o `service_role` en los archivos de la página | Ninguna clave secreta        |
| Respaldos    | Pregunta cuándo se restauró uno                              | Hay una fecha reciente       |

> ¿Encontraste una clave en tu página? Consulta la documentación del proveedor para identificar su tipo. Por ejemplo, [Supabase distingue entre claves públicas y secretas](https://supabase.com/docs/guides/getting-started/api-keys). Las secretas deben permanecer en el servidor.

## Si algo falla

<ol class="flow">
<li><b>1. Reemplaza</b> Cambia toda clave secreta que haya quedado visible</li>
<li><b>2. Corrige</b> Ajusta los permisos en la base de datos y en la pantalla</li>
<li><b>3. Repite</b> Haz otra vez las cinco pruebas</li>
</ol>

Puedes pedirle a la misma herramienta de IA que lo arregle. Repite las pruebas de todos modos, porque una corrección puede abrir otro problema.

Si tu app cobra o guarda datos de otras personas, conviene que alguien más la revise. En Cuy Coders hacemos [una revisión con informe y presupuesto](/es/publicar-app-ia/) antes de publicar. También puedes leer [cómo publicar tu app paso a paso](/es/blog/es-publicar-app-ia/).
