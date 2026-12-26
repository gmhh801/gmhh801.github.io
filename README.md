# Portafolio personal — Geovani Misael Hernández H.

Sitio estático minimalista (estilo *Swiss Tabular Index*) construido con HTML, CSS y JavaScript puro, sin frameworks ni dependencias.

## Estructura

```text
portafolio/
├── index.html             # Esqueleto HTML
├── deploy.sh              # Script opcional para actualizar versión y subir a GitHub Pages
└── static/
    ├── css/styles.css     # Estilos minimalistas (Inter + JetBrains Mono)
    ├── img/avatar.svg     # Monograma inicial (reemplazable por tu fotografía)
    └── js/
        ├── data.js        # Todo el contenido del portafolio (edita aquí)
        └── app.js         # Renderizado dinámico, navegación y resúmenes desplegables
```

## Cómo verlo en tu computadora

Desde esta carpeta, ejecuta:

```bash
python3 -m http.server 8000
```

Y abre `http://localhost:8000` en Firefox.

## Cómo personalizarlo

1. **Textos, entradas y contacto:** edita `static/js/data.js`.
   - Actualiza `tu-correo@ejemplo.com` por tu correo real (o añade GitHub, LinkedIn, ORCID, etc.).
   - Para añadir una nueva entrada o proyecto, agrega un objeto dentro de `sections` en `data.js`.
2. **Tu fotografía:** guarda tu foto en `static/img/foto.jpg` y cambia `portrait: "static/img/avatar.svg"` por `"static/img/foto.jpg"` en `static/js/data.js`.

## Cómo publicarlo gratis en GitHub Pages

1. Crea un repositorio público en GitHub llamado `<tu-usuario>.github.io` (o `portafolio`).
2. Dentro de esta carpeta ejecuta:
   ```bash
   git init -b main
   git add .
   git commit -m "Versión inicial del portafolio"
   git remote add origin https://github.com/<tu-usuario>/<tu-repositorio>.git
   git push -u origin main
   ```
3. En GitHub, entra a **Settings → Pages**, selecciona la rama `main` y carpeta `/ (root)`, y guarda. En ~1 minuto quedará publicado.
