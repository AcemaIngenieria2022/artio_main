# Instrucciones para Claude · Sitio web Artio

- Responder siempre en español, sencillo. Esteban usa Windows (CMD): dar comandos completos para copiar y pegar, diciendo en qué carpeta se ejecutan.
- Leer primero `ARQUITECTURA.md` (reglas, medidas y lecciones) y `README.md` (estado).
- Trabajar en la rama `desarrollo`. `main` tiene la página "en construcción": no hacer merge ni publicar sin aprobación explícita de Esteban.
- Todo el contenido (textos, enlaces, imágenes) va en `src/data/contenido.js`, nunca escrito dentro de los componentes.
- Medidas de escritorio como `calc(Npx * var(--e))` con N tomado del Figma (1728 px). Celular ≤ 900 px con `clamp()` y menú hamburguesa.
- Sitio estático (`output: 'export'`): no hay formulario ni servidor. El contacto es por enlaces de WhatsApp, teléfono y correo.
- No subir cambios de la carpeta `out/` desde `desarrollo` (está versionada en `main`).
- Validar con `npm run lint` y `npm run build` antes de subir. Revisar a 1536 px, 1920 px y en celular.
- Commits en español con prefijo `feat:`, `fix:` o `docs:`. No ejecutar `npm audit fix --force`.
- Nunca pedir contraseñas ni claves en el chat.
