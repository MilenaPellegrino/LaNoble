# Sitio web EMBA

Página informativa estática para **EMBA** (fabricación e industria de artículos de madera), Chañar Ladeado, Provincia de Santa Fe.

## Ver en local

Desde esta carpeta:

```bash
python3 -m http.server 8080
```

Abrí [http://localhost:8080](http://localhost:8080) en el navegador.

También podés abrir `index.html` directamente en el navegador.

El catálogo para compartir está en [`catalogo.html`](catalogo.html). Desde esa página se puede recorrer cada línea de productos o imprimirla / guardarla como PDF. Para compartirlo con clientes por un enlace público, publicá el sitio en un hosting estático y compartí la dirección terminada en `/catalogo.html`.

## Personalizar

1. **Contacto** — En `index.html`, sección `#contacto`, actualizá teléfono, WhatsApp y correo.
2. **Fotos de productos** — En `images/`, agregá fotos JPG con estos nombres. El sitio las usa en el carrusel, las tarjetas y las páginas de detalle:
   - `escalera-simple.jpg`, `escalera-doble.jpg`, `escalera-pintor.jpg`
   - `mesa-plegable.jpg`, `silla-plegable.jpg`, `caballete.jpg`
3. **Páginas de producto** — En `productos/` están las fichas (medidas, madera, tablas). Editá el HTML de cada archivo para ajustar datos reales del taller. En las miniaturas marcadas «+ foto», reemplazá el `<li class="detail-thumb-placeholder">` por otra imagen cuando la tengas.
4. **Publicación** — Subí la carpeta del proyecto a cualquier hosting estático (GitHub Pages, Netlify, el proveedor de tu dominio).
