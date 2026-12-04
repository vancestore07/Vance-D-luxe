# Vance D'Luxe · Fragrance House

Página web (catálogo) de **Vance D'Luxe Fragrance House**: perfumes originales en **frasco completo** y **decants de 3, 5 y 10 ml**. Envíos a todo Colombia.

Es un sitio estático (HTML + CSS + JavaScript puro). No necesita instalar nada ni compilar: se abre `index.html` y funciona.

## Estructura

```
vance-dluxe/
├── index.html            # Página principal
├── css/
│   └── styles.css        # Estilos (colores en :root, arriba del archivo)
├── js/
│   ├── config.js         # Contacto, formatos y categorías  ← editar aquí
│   ├── products.js       # Catálogo y PRECIOS                ← editar aquí
│   └── app.js            # Lógica: filtros, modal, carrito
├── assets/img/
│   ├── brand/            # Logos y favicon
│   └── products/         # Fotos de los perfumes
├── .nojekyll             # Evita que GitHub Pages procese el sitio con Jekyll
└── README.md
```

## Poner los precios

Abre `js/products.js`. Cada perfume tiene:

```js
prices: { d3: null, d5: null, d10: null, full: null }
```

Cambia `null` por el valor en pesos, sin puntos ni signos:

```js
prices: { d3: 25000, d5: 38000, d10: 65000, full: 320000 }
```

Mientras un precio sea `null`, la página muestra **"Precio por definir"**. El carrito calcula los totales solo.

## Agregar un perfume

1. Guarda la foto en `assets/img/products/` (ideal: fondo blanco, ~900 px).
2. En `js/products.js`, copia un bloque `{ ... }` completo y cambia `id`, `brand`, `name`, `image`, `tags`, `description`, `notes` y `prices`.
3. `tags` define en qué categorías aparece: `fresco`, `dulce`, `amaderado`, `limitada`.

> Las notas olfativas salen de fichas publicadas por tiendas y casas de perfume; revísalas con la ficha oficial de cada perfume antes de publicar.

## Redes sociales

En `js/config.js`, dentro de `social`, ya está el Instagram (`vance_parfums`). Cuando tengas el usuario de TikTok, escríbelo en `tiktok` y el icono aparece solo en el pie de página. Si un campo queda vacío, ese icono no se muestra.

## Contacto (pendiente)

Por ahora **no hay** número de WhatsApp en el sitio. El botón "Finalizar pedido" muestra un aviso "Muy pronto".
Cuando esté listo, en `js/config.js` escribe el número en `whatsappNumber` (con indicativo, sin signos, ej. `"57XXXXXXXXXX"`) y el botón armará solo el mensaje del pedido por WhatsApp.

## Probarlo en tu computador

Haz doble clic en `index.html`, o desde la carpeta:

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

## Subirlo a GitHub y publicarlo (GitHub Pages)

1. Crea un repositorio nuevo en GitHub (por ejemplo `vance-dluxe`).
2. Sube **el contenido** de esta carpeta (que `index.html` quede en la raíz del repositorio):
   ```bash
   git init
   git add .
   git commit -m "Primera versión de la página"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/vance-dluxe.git
   git push -u origin main
   ```
   (O en GitHub: **Add file → Upload files** y arrastra todo, incluida la carpeta `.nojekyll`.)
3. En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/ (root)` → Save**.
4. En unos minutos queda en `https://TU-USUARIO.github.io/vance-dluxe/`.

## Notas

- Las tipografías (Cormorant Garamond y Jost) se cargan desde Google Fonts.
- El carrito se guarda en el navegador de cada visitante (localStorage).
- Las marcas y fotos de producto pertenecen a sus titulares.


## WhatsApp y precios
- El número está en `js/config.js` (`whatsappNumber`, formato 57XXXXXXXXXX). Alimenta el botón flotante, el pie de página y "Finalizar pedido".
- Los precios de decants y frascos se editan en `js/products.js` (campo `prices`).
