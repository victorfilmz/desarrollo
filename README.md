# Desarrollo de Software Empresarial — Victor Nuñez

Página estática de servicios de desarrollo de software lista para publicarse en **GitHub Pages** en el repositorio `https://github.com/victorfilmz/desarrollo`.

## Archivos incluidos

- `index.html`: estructura semántica de la página (Hero, Servicios interactivos, Enfoque de trabajo y Formulario de cotización por WhatsApp).
- `styles.css`: estilos responsivos inspirados en la paleta arquitectónica oscura y dorada (`#141518`, `#F4F4F0`, `#C8A96A`).
- `script.js`: menú móvil accesible con teclado (`Escape`), validación del formulario, envío prellenado a WhatsApp y copiado al portapapeles.

## Cómo publicarla en GitHub Pages

1. Sube estos archivos a la raíz de tu repositorio `https://github.com/victorfilmz/desarrollo` (rama `main`):
   - Desde la web de GitHub: **Add file → Upload files** y arrastra `index.html`, `styles.css` y `script.js`.
   - O desde terminal (si tienes Git instalado):
     ```bash
     git init
     git add .
     git commit -m "Publicar página de servicios de desarrollo"
     git branch -M main
     git remote add origin https://github.com/victorfilmz/desarrollo.git
     git push -u origin main
     ```
2. En GitHub, ve a **Settings → Pages**.
3. En **Build and deployment → Source**, elige **Deploy from a branch**.
4. Selecciona la rama `main` y la carpeta `/ (root)`, luego haz clic en **Save**.
5. En 1–2 minutos tu página estará disponible en:
   `https://victorfilmz.github.io/desarrollo/`
