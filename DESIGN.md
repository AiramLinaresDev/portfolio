---
name: Portfolio de Airam Linares
description: Un albarán de entrega español en papel de copia canario; cada línea es un sistema entregado a producción.
colors:
  papel: "oklch(0.935 0.095 99)"
  papel-hundido: "oklch(0.9 0.105 97)"
  papel-marcado: "oklch(0.875 0.11 96)"
  tinta: "oklch(0.24 0.014 95)"
  tinta-suave: "oklch(0.38 0.02 95)"
  calco: "oklch(0.36 0.15 278)"
  calco-suave: "oklch(0.44 0.11 278)"
  rojo: "oklch(0.46 0.185 27)"
  rojo-sello: "oklch(0.49 0.2 27)"
typography:
  display:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(3rem, 6.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 116"
  headline:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 2rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 110"
  title:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(1.12rem, 1.4vw, 1.3rem)"
    fontWeight: 700
    lineHeight: 1.3
  puesto:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(1.05rem, 1.5vw, 1.3rem)"
    fontWeight: 700
    letterSpacing: "0.035em"
    fontVariation: "'wdth' 78"
  body:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "0.74rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.045em"
    fontVariation: "'wdth' 72"
  mono:
    fontFamily: "Fragment Mono, ui-monospace, Consolas, monospace"
    fontSize: "0.86em"
    fontWeight: 400
    letterSpacing: "0em"
    fontFeature: "'tnum', 'zero'"
  sello:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.06em"
    fontVariation: "'wdth' 125"
rounded:
  none: "0"
spacing:
  campo: "0.6rem"
  celda: "1rem"
  bloque: "1.75rem"
  margen-hoja: "2.5rem"
  seccion: "clamp(3.5rem, 6vw, 5rem)"
  matriz: "13.5rem"
components:
  boton:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
    rounded: "{rounded.none}"
    padding: "0.8rem 1rem"
  boton-hover:
    backgroundColor: "{colors.calco}"
    textColor: "{colors.papel}"
  titulo-doc-cabecera:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1rem 0.75rem"
  linea-fila:
    textColor: "{colors.calco}"
    typography: "{typography.title}"
    padding: "1.15rem 1.1rem 1.25rem"
  linea-fila-abierta:
    backgroundColor: "{colors.papel-hundido}"
    textColor: "{colors.calco}"
  linea-abrir:
    textColor: "{colors.tinta}"
    rounded: "{rounded.none}"
    size: "1.75rem"
  linea-abrir-abierta:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
  campo-etiqueta:
    textColor: "{colors.tinta-suave}"
    typography: "{typography.label}"
  campo-valor:
    textColor: "{colors.calco}"
    typography: "{typography.body}"
    padding: "0.85rem 0 0.6rem"
  casilla:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.none}"
    size: "1.05rem"
  sello:
    textColor: "{colors.rojo-sello}"
    typography: "{typography.sello}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.95rem 0.4rem"
  firmar:
    textColor: "{colors.calco}"
    padding: "0.35rem 0.1rem"
---

# Design System: Portfolio de Airam Linares

## Overview

**Creative North Star: "El albarán de entrega en papel de copia"**

Toda la página es un único albarán español: una hoja de papel de copia canario que lo empapa todo, sobre la que conviven dos tintas con papeles distintos. La tinta negra es la del formulario preimpreso (cajas con filete, líneas de campo, etiquetas estrechas en mayúsculas, la cabecera invertida del título del documento). La tinta azul violeta es la del calco: todo lo que se ha «rellenado» (títulos de cada línea, material, fechas, estados, valores de campo, enlaces) va en ese azul. El rojo pertenece solo al talonario: la numeración del documento y un único sello de goma.

La densidad es la de un impreso administrativo: rejillas de celdas con filetes, filas separadas por líneas finas, poco aire decorativo y mucho dato legible. La jerarquía no la hacen sombras ni colores de fondo, sino la anchura variable de Archivo (de 72% en etiquetas a 125% en el sello), el peso y el cambio de tinta. Una matriz a la izquierda, separada por una perforación de talonario, lleva el número, la navegación, el idioma como casillas marcadas con una X de calco y el botón de contactar.

El movimiento es mínimo y material: un único golpe de sello al cargar y el despliegue suave de las filas en su sitio. Con movimiento reducido todo queda estático. No hay imágenes raster: la textura de tinta del sello es una máscara SVG procedural (ruido fractal) y la perforación son gradientes radiales en CSS.

**Key Characteristics:**
- Papel canario como único fondo; solo se hunde (papel-hundido) para lo abierto o al pasar por encima.
- Dos tintas con función fija: negra para el formulario, azul de calco para lo rellenado.
- Rojo reservado a numeración y sello.
- Cajas rectas con filete (1.5px) y divisiones finas (1px); sin radios, sin sombras, sin tarjetas.
- Archivo variable en anchura como herramienta principal de jerarquía; Fragment Mono solo para referencias, fechas, cifras y huella.
- Interacción nativa: filas `details` que se despliegan en su sitio, casillas marcadas, firma como llamada a la acción.

## Colors

Papel de copia amarillo canario, dos tintas de escritorio (negro cálido y azul violeta de papel carbón) y un rojo de tampón.

### Primary
- **Azul de calco** (calco): la tinta de lo rellenado. Títulos y resúmenes de línea, material, estados, valores de campo, fechas, enlaces, la X de las casillas, la firma, el foco, la selección y el cursor de texto.
- **Azul de calco gastado** (calco-suave): resúmenes de línea y notas de estado, donde el calco pierde presión.

### Secondary
- **Rojo de talonario** (rojo): numeración del documento (N.º AL·0001) y los campos pendientes con subrayado discontinuo (solo visibles en desarrollo).
- **Rojo de tampón** (rojo-sello): exclusivo del sello «ENTREGADO», siempre con `mix-blend-mode: multiply` y opacidad 0.88.

### Neutral
- **Papel canario** (papel): fondo de toda la hoja, de la matriz y relleno de casillas vacías. Es también el texto sobre tinta invertida.
- **Papel hundido** (papel-hundido): fila al pasar por encima, fila abierta y su detalle, casilla en hover; también el carril de la barra de desplazamiento.
- **Papel marcado** (papel-marcado): el hueco claro de cada agujero de la perforación.
- **Tinta de imprenta** (tinta): texto base, nombre, títulos de sección, todos los filetes y líneas de campo, la cabecera invertida del título y el botón.
- **Tinta de imprenta suave** (tinta-suave): etiquetas preimpresas, ayuda de sección, pie, líneas discontinuas de corte.

### Named Rules
**The Two Inks Rule.** Lo preimpreso va en tinta negra; lo rellenado va en azul de calco. Antes de colorear un texto, pregúntate si en un albarán real estaría impreso o escrito encima.

**The Talonario Red Rule.** El rojo solo numera y sella. Nunca es un acento de interfaz, un estado de error genérico ni un hover.

**The One Stamp Rule.** Hay un sello por documento. No se repite por línea ni se usa como insignia.

## Typography

**Display Font:** Archivo variable (wdth 62–125, pesos 400–800), con Arial y sans-serif de respaldo
**Body Font:** Archivo variable
**Label/Mono Font:** Fragment Mono 400, con ui-monospace, Consolas y monospace

Ambas se sirven autoalojadas mediante la Fonts API de Astro (proveedor Google), con Archivo precargada.

**Character:** Una sola familia grotesca que se estira y se encoge como la tipografía de un impreso: estrecha y en mayúsculas para lo preimpreso, ancha y negra para el nombre y el sello. La mono es la de una máquina numeradora: cifras tabulares y cero con barra.

### Hierarchy
- **Display** (800, clamp(3rem, 6.4vw, 6rem), 0.92, anchura 116%): solo el nombre del emisor.
- **Headline** (800, clamp(1.5rem, 2.4vw, 2rem), 1.1, anchura 110%): títulos de sección («Conceptos entregados», «Material empleado», «Trayectoria», «Recibí conforme»). La firma usa la misma voz a mayor tamaño (clamp(1.6rem, 2.6vw, 2.25rem), anchura 112%) y en calco.
- **Title** (700, clamp(1.12rem, 1.4vw, 1.3rem), 1.3): título de cada línea, en calco. Subtítulos internos a 1.2rem, 800, anchura 105%.
- **Puesto** (700, anchura 78%, mayúsculas, 0.035em): la línea de oficio bajo el nombre.
- **Body** (400, 1.0625rem, 1.55): texto corrido; tesis a 54ch y resúmenes y textos de etapa a 62ch.
- **Label** (600, 0.74rem, 0.045em, anchura 72%, mayúsculas): toda etiqueta preimpresa de campo, columna o registro. La cabecera de la tabla usa la misma etiqueta a 700 en tinta plena.
- **Mono** (400, 0.86em, cifras tabulares, cero con barra): referencias de línea, N.º, serie, fechas, «Son», huella.
- **Sello** (800, 1.7rem, anchura 125%, 0.06em, mayúsculas): solo el texto del sello.

### Named Rules
**The Stretch Not Size Rule.** La jerarquía se hace con la anchura de Archivo antes que con el tamaño: 72% etiqueta, 78% oficio, 88% botón, 105–116% títulos, 125% sello.

**The Numbering Machine Rule.** Fragment Mono solo para lo que una numeradora o un fechador imprimiría: referencias, números, fechas, cifras y la huella. Nunca para texto corrido ni títulos.

## Layout

Una hoja en dos columnas: la matriz fija a la izquierda (13.5rem, pegajosa a toda altura) y el cuerpo a la derecha (máximo 82rem, relleno lateral clamp(1.25rem, 4vw, 4.5rem)). Entre ambas, una perforación vertical de 8px hecha con gradientes radiales repetidos cada 11px.

El cuerpo sigue el orden de un albarán: cabecera con el emisor y, enfrente, la caja del título del documento (columna de 17–21rem); línea de destinatario; tabla de conceptos; totales con «Son» y la caja de totales alineada con la caja del título; registros de material y trayectoria en dos columnas (12rem de etiqueta y valor); el bloque «Recibí conforme» partido en texto y firma; y el pie tras una línea discontinua de corte.

La tabla de conceptos es una rejilla de cinco columnas (referencia 6.25rem, concepto flexible, material 10–14rem, estado 10.5rem, control 2rem) con 1.25rem de separación. El detalle desplegado se alinea con la columna de concepto, en tres bloques.

Ritmo: filas de campo con 0.85rem arriba y 0.6rem abajo; celdas con 1rem de relleno lateral; bloques grandes con 1.75rem; separación entre secciones clamp(3.5rem, 6vw, 5rem).

Adaptación:
- **≤1100px:** desaparece la columna de material; el material pasa dentro del detalle desplegado, que queda en dos columnas.
- **≤900px:** la matriz se convierte en franja superior con perforación horizontal; se oculta la navegación; la cabecera, los totales y el «Recibí conforme» pasan a una columna.
- **≤640px:** la cabecera de la tabla se oculta y cada fila se reordena (referencia y control arriba, concepto, estado); los campos apilan etiqueta y valor; la franja superior queda en una sola fila (número, casillas, contactar) con las etiquetas visualmente ocultas.
- **Impresión:** papel blanco, sin matriz ni controles, todas las líneas desplegadas y sello sin animación.

## Elevation & Depth

Plano por completo. No hay `box-shadow` en ningún elemento. La profundidad se transmite como en el papel: filetes que encierran (1.5px), divisiones finas (1px), líneas discontinuas de corte, el papel que se «hunde» un tono al abrir una fila, la inversión a tinta plena para la cabecera del título y el botón, y la tinta del sello multiplicada sobre lo que pisa.

### Named Rules
**The Flat Paper Rule.** Nada flota sobre la hoja. Un estado se marca hundiendo el papel, invirtiendo la tinta o engrosando un subrayado, nunca levantando una superficie.

## Shapes

Ángulos rectos en todas las cajas, botones, casillas y controles (radio 0). Dos grosores de línea: el filete (1.5px) para contornos de caja, cabecera de tabla, bordes de casilla y líneas de firma; la línea fina (1px) para divisiones internas, líneas de campo y el control de desplegar. Las líneas discontinuas de 1px en tinta suave marcan cortes (detalle desplegado, pie). Las únicas formas curvas son materiales del propio mundo: los agujeros redondos de la perforación y los extremos de los trazos de la X de calco.

El sello es la única forma girada (−8°): doble marco rojo (borde de 3px y contorno de 1.25px separado 3px), con grano de tinta por máscara SVG procedural de 180px.

## Components

### Buttons
Un único botón, sobrio y preimpreso.
- **Shape:** recto (radio 0).
- **Primary (Contactar):** tinta plena con texto en papel, 700, anchura 88%, mayúsculas, 0.95rem, 0.03em; relleno 0.8rem 1rem (0.55rem 0.85rem en franja móvil).
- **Hover / Focus:** el fondo pasa a azul de calco en 0.2s con la curva `salir`; foco con contorno de calco de 2px separado 3px.

### Casillas (idioma y estado)
- **Style:** caja de 1.05rem con filete de tinta y fondo papel; la etiqueta al lado en 600.
- **State:** marcada con una X de dos trazos de calco (2.2px, girados 42° y −48°, ligeramente desiguales a propósito). El idioma actual se marca vía `aria-current`. En hover, la casilla sin marcar se hunde a papel-hundido. En los estados de línea la casilla es de 0.95rem y transparente.

### Cards / Containers
No hay tarjetas. Los contenedores son cajas de formulario.
- **Corner Style:** recto.
- **Background:** papel; papel-hundido solo para lo abierto.
- **Shadow Strategy:** ninguna (ver Elevation & Depth).
- **Border:** filete de 1.5px en tinta; divisiones internas de 1px.
- **Internal Padding:** 0.55–0.75rem vertical y 1rem horizontal en celdas; 1.75rem en bloques grandes.

### Campo con línea
Etiqueta preimpresa a la izquierda (mínimo 7rem) y valor en calco sobre una línea fina de tinta. En móvil, etiqueta encima del valor. Los campos sin dato muestran en desarrollo un hueco con subrayado discontinuo rojo y texto en minúsculas; en producción se ocultan.

### Navigation
Lista vertical en la matriz bajo un filete de tinta: enlaces en tinta, 500, 0.98rem, sin subrayado; en hover pasan a calco con subrayado de 1px. Por debajo de 900px la navegación se oculta y quedan número, casillas de idioma y botón. Los enlaces de texto en general van en calco con subrayado de 1px desplazado 0.22em, que se engrosa a 2px en hover.

### Línea de concepto (signature)
Cada sistema entregado es una fila de la tabla construida con `details`/`summary`: referencia en mono calco, título en calco, resumen en calco gastado, origen como etiqueta, material en calco y estado con casilla marcada. A la derecha, un control cuadrado de 1.75rem con un más trazado en SVG. Al pasar por encima o al abrirse, la fila se hunde a papel-hundido; abierta, el control se invierte a tinta plena y el más gira 45° hasta ser una X. El detalle se despliega en su sitio (transición de altura 0.45s, curva `salir`) en tres bloques: contexto, lo que hago y decisiones, con viñetas de guion de calco. Un ancla a la línea la abre al cargar.

### Caja del título del documento
Caja con filete: cabecera invertida (tinta plena, texto papel, 800, anchura 108%, mayúsculas) y debajo una rejilla de 2×2 campos (serie, N.º en rojo, fecha y hoja en calco). En móvil, tres campos en fila.

### Sello «ENTREGADO»
Rojo de tampón, girado −8°, doble marco, multiplicado y enmascarado con grano procedural. Pisa la esquina inferior derecha de la caja del título y es decorativo (`aria-hidden`). Al cargar cae una vez: de escala 1.45, −14° y desenfoque 1.5px a su sitio en 0.55s con 0.35s de retardo.

### Firma (Recibí conforme)
La acción principal es la propia firma: texto grande en calco con la voz de los titulares y una flecha SVG, sobre una línea de firma con filete y la etiqueta «Firma del receptor». En hover la flecha avanza 0.35rem y el texto se subraya a 2px.

### CV en PDF (/es/cv/, /en/cv/)
Superficie aparte del albarán, hecha para imprimirse y para los filtros de candidaturas: A4, una sola columna, texto real y sin papel canario. Papel blanco (`#fff`; en pantalla, sobre un fondo `oklch(0.93 0.004 95)`), tinta `oklch(0.24 0.014 95)`, tinta suave `oklch(0.42 0.012 95)` y calco solo en los enlaces. Del albarán conserva Archivo con su eje de anchura (nombre a 112 %, títulos de sección a 110 % en versalitas con filete negro). Sin sello, sin rojo, sin Fragment Mono. Estilos en `src/styles/cv.css`; debe caber en una página.

## Do's and Don'ts

### Do:
- **Do** usar el papel canario como único fondo y hundirlo a papel-hundido solo para filas abiertas o en hover.
- **Do** escribir en azul de calco todo lo que en un albarán real estaría rellenado a mano o por calco, y en tinta negra todo lo preimpreso.
- **Do** encerrar los grupos de datos en cajas rectas con filete de 1.5px y dividirlos por dentro con líneas de 1px.
- **Do** resolver la jerarquía con la anchura de Archivo (72% etiquetas, 125% sello) antes que con más tamaños o colores.
- **Do** reservar Fragment Mono para referencias, números, fechas, cifras y huella, con cifras tabulares y cero con barra.
- **Do** usar la curva `salir` (cubic-bezier(0.16, 1, 0.3, 1)) para todo movimiento, y dejarlo todo estático con movimiento reducido.
- **Do** mantener las texturas como CSS o SVG procedural (perforación por gradientes, grano del sello por máscara de ruido).

### Don't:
- **Don't** usar sombras, radios en cajas ni tarjetas: es papel impreso.
- **Don't** usar el rojo fuera de la numeración y el sello, ni como color de interfaz.
- **Don't** poner más de un sello por documento ni convertirlo en insignia.
- **Don't** usar iconos de tecnología: el material se escribe como texto en calco.
- **Don't** usar la mono para texto corrido ni para títulos.
- **Don't** dejar que el sello tape un valor que haya que leer: pisa la esquina de la caja, no sus datos.
