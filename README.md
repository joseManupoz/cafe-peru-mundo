# ☕ Café Perú & Mundo — Página Web

Página web educativa sobre el café en el Perú y el mundo.

## 📁 Archivos
| Archivo | Descripción |
|---|---|
| `index.html` | Estructura y contenido de la página |
| `styles.css` | Diseño, colores y responsive |
| `script.js` | Menú móvil, animaciones, mapa interactivo, lightbox y formulario |
| `img/` | 8 imágenes de la galería (ilustradas; reemplázalas por fotos reales si deseas) |
| `README.md` | Esta guía |

## ✨ Secciones
- Historia del café (orígenes, expansión, llegada al Perú)
- El café en el Perú (datos, especialidad, sostenibilidad)
- Tabla de regiones cafetaleras
- 🗺️ **Mapa interactivo del Perú**: haz clic en cada punto para ver zona, altura y perfil de taza
- El café en el mundo (9 países)
- 📸 **Galería con lightbox** (clic en cualquier imagen para ampliarla)
- 🍮 **Recetas**: café pasado peruano, cold brew, espresso tonic y cappuccino
- Métodos de preparación + regla de oro
- Glosario cafetalero
- ✉️ **Formulario de contacto**

## 🚀 Cómo publicarla en GitHub Pages (gratis)
1. Crea una cuenta en [github.com](https://github.com) si no tienes una.
2. Crea un repositorio nuevo llamado `cafe-peru-mundo` (público).
3. Sube **todos** los archivos y la carpeta `img/` al repositorio
   (botón **"uploading an existing file"** o arrastra todo).
4. Ve a **Settings** → **Pages**.
5. En **Source**, selecciona la rama `main` y la carpeta `/ (root)`, luego guarda.
6. En 1–2 minutos tu página estará en vivo en:
   `https://TU-USUARIO.github.io/cafe-peru-mundo/`

## ✉️ Configurar el formulario de contacto
**Opción rápida (sin configuración):** funciona con `mailto:` — abre el correo del visitante.
**Opción recomendada (recibir mensajes directo):**
1. Crea una cuenta gratis en [formspree.io](https://formspree.io).
2. Crea un formulario y copia tu ID (queda como `https://formspree.io/f/TU-ID`).
3. En `index.html`, reemplaza en la etiqueta `<form>` el `action="mailto:tucorreo@ejemplo.com"`
   por `action="https://formspree.io/f/TU-ID"` y borra el atributo `enctype`.

## ✏️ Personalización
- **Colores:** sección `:root` de `styles.css`.
- **Textos:** directamente en `index.html`.
- **Regiones del mapa:** arreglo `regionesMapa` en `script.js` (coordenadas x, y dentro del viewBox 400x560).
- **Imágenes:** reemplaza los archivos dentro de `img/` manteniendo los mismos nombres, o agrega nuevas y actualiza la galería en `index.html`.

## 🖼️ Agregar más imágenes
Sube tus fotos a la carpeta `img/` y agrega un bloque así dentro de `.galeria-grid`:
```html
<figure><img src="img/tu-foto.jpg" alt="Descripción" loading="lazy"><figcaption>Título</figcaption></figure>
```
