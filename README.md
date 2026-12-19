# ANFID Clothes

Tienda estática para GitHub Pages. No requiere instalación ni un build.

## Actualizar el catálogo

- `products.js` contiene las fichas y las fotos de cada prenda. Los códigos ANF-xxx permiten identificar exactamente la consulta de un cliente. Los precios no se muestran por pedido de ANFID. Los nombres son descriptivos, no nombres oficiales de colecciones.
- `catalog.js` contiene los enlaces de contacto y la lógica de buscador, filtros, galerías y consultas. Los talles son una preferencia consultable, no un inventario de talles disponibles.
- Colocá fotos autorizadas en `assets/productos/`, idealmente en WebP, y agregalas al arreglo `imagenes` de cada ficha. La primera es la portada de la ficha. Las fotos originales de Drive se conservaron sin alteraciones de contenido; se corrigió la orientación y se optimizaron para la web. Se omitieron seis duplicados exactos.
- El sitio usa un catálogo de 58 fichas agrupadas visualmente, con 94 fotos únicas. Los grupos, marcas, colores y descripciones deben revisarse con el inventario definitivo; las marcas no identificables con certeza se etiquetan como «Marca a confirmar».
- Los pedidos se consultan mediante WhatsApp; no hay checkout ni procesamiento de pagos integrado.

Subí los cambios a la rama publicada por GitHub Pages.
