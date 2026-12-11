# Artio Ebanistería · Sitio web

Sitio web de **Artio**, taller de ebanistería en Colombia: proyectos en madera, servicios a medida, clientes comerciales y contacto directo por WhatsApp, correo o llamada.

Construido con **Next.js 16** (App Router), **React 19** y **CSS Modules**, a partir del diseño en Figma (1728 px de ancho). Se exporta como sitio estático, así que puede publicarse en cualquier hosting sin Node.js.

## Estado

| Rama | Contenido |
| --- | --- |
| `main` | Página "en construcción" publicada hoy. |
| `desarrollo` | Sitio completo en construcción. Se une a `main` solo con aprobación. |

**Plan de trabajo**

1. ✅ Frontend completo desde el Figma (escritorio y propuesta de celular).
2. ⏳ Contenido real: textos, fotos de proyectos, fuente y correo definitivos.
3. ⏳ Publicación en Hostinger.

## Secciones de la página

1. **Barra de menú**: logo y enlaces a Sobre nosotros, Productos/Servicios y Contacto (menú hamburguesa en celular).
2. **Proyectos en madera**: carrusel de fotos con flechas y texto de presentación.
3. **Servicios a medida**: botón "Conocer más" y dos tarjetas de servicio.
4. **Clientes comerciales**: logo del cliente y descripción.
5. **Contacto**: botones de WhatsApp, llamada y correo, horarios y ubicación.
6. **Pie**: logo.

## Cómo verlo en el PC (Windows, cmd)

```
cd C:\Users\User\Documents
git clone https://github.com/AcemaIngenieria2022/artio_main.git
cd artio_main
git checkout desarrollo
npm install
npm run dev
```

Luego abrir http://localhost:3000.

Para traer los últimos cambios: `git pull` (y `npm install` si cambiaron dependencias).

## Dónde cambiar las cosas

| Quiero cambiar… | Archivo |
| --- | --- |
| Textos, enlaces del menú, teléfono, WhatsApp, correo, horarios | `src/data/contenido.js` |
| Fotos e imágenes | `public/imagenes/figma/` (mismo nombre de archivo) |
| Colores y escala general | `src/app/globals.css` |
| Fuente, título y descripción para Google | `src/app/layout.js` |
| Diseño de una sección | `src/components/sections/<Sección>.module.css` |

Ningún texto va escrito dentro de los componentes: todo sale de `src/data/contenido.js`.

## Estructura

```
src/
  app/
    layout.js          fuente, idioma y metadatos
    page.js            orden de las secciones
    globals.css        colores (--ar-…), escala --e y utilidades
  components/
    layout/            Navbar, Footer
    sections/          Proyectos, Servicios, Clientes, Contacto
    shared/            Boton
  data/
    contenido.js       todo el contenido del sitio
public/
  imagenes/            logo e imágenes exportadas del Figma
```

## Medidas y escala

Cada medida del Figma se escribe como `calc(Npx * var(--e))`, donde N es la medida en el diseño. `--e` vale 0.62 por defecto, 0.7 desde 1440 px, 0.8 desde 1800 px y 1 en celular (≤ 900 px). Así el sitio conserva las proporciones del diseño en portátil y monitor sin verse "con zoom".

## Documentación

- `ARQUITECTURA.md`: reglas de trabajo, medidas y lecciones.
- `CLAUDE.md`: instrucciones para el asistente de IA.
- Manual técnico, manual de usuario y contexto técnico: carpeta "DOCUMENTACIÓN WEB ARTIO" (fuera del repositorio).

## Publicar

```
npm run build
```

Genera la carpeta `out/` con el sitio estático, lista para subir al hosting.
