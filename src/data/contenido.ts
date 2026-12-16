// Todo el contenido del portfolio en un solo sitio, en español e inglés.
// Reglas: la empresa (ControlNet) se nombra en la trayectoria; en los casos, el cliente va anonimizado
// (sin nombre, cifras internas, capturas ni fallos);
// lo que no está confirmado se deja vacío: en desarrollo se ve como campo en blanco y en
// producción no se muestra.

export type Idioma = 'es' | 'en';
export const idiomas: Idioma[] = ['es', 'en'];

type Texto = Record<Idioma, string>;
type Lista = Record<Idioma, string[]>;

export const perfil = {
	nombre: 'Airam Linares',
	githubUsuario: 'AiramLinaresDev',
	github: 'https://github.com/AiramLinaresDev',
	/** Correo personal (nunca el de la empresa). */
	email: 'airamlinaresdev@gmail.com',
	linkedin: 'https://www.linkedin.com/in/airam-linares-b38839261',
	ubicacion: { es: 'Jerez de la Frontera, España', en: 'Jerez de la Frontera, Spain' } as Texto,
	/** CV general en PDF, generado desde /es/cv/ y /en/cv/ con `npm run cv`. */
	cv: { es: '/cv/airam-linares-cv-es.pdf', en: '/cv/airam-linares-cv-en.pdf' } as Texto,
};

export type Estado = 'produccion' | 'curso' | 'desarrollo';

export interface Concepto {
	ref: string;
	origen: 'empresa' | 'propio';
	estado: Estado;
	/** Matiz del estado cuando no es uniforme. */
	estadoNota?: Texto;
	/** Estado en una línea, para el CV. */
	estadoCv?: Texto;
	titulo: Texto;
	resumen: Texto;
	stack: string[];
	enlace?: { url: string; texto: string };
	contexto: Texto;
	hago: Lista;
	decisiones: Lista;
}

export const conceptos: Concepto[] = [
	{
		ref: 'ISP-01',
		origen: 'empresa',
		estado: 'produccion',
		titulo: {
			es: 'Plataforma de gestión para un operador de internet',
			en: 'Management platform for an internet service provider',
		},
		resumen: {
			es: 'Ventas, instalaciones, facturación electrónica, cobros, morosidad, stock y comisiones en una sola aplicación web multiempresa, para un operador en Perú.',
			en: 'Sales, installations, e-invoicing, payments, collections, stock and commissions in one multi-company web application, for an operator in Peru.',
		},
		stack: ['Blazor Server', '.NET 8', 'EF Core', 'MySQL', 'MudBlazor', 'SignalR'],
		contexto: {
			es: 'El negocio entero pasa por aquí: lo que vende un comercial acaba en una factura electrónica válida ante SUNAT y en un cobro conciliado.',
			en: 'The whole business runs through it: what a sales rep sells ends up as an e-invoice accepted by SUNAT, Peru’s tax authority, and as a reconciled payment.',
		},
		hago: {
			es: [
				'Módulos de ventas, cobros, inventario, permisos de acceso y morosidad; lideré la implementación del de morosidad, que da seguimiento a los saldos pendientes.',
				'Integraciones con terceros: facturación electrónica a través de un proveedor autorizado, links de pago con aviso de cobro (IPN), plantillas de WhatsApp Business, Google Maps, buró de crédito y centralita Asterisk.',
				'Procesos automáticos: la facturación de cada ciclo, los recordatorios de pago, los pagos parciales y los links de pago.',
				'Reglas con dinero en juego: previsión de ventas, comisiones y su descuento cuando hay baja, notas de crédito, devoluciones al almacén y stock por número de serie.',
				'Detección de fraude por dirección, registro de actividad de los usuarios, optimización de consultas y auditorías de datos en SQL antes de corregir nada.',
			],
			en: [
				'Sales, payments, inventory, access-permission and collections modules; I led the collections module, which tracks outstanding balances.',
				'Third-party integrations: e-invoicing through an authorised provider, payment links with payment notifications (IPN), WhatsApp Business templates, Google Maps, a credit bureau and an Asterisk PBX.',
				'Automated processes: each billing cycle, payment reminders, partial payments and payment links.',
				'Rules with money at stake: sales forecasting, commissions and their clawback on cancellation, credit notes, returns to the warehouse and serial-number stock.',
				'Address-based fraud checks, a user activity log, query optimisation and SQL data audits before fixing anything.',
			],
		},
		decisiones: {
			es: [
				'Las fechas salen siempre de la zona horaria de cada empresa, nunca del reloj del servidor.',
				'El identificador del link de pago es la clave de conciliación: un link ya cobrado no se regenera jamás.',
				'Las migraciones se generan en código y se aplican solo después de revisarlas; producción no cambia en automático.',
			],
			en: [
				'Dates always come from each company’s time zone, never from the server clock.',
				'The payment link ID is the reconciliation key: a link that has been paid is never regenerated.',
				'Migrations are generated in code and applied only after review; production never changes automatically.',
			],
		},
	},
	{
		ref: 'APP-02',
		origen: 'empresa',
		estado: 'produccion',
		titulo: {
			es: 'App Android para técnicos de campo',
			en: 'Android app for field technicians',
		},
		resumen: {
			es: 'Los técnicos consultan clientes y cobertura, atienden averías y registran ventas desde el móvil, contra el mismo sistema que la plataforma web.',
			en: 'Technicians look up customers and coverage, handle faults and record sales from their phone, against the same system as the web platform.',
		},
		stack: ['.NET MAUI', 'Blazor Hybrid', 'MudBlazor', 'Android'],
		contexto: {
			es: 'Es la otra mitad de la plataforma: lo que pasa en la calle.',
			en: 'It is the platform’s other half: what happens out in the field.',
		},
		hago: {
			es: [
				'Pantallas de averías, clientes, cobertura, ventas, resúmenes y notificaciones.',
				'Los endpoints de la plataforma que consume la app.',
				'Compilación y firma de las versiones para Android.',
			],
			en: [
				'Screens for faults, customers, coverage, sales, summaries and notifications.',
				'The platform endpoints the app consumes.',
				'Building and signing the Android releases.',
			],
		},
		decisiones: {
			es: [
				'Blazor Hybrid: la app comparte lenguaje, componentes y forma de pensar con la plataforma web, así el mismo equipo mantiene las dos.',
				'Cada cambio de la app se prueba junto al cambio de la plataforma que necesita, en una rama de prueba conjunta, antes de subir ninguno.',
			],
			en: [
				'Blazor Hybrid: the app shares language, components and ways of thinking with the web platform, so the same team maintains both.',
				'Each app change is tested together with the platform change it needs, on a joint test branch, before either one ships.',
			],
		},
	},
	{
		ref: 'ERP-03',
		origen: 'empresa',
		estado: 'curso',
		titulo: {
			es: 'Modernización de un ERP web heredado',
			en: 'Modernising a legacy web ERP',
		},
		resumen: {
			es: 'Interfaz nueva, módulo a módulo, sobre un ERP en VB.NET Web Forms, sin reescribirlo y sin parar a quienes lo usan cada día.',
			en: 'A new interface, module by module, on a VB.NET Web Forms ERP, without rewriting it or stopping the people who use it every day.',
		},
		stack: ['VB.NET', 'ASP.NET Web Forms', 'DevExpress', 'CSS', 'Playwright'],
		contexto: {
			es: 'Un sistema grande y antiguo que funciona: el reto es cambiarle la cara sin romperle nada.',
			en: 'A large, old system that works: the challenge is giving it a new face without breaking anything.',
		},
		hago: {
			es: [
				'Paso módulos completos al estilo nuevo (punto de venta, CRM, RR. HH., configuración), incluidas las páginas y ventanas emergentes que abre cada uno.',
				'Saco los textos de la interfaz a claves de traducción.',
				'Recorro cada menú con Playwright antes de entregar, para cazar pantallas rotas.',
			],
			en: [
				'I move whole modules to the new style (point of sale, CRM, HR, settings), including the pages and pop-ups each one opens.',
				'I move interface text into translation keys.',
				'I walk every menu with Playwright before delivering, to catch broken screens.',
			],
		},
		decisiones: {
			es: [
				'El estilo se aplica al cargar la página con una hoja común: el marcado de negocio apenas cambia y el riesgo queda acotado.',
				'El compilador es de 2012: el código nuevo se escribe para él, no para la versión actual del lenguaje.',
			],
			en: [
				'The style is applied at page load through a shared stylesheet: business markup barely changes and the risk stays contained.',
				'The compiler dates from 2012: new code is written for it, not for today’s version of the language.',
			],
		},
	},
	{
		ref: 'REC-04',
		origen: 'propio',
		estado: 'produccion',
		estadoNota: {
			es: 'El backend. La app Android, en prueba interna.',
			en: 'The backend. The Android app is in internal testing.',
		},
		estadoCv: {
			es: 'Backend en producción · Android en prueba interna',
			en: 'Backend in production · Android in internal testing',
		},
		titulo: {
			es: 'RecetIA: el menú de la semana, resuelto',
			en: 'RecetIA: the week’s menu, sorted',
		},
		resumen: {
			es: 'App de recetas con IA: propone el menú semanal según alergias y dieta, lo convierte en lista de la compra y guía la cocina paso a paso.',
			en: 'An AI recipe app: plans the week’s meals around allergies and diet, turns the plan into a shopping list and guides the cooking step by step.',
		},
		stack: ['ASP.NET Core 9', 'EF Core 9', 'MySQL', 'Expo', 'React Native', 'TypeScript'],
		enlace: { url: 'https://recetiapp.com/', texto: 'recetiapp.com' },
		contexto: {
			es: 'Producto propio de punta a punta: producto, API REST, app móvil, despliegue en Railway, builds con EAS y textos legales.',
			en: 'My own product, end to end: product, REST API, mobile app, deployment on Railway, EAS builds and legal pages.',
		},
		hago: {
			es: [
				'Generación de recetas, chat con historial, planificador semanal y lista de la compra; una imagen generada para cada receta.',
				'Cuentas con email, Google y Apple; JWT con refresco; borrado de cuenta y consentimiento de analítica.',
				'Suscripción con RevenueCat y créditos mensuales; errores a Sentry.',
				'Pruebas con xUnit, Jest y flujos E2E en Maestro; CI en GitHub Actions.',
			],
			en: [
				'Recipe generation, chat with history, weekly planner and shopping list; a generated image for every recipe.',
				'Accounts with email, Google and Apple; JWT with refresh; account deletion and analytics consent.',
				'Subscriptions with RevenueCat and monthly credits; errors to Sentry.',
				'Tests with xUnit, Jest and Maestro E2E flows; CI on GitHub Actions.',
			],
		},
		decisiones: {
			es: [
				'Las alergias se comprueban en código, no se confían al prompt: si una receta incumple una, se regenera una vez y, si vuelve a fallar, se devuelve error.',
				'El proveedor de IA es configurable detrás de una interfaz; ningún modelo está fijado en el código.',
				'Los créditos se descuentan de forma atómica en la base de datos: el backend manda y la app solo abre el paywall.',
				'Un contrato OpenAPI genera los tipos del frontend, para que API y app no se desalineen.',
			],
			en: [
				'Allergies are checked in code, not trusted to the prompt: if a recipe breaks one it is regenerated once, and if it fails again an error is returned.',
				'The AI provider is configurable behind an interface; no model is hard-coded.',
				'Credits are deducted atomically in the database: the backend is the authority and the app only opens the paywall.',
				'An OpenAPI contract generates the frontend types, so the API and the app never drift apart.',
			],
		},
	},
	{
		ref: 'GAS-05',
		origen: 'propio',
		estado: 'desarrollo',
		titulo: {
			es: 'Gastia: el gasto real, sin hojas de cálculo',
			en: 'Gastia: real spending, no spreadsheets',
		},
		resumen: {
			es: 'Importa el extracto del banco, lo normaliza, deduplica y categoriza, detecta suscripciones y compara el mes con lo normal de cada persona.',
			en: 'Imports a bank statement, normalises, de-duplicates and categorises it, spots subscriptions and compares the month with each person’s normal.',
		},
		stack: ['TypeScript', 'Fastify', 'Zod', 'Drizzle', 'PostgreSQL', 'Expo'],
		contexto: {
			es: 'Proyecto propio. La pregunta que responde: ¿este mes voy mejor o peor de lo normal, y por qué?',
			en: 'My own product. The question it answers: am I doing better or worse than usual this month, and why?',
		},
		hago: {
			es: [
				'Importación de CSV y Excel con normalización, huella para deduplicar y categorización en cuatro capas; solo la última usa IA.',
				'Motor de análisis versionado: recurrencias, gasto ordinario frente a puntual, ritmo del mes y previsiones.',
				'App con Expo y TanStack Query; pruebas con Vitest sobre PGlite y Testing Library.',
			],
			en: [
				'CSV and Excel import with normalisation, fingerprinting for de-duplication and four-layer categorisation; only the last layer uses AI.',
				'A versioned analysis engine: recurring charges, ordinary versus one-off spending, the month’s pace and projections.',
				'An Expo app with TanStack Query; tests with Vitest on PGlite and Testing Library.',
			],
		},
		decisiones: {
			es: [
				'Toda cifra la calcula el código; la IA solo redacta y clasifica lo desconocido, y su texto pasa por un validador numérico antes de mostrarse.',
				'Importes en céntimos enteros: nunca coma flotante para el dinero.',
				'A la IA no llegan IBAN, saldos ni movimientos identificables.',
			],
			en: [
				'Every figure is computed by code; the AI only writes and classifies the unknown, and its text passes a numeric validator before it is shown.',
				'Amounts in integer cents: never floating point for money.',
				'No IBANs, balances or identifiable transactions ever reach the AI.',
			],
		},
	},
];

export interface Familia {
	nombre: Texto;
	elementos: string[];
}

export const material: Familia[] = [
	{
		nombre: { es: 'Backend', en: 'Backend' },
		elementos: ['C#', 'ASP.NET Core', 'Blazor Server', 'EF Core', 'LINQ', 'Identity + JWT', 'VB.NET Web Forms', 'Node.js + Fastify'],
	},
	{
		nombre: { es: 'Móvil', en: 'Mobile' },
		elementos: ['.NET MAUI Blazor Hybrid', 'Expo', 'React Native'],
	},
	{
		nombre: { es: 'Frontend', en: 'Frontend' },
		elementos: ['TypeScript', 'React', 'MudBlazor', 'DevExpress', 'CSS'],
	},
	{
		nombre: { es: 'Datos', en: 'Data' },
		elementos: ['MySQL', 'PostgreSQL', 'SQL', 'Drizzle', 'Zod'],
	},
	{
		nombre: { es: 'Integraciones', en: 'Integrations' },
		elementos: ['Facturación electrónica SUNAT', 'Pasarela de pagos (IPN)', 'WhatsApp Business API', 'Google Maps API', 'Asterisk AMI', 'Azure Blob Storage', 'RevenueCat'],
	},
	{
		nombre: { es: 'Calidad y entrega', en: 'Quality and delivery' },
		elementos: ['xUnit', 'Jest', 'Vitest', 'Maestro', 'Playwright', 'Git', 'GitHub Actions', 'Docker', 'Railway', 'EAS', 'Sentry'],
	},
];

/** Los nombres de integraciones que cambian con el idioma. */
export const traduccionesMaterial: Record<string, string> = {
	'Facturación electrónica SUNAT': 'SUNAT e-invoicing',
	'Pasarela de pagos (IPN)': 'Payment gateway (IPN)',
};

export interface Etapa {
	periodo: Texto;
	puesto: Texto;
	lugar: Texto;
	texto: Texto;
	/** Viñetas para el CV en PDF. */
	logros: Lista;
}

export const trayectoria: Etapa[] = [
	{
		periodo: { es: 'oct. 2024 – actualidad', en: 'Oct 2024 – present' },
		puesto: { es: 'Desarrollador full-stack .NET', en: 'Full-stack .NET developer' },
		lugar: { es: 'ControlNet', en: 'ControlNet' },
		texto: {
			es: 'Plataforma de gestión para un operador de telecomunicaciones: ventas, cobros, inventario, permisos y morosidad (lideré este último), pagos parciales y links de pago, previsión de ventas y comisiones. También su app de técnicos y la modernización de un ERP web.',
			en: 'A management platform for a telecom operator: sales, payments, inventory, permissions and collections (I led the latter), partial payments and payment links, sales forecasting and commissions. Also its field-technician app and the modernisation of a web ERP.',
		},
		logros: {
			es: [
				'Lideré el módulo de morosidad y desarrollé los de ventas, cobros, inventario y permisos de acceso de una plataforma de gestión multiempresa (Blazor Server, .NET 8, EF Core, MySQL) para un operador de internet en Perú.',
				'Integraciones: facturación electrónica SUNAT a través de un proveedor autorizado, links de pago con IPN y conciliación, WhatsApp Business, Google Maps, buró de crédito y centralita Asterisk.',
				'Automatización de la facturación por ciclos, recordatorios de pago, pagos parciales y links de pago; previsión de ventas y cálculo de comisiones.',
				'App Android para técnicos de campo con .NET MAUI Blazor Hybrid, sobre el mismo sistema que la plataforma web.',
				'Modernización por módulos de un ERP en VB.NET Web Forms sin reescribirlo, con revisión de cada menú en Playwright.',
				'Optimización de consultas, registro de actividad de usuarios y auditorías de datos en SQL antes de corregir en producción.',
			],
			en: [
				'Led the collections module and built the sales, payments, inventory and access-permission modules of a multi-company management platform (Blazor Server, .NET 8, EF Core, MySQL) for an internet provider in Peru.',
				'Integrations: SUNAT e-invoicing through an authorised provider, payment links with IPN and reconciliation, WhatsApp Business, Google Maps, a credit bureau and an Asterisk PBX.',
				'Automated cycle billing, payment reminders, partial payments and payment links; sales forecasting and commission calculation.',
				'Android app for field technicians with .NET MAUI Blazor Hybrid, on the same system as the web platform.',
				'Module-by-module modernisation of a VB.NET Web Forms ERP without rewriting it, with every menu checked in Playwright.',
				'Query optimisation, a user activity log and SQL data audits before fixing anything in production.',
			],
		},
	},
	{
		periodo: { es: 'mar. 2024 – jun. 2024', en: 'Mar 2024 – Jun 2024' },
		puesto: { es: 'Desarrollador full-stack en prácticas', en: 'Full-stack developer intern' },
		lugar: { es: 'ControlNet', en: 'ControlNet' },
		texto: {
			es: 'Módulos internos en ASP.NET Core: CRUD, validación de entradas y permisos por rol con Identity. Refactorización de lógica de negocio existente.',
			en: 'Internal ASP.NET Core modules: CRUD, input validation and role-based permissions with Identity. Refactoring of existing business logic.',
		},
		logros: {
			es: [
				'Módulos internos en ASP.NET Core con arquitectura limpia: CRUD, validación de entradas y permisos por rol con Identity.',
				'Refactorización de lógica de negocio existente para hacerla más legible y mantenible.',
			],
			en: [
				'Internal ASP.NET Core modules with clean architecture: CRUD, input validation and role-based permissions with Identity.',
				'Refactored existing business logic to make it more readable and maintainable.',
			],
		},
	},
	{
		periodo: { es: 'mar. 2023 – jun. 2023', en: 'Mar 2023 – Jun 2023' },
		puesto: { es: 'Desarrollador web en prácticas (remoto)', en: 'Web developer intern (remote)' },
		lugar: { es: 'Appcincking', en: 'Appcincking' },
		texto: {
			es: 'Páginas responsive en WordPress y Elementor, y corrección de errores de front-end.',
			en: 'Responsive pages in WordPress and Elementor, and front-end bug fixing.',
		},
		logros: {
			es: ['Páginas responsive en WordPress y Elementor, y corrección de errores de front-end.'],
			en: ['Responsive pages in WordPress and Elementor, and front-end bug fixing.'],
		},
	},
];

export const formacion: { periodo: Texto; titulo: Texto; centro: Texto }[] = [
	{
		periodo: { es: '2023 – 2024', en: '2023 – 2024' },
		titulo: {
			es: 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)',
			en: 'Higher Vocational Diploma in Multiplatform Application Development',
		},
		centro: { es: 'IES Almunia · Jerez de la Frontera', en: 'IES Almunia · Jerez de la Frontera, Spain' },
	},
	{
		periodo: { es: '2021 – 2023', en: '2021 – 2023' },
		titulo: {
			es: 'Técnico Superior en Desarrollo de Aplicaciones Web (DAW)',
			en: 'Higher Vocational Diploma in Web Application Development',
		},
		centro: { es: 'IES Nuestra Señora de los Remedios · Ubrique', en: 'IES Nuestra Señora de los Remedios · Ubrique, Spain' },
	},
];

export const idiomasHablados: { idioma: Texto; nivel: Texto }[] = [
	{ idioma: { es: 'Español', en: 'Spanish' }, nivel: { es: 'Nativo', en: 'Native' } },
	{ idioma: { es: 'Inglés', en: 'English' }, nivel: { es: 'Intermedio (B1)', en: 'Intermediate (B1)' } },
];

/** Textos propios del CV en PDF (/es/cv/, /en/cv/); el resto sale de los datos de arriba. */
export const cvTextos = {
	es: {
		metaTitulo: 'Airam Linares · CV',
		resumenTitulo: 'Perfil',
		resumen:
			'Desarrollador full-stack .NET. Construyo y mantengo sistemas de negocio que están en producción: facturación electrónica, cobros, mensajería con clientes y apps para técnicos de campo. Trabajo del modelo de datos al móvil: C#, ASP.NET Core, Blazor, EF Core y MySQL en el servidor; .NET MAUI y React Native en el móvil.',
		experiencia: 'Experiencia',
		proyectos: 'Proyectos propios',
		habilidades: 'Habilidades técnicas',
		formacion: 'Formación',
		idiomas: 'Idiomas',
	},
	en: {
		metaTitulo: 'Airam Linares · CV',
		resumenTitulo: 'Profile',
		resumen:
			'Full-stack .NET developer. I build and maintain business systems that run in production: e-invoicing, payments, customer messaging and apps for field technicians. I work from the data model to the phone: C#, ASP.NET Core, Blazor, EF Core and MySQL on the server; .NET MAUI and React Native on mobile.',
		experiencia: 'Experience',
		proyectos: 'Personal projects',
		habilidades: 'Technical skills',
		formacion: 'Education',
		idiomas: 'Languages',
	},
} satisfies Record<Idioma, Record<string, string>>;

const numeros: Record<Idioma, string[]> = {
	es: ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'],
	en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
};

export function importeEnLetras(n: number, idioma: Idioma): string {
	const palabra = numeros[idioma][n] ?? String(n);
	return idioma === 'es'
		? `${palabra} sistemas reales, con 00/100 de humo.`
		: `${palabra} real systems and 00/100 hype.`;
}

export const ui = {
	es: {
		metaTitulo: 'Airam Linares · Desarrollador full-stack .NET + móvil',
		metaDescripcion:
			'Portfolio de Airam Linares: sistemas de negocio en producción con .NET, Blazor, MAUI y Expo. Facturación electrónica, cobros, WhatsApp y apps móviles.',
		saltar: 'Saltar al contenido',
		matriz: 'Matriz del albarán',
		navegacion: 'Secciones',
		serie: 'Serie',
		numero: 'N.º',
		fecha: 'Fecha',
		hoja: 'Hoja',
		hojaValor: '1 de 1',
		idioma: 'Idioma',
		nombreIdioma: { es: 'Español', en: 'English' },
		contactar: 'Contactar',
		puesto: 'Desarrollador full-stack .NET + móvil',
		tesis:
			'Construyo y mantengo sistemas de negocio que están en producción: facturación electrónica, cobros, mensajería con clientes y apps para técnicos de campo. Del modelo de datos al móvil.',
		documento: 'Albarán de entrega',
		sello: 'Entregado',
		destinatario: 'Destinatario',
		destinatarioValor: 'El equipo que busca un full-stack .NET + móvil',
		nav: {
			conceptos: 'Conceptos',
			material: 'Material',
			trayectoria: 'Trayectoria',
			recibi: 'Recibí conforme',
		},
		conceptos: 'Conceptos entregados',
		conceptosAyuda: 'Despliega cada línea para ver el contexto, lo que hago y las decisiones.',
		cols: { ref: 'Ref.', concepto: 'Concepto', stack: 'Material', estado: 'Estado' },
		estados: { produccion: 'En producción', curso: 'En curso', desarrollo: 'En desarrollo' },
		origen: { empresa: 'Trabajo de empresa · cliente anonimizado', propio: 'Proyecto propio' },
		contexto: 'Contexto',
		hago: 'Lo que hago',
		decisiones: 'Decisiones',
		visitar: 'Visitar',
		totalLineas: 'Total líneas',
		plataformas: 'Plataformas',
		plataformasValor: 'Web · Android',
		lenguajes: 'Lenguajes',
		lenguajesValor: 'C# · VB.NET · TypeScript',
		son: 'Son',
		material: 'Material empleado',
		trayectoria: 'Trayectoria',
		actualidad: 'Actualidad',
		formacion: 'Formación',
		idiomasTitulo: 'Idiomas',
		recibi: 'Recibí conforme',
		recibiTexto: 'Si encaja con lo que buscas, firma aquí: escríbeme y lo hablamos.',
		correo: 'Correo',
		cv: 'CV',
		cvValor: 'Descargar PDF',
		firma: 'Firma del receptor',
		firmar: 'Escríbeme',
		firmarLinkedin: 'Escríbeme por LinkedIn',
		firmarGithub: 'Ver mi GitHub',
		ejemplar: 'Ejemplar para el destinatario',
		huella: 'Huella SHA-256 del contenido',
		pie: 'Representación en pantalla del albarán. Los proyectos de empresa se describen sin datos del cliente.',
		pendiente: 'pendiente',
	},
	en: {
		metaTitulo: 'Airam Linares · Full-stack .NET + mobile developer',
		metaDescripcion:
			'Portfolio of Airam Linares: business systems in production with .NET, Blazor, MAUI and Expo. E-invoicing, payments, WhatsApp and mobile apps.',
		saltar: 'Skip to content',
		matriz: 'Delivery note stub',
		navegacion: 'Sections',
		serie: 'Series',
		numero: 'No.',
		fecha: 'Date',
		hoja: 'Sheet',
		hojaValor: '1 of 1',
		idioma: 'Language',
		nombreIdioma: { es: 'Español', en: 'English' },
		contactar: 'Contact',
		puesto: 'Full-stack .NET + mobile developer',
		tesis:
			'I build and maintain business systems that run in production: e-invoicing, payments, customer messaging and apps for field technicians. From the data model to the phone.',
		documento: 'Delivery note',
		sello: 'Delivered',
		destinatario: 'Deliver to',
		destinatarioValor: 'The team looking for a full-stack .NET + mobile developer',
		nav: {
			conceptos: 'Items',
			material: 'Materials',
			trayectoria: 'Experience',
			recibi: 'Received',
		},
		conceptos: 'Items delivered',
		conceptosAyuda: 'Open any line to see the context, what I do and the decisions.',
		cols: { ref: 'Ref.', concepto: 'Item', stack: 'Materials', estado: 'Status' },
		estados: { produccion: 'In production', curso: 'In progress', desarrollo: 'In development' },
		origen: { empresa: 'Company work · client anonymised', propio: 'Own product' },
		contexto: 'Context',
		hago: 'What I do',
		decisiones: 'Decisions',
		visitar: 'Visit',
		totalLineas: 'Total lines',
		plataformas: 'Platforms',
		plataformasValor: 'Web · Android',
		lenguajes: 'Languages',
		lenguajesValor: 'C# · VB.NET · TypeScript',
		son: 'In words',
		material: 'Materials used',
		trayectoria: 'Experience',
		actualidad: 'Present',
		formacion: 'Education',
		idiomasTitulo: 'Languages',
		recibi: 'Received in good order',
		recibiTexto: 'If it fits what you need, sign here: write to me and let’s talk.',
		correo: 'Email',
		cv: 'CV',
		cvValor: 'Download PDF',
		firma: 'Recipient’s signature',
		firmar: 'Write to me',
		firmarLinkedin: 'Message me on LinkedIn',
		firmarGithub: 'See my GitHub',
		ejemplar: 'Recipient’s copy',
		huella: 'SHA-256 fingerprint of the contents',
		pie: 'On-screen rendering of the delivery note. Company projects are described without client details.',
		pendiente: 'pending',
	},
} as const;
