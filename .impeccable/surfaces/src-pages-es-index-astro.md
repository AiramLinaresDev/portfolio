---
version: 1
slug: "src-pages-es-index-astro"
primary_target: "src/pages/es/index.astro"
related_targets: ["src/pages/en/index.astro"]
---

# Portada del portfolio (ES / EN)

Ámbito: página única por idioma (`/es/`, `/en/`). Modo: Experience (el trabajo manda desde el primer viewport), con la acción de contacto siempre visible.

Audiencia y tarea: reclutador técnico (1–2 min, escanea) y tech lead (entra en el detalle). Acción: contactar. Prueba: los cinco sistemas reales con su estado honesto. Restricciones: en los casos de empresa el cliente va anonimizado (la empresa, ControlNet, sí se nombra en la trayectoria); datos personales pendientes no se inventan (en desarrollo se ven como campos en blanco, en producción se ocultan).

Momento memorable: el albarán entero con el sello «ENTREGADO» y el «Recibí conforme» como contacto.

Sin decidir: dominio y despliegue, correo, LinkedIn, CV, fechas y formación, foto.

## Direction contract

THESIS: El portfolio es un único albarán de entrega español en papel de copia: cada línea es un sistema entregado a producción, con su estado. Rechaza el hero oscuro con «Hola, soy…», la rejilla de tarjetas iguales y el muro de iconos de tecnologías.

OWN-WORLD: Papel de copia canario que empapa toda la página; formulario preimpreso en tinta negra (cajas con filete, líneas de campo finas, etiquetas en Archivo estrecha en mayúsculas); lo rellenado va en azul violeta de calco; un único sello de goma rojo. Matriz a la izquierda con perforación que lleva número, navegación e idioma como casillas marcadas. Fragment Mono solo para referencias, fechas, cifras y huella. Sin tarjetas, sin sombras, sin esquinas redondeadas.

STORY: Quien llega ve quién es (Airam Linares, full-stack .NET + móvil), qué ha entregado (plataforma ISP, app de técnicos, modernización de ERP, RecetIA, Gastia) y en qué estado; despliega una línea para ver contexto, lo que hace y sus decisiones; revisa el material empleado y la trayectoria; firma el «Recibí conforme», que es el contacto.

FIRST VIEWPORT: Escritorio: matriz de ~13rem a la izquierda (perforación, N.º, navegación, casillas ES/EN, botón Contactar). A la derecha, bloque del emisor (nombre a ~5rem en Archivo ancha 800, puesto, una frase de tesis) y, enfrente, la caja del título «ALBARÁN DE ENTREGA» con N.º, fecha y hoja; línea de destinatario; cabecera de la tabla y las dos primeras líneas visibles; el sello pisa la esquina de la caja del título. Móvil: la matriz pasa a franja superior y la primera línea asoma.

FORM: Comprobante / albarán de entrega, candidato 3 de 7 de mi lista. seed:df8fc5384b55e601. Interacción firma: las líneas se despliegan en su sitio (details) mostrando las observaciones del concepto. Gramática de movimiento: un solo golpe de sello al cargar y el despliegue suave de filas; con movimiento reducido, todo estático.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
