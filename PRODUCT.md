# Product

<!-- impeccable:product-schema 1 -->

Registro de producto del portfolio profesional de Airam Linares (skill `impeccable`). Encabezados `##`
en inglés por el esquema de la herramienta; contenido en español. Confirmado con el propietario el
2026-12-16 (objetivo, idiomas y trato del trabajo de empresa); el resto sale de los repositorios de
sus proyectos. Lo marcado **Pendiente** no se inventa: se deja hueco hasta que él lo dé.

## Platform

web

## Stack

Astro 7 (ya creado desde la plantilla minimal), sitio estático, sin framework de UI. Rutas
bilingües `/es/` y `/en/` con el i18n de Astro. Despliegue: **Pendiente** (cualquier hosting
estático sirve).

## Users

- **Principal: quien contrata para un puesto full-stack .NET + móvil.** Reclutador técnico o
  responsable de selección que llega desde LinkedIn, un CV o una candidatura. Lo abre en escritorio,
  le dedica uno o dos minutos y necesita saber: qué perfil es, con qué stack trabaja, si ha llevado
  cosas a producción y cómo contactar.
- **Segundo lector: el tech lead o CTO que entrevista.** Entra en los casos para ver criterio:
  qué problema había, qué decidió y por qué, qué salió. Mira GitHub si hay enlace.
- **Mercados:** España y remoto en Europa. Por eso el sitio va en español e inglés con paridad.

## Product Purpose

Que Airam consiga entrevistas para puestos full-stack .NET + móvil mejores que el actual, mostrando
que construye y mantiene sistemas de negocio reales, no ejercicios. Éxito: quien llega entiende en
segundos el perfil, encuentra pruebas concretas en un clic y tiene el contacto siempre a mano.

## Positioning

- **Sistemas de negocio en producción, con dinero de verdad pasando por ellos:** facturación
  electrónica ante la administración tributaria (SUNAT, Perú), pasarela de pagos con conciliación,
  mensajería de WhatsApp Business, multiempresa. No son clones de tutorial.
- **Toda la cadena .NET + móvil:** Blazor Server, .NET MAUI Blazor Hybrid, ASP.NET Core Web API con
  EF Core y MySQL; Expo / React Native con TypeScript; y modernización de un ERP heredado en
  VB.NET Web Forms sin reescribirlo.
- **Productos propios llevados de punta a punta:** RecetIA (backend en producción, app Android en
  prueba interna) y Gastia (análisis de gasto). En ambos la IA va con barandillas: las cifras y las
  restricciones las verifica el código, la IA redacta o clasifica.

## Operating Context

- El visitante llega con poco tiempo y una pregunta: «¿encaja con el puesto?». Lo escanea, entra en
  uno o dos casos y busca el contacto o el CV.
- La empresa donde trabaja, **ControlNet**, se nombra en la trayectoria y en el CV (decisión del
  usuario, 2026-12-16). Los casos de trabajo de empresa siguen con el **cliente anonimizado**:
  sector, problema, stack y su papel. Sin nombre del cliente, sin cifras internas, sin capturas y
  sin detalles de fallos o vulnerabilidades del producto.
- Proyectos propios: se pueden nombrar y enlazar (repos privados: se describen, no se enlazan).

## Capabilities and Constraints

- Contenido de proyectos confirmado en los repos (2026-12):
  - **Plataforma de gestión para un operador de telecomunicaciones (ISP) en Perú** (empresa,
    anonimizado): Blazor Server .NET 8, multiempresa, EF Core + MySQL, MudBlazor; facturación
    electrónica SUNAT vía proveedor, links de pago e IPN, recordatorios por WhatsApp Business,
    consultas a buró de crédito, centralita Asterisk, comisiones, stock por número de serie,
    detección de fraude por dirección, registro de actividad, tareas programadas.
  - **App de técnicos de campo** (empresa, anonimizado): .NET MAUI Blazor Hybrid, Android: averías,
    ventas, cobertura, clientes, notificaciones.
  - **Modernización de un ERP web heredado** (empresa, anonimizado): VB.NET Web Forms + DevExpress;
    nuevo estilo de interfaz página a página, con traducciones, sin reescritura.
  - **RecetIA**: ASP.NET Core 9 / C# 13, EF Core 9 + MySQL, Identity + JWT; Expo 54, React Native,
    TypeScript, TanStack Query; IA de texto con proveedor configurable e imágenes generadas;
    RevenueCat, Sentry, Railway. Web pública: recetiapp.com.
  - **Gastia** (repo «analizador-bancario»): Fastify 5, TypeScript, Zod, Drizzle + Postgres, Vitest;
    Expo con TypeScript. Importa extractos, categoriza, detecta recurrencias y calcula el análisis
    en código; la IA redacta y su texto pasa un validador numérico.
- Datos personales confirmados (2026-12-16, de su CV): Jerez de la Frontera; correo personal y
  LinkedIn; trayectoria (full-stack .NET desde oct. 2024, prácticas full-stack mar.–jun. 2024 en la
  misma empresa, prácticas web en Appcincking mar.–jun. 2023); CFGS DAM (2023–2024) y DAW
  (2021–2023); español nativo, inglés B1. La empresa (ControlNet) se nombra en la trayectoria.
- CV general en PDF (ES/EN) generado desde los mismos datos (`/es/cv/`, `npm run cv`); el CV
  adaptado a una empresa que dio el usuario no se publica.
- **Pendiente** (no inventar): foto. El teléfono no se publica.
- Nunca usar el correo de empresa como contacto.

## Brand Commitments

- Que no parezca una plantilla ni «hecho con IA» (lo pidió expresamente en RecetIA y en Gastia:
  rechaza pantallas genéricas, tarjetas idénticas y sin jerarquía).
- Tono: directo, concreto, sin humo ni superlativos. Español de España; inglés natural.

## Evidence on Hand

- GitHub: `github.com/AiramLinaresDev` (públicos: recetia-legal, historias-ia, RecipeTool,
  ApiUsersRecipeTool; RecetIA y Gastia son privados).
- Marcas reales: icono de RecetIA (`RecetIA/frontend/recetia_front/assets/icon.png`), símbolo de
  Gastia (`analizador-bancario/app/assets/marca/*.svg`).
- No hay capturas de las apps, ni testimonios, ni métricas públicas. No se fabrican.

## Product Principles

1. **Prueba, no adjetivos.** Cada afirmación del perfil apunta a un caso concreto: problema, decisión,
   resultado.
2. **Confidencialidad por defecto.** El trabajo de empresa se cuenta por su problema y su técnica,
   nunca por quién es el cliente ni qué falló.
3. **Dos velocidades.** Treinta segundos para el reclutador; profundidad para el tech lead, sin que
   una estorbe a la otra.
4. **Estado honesto.** Se dice qué está en producción, qué en prueba y qué es un prototipo.
5. **Paridad ES/EN.** Ninguna sección existe solo en un idioma.

## Accessibility & Inclusion

WCAG 2.2 AA como mínimo (adoptado por defecto, sin requisito específico del propietario):
contraste 4,5:1, navegación por teclado, foco visible, movimiento reducido respetado, `lang`
correcto por idioma.
