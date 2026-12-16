# Portfolio de Airam Linares

Portfolio profesional (desarrollador full-stack .NET + móvil), en español e inglés. Sitio estático
con Astro 7: una página por idioma con forma de albarán de entrega, donde cada línea es un sistema
entregado y se despliega para ver el contexto, lo que hago y las decisiones.

## Comandos

| Comando           | Qué hace                                           |
| :---------------- | :------------------------------------------------- |
| `npm install`     | Instala dependencias                               |
| `npm run dev`     | Servidor de desarrollo en `localhost:4321`         |
| `npm run build`   | Genera el sitio en `dist/`                         |
| `npm run preview` | Sirve `dist/` para revisarlo antes de publicar     |
| `npm run cv`      | Regenera los PDF del CV en `public/cv/` (Edge o Chrome) |

Las fuentes (Archivo y Fragment Mono) las descarga Astro de Google Fonts al compilar y se sirven
desde el propio sitio: no hay peticiones a terceros en el navegador.

## Dónde está cada cosa

```text
src/data/contenido.ts        Todo el texto (ES/EN): perfil, conceptos, material, trayectoria, interfaz
src/components/Albaran.astro La página
src/styles/global.css        Estilos y tokens (papel, tinta, calco, sello)
src/layouts/Base.astro       <head>, fuentes y metadatos
src/pages/es|en/index.astro  Rutas por idioma; src/pages/index.astro elige idioma por el navegador
src/components/Curriculum.astro + src/styles/cv.css
                             El CV en A4 (/es/cv/, /en/cv/), con los mismos datos
scripts/generar-cv.mjs       Imprime /es/cv/ y /en/cv/ a public/cv/*.pdf
PRODUCT.md                   Para quién es, qué debe probar y qué no se puede contar
```

## Reglas del contenido

- La empresa (ControlNet) se nombra en la trayectoria y en el CV; en los casos de empresa el
  **cliente va anonimizado**: sin su nombre, cifras internas, capturas ni fallos del producto.
- Lo personal que falta (correo, LinkedIn, CV, fechas, formación) se deja vacío en
  `src/data/contenido.ts`. En `npm run dev` se ve como campo «pendiente» en rojo; en el build de
  producción no aparece.
- Cada línea tiene enlace propio: `/es/#isp-01`, `/en/#rec-04`… abre esa línea.
- El CV en PDF sale de los mismos datos: tras cambiar `contenido.ts`, `npm run cv` y luego
  `npm run build`. Tiene que seguir cabiendo en una página.

## Pendiente

- Dominio y despliegue; con el dominio, poner `site` en `astro.config.mjs` (activa canonical y
  hreflang).
