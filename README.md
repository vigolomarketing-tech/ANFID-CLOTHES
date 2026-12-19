# ANFID Clothes

Tienda estática para GitHub Pages. No requiere instalación ni un build.

## Actualizar el catálogo

- `products.js` contiene las fichas y las fotos de cada prenda. Los códigos ANF-xxx permiten identificar exactamente la consulta de un cliente. Las fichas VER-xx corresponden al catálogo de fiestas: muestran los precios en pesos argentinos y talles del PDF. Las fichas sin precio conservan la consulta por WhatsApp. Los nombres son descriptivos, no nombres oficiales de colecciones.
- `catalog.js` contiene los enlaces de contacto y la lógica de buscador, filtros, galerías y consultas. En la colección de verano se ofrecen los talles indicados en el catálogo; se confirma disponibilidad por WhatsApp. El resto usa talles a consultar.
- Colocá fotos autorizadas en `assets/productos/`, idealmente en WebP, y agregalas al arreglo `imagenes` de cada ficha. La primera es la portada de la ficha. Las fotos originales de Drive se conservaron sin alteraciones de contenido; se corrigió la orientación y se optimizaron para la web. Se omitieron seis duplicados exactos.
- El sitio usa un catálogo de 93 fichas: 58 anteriores agrupadas visualmente y 35 modelos del catálogo de fiestas, con 129 fotos de producto. La portada es una editorial generada a partir de las fotografías de las prendas ANF-014 y ANF-040; las fichas usan las fotos reales. Los grupos, marcas, colores y descripciones deben revisarse con el inventario definitivo; las marcas no identificables con certeza se etiquetan como «Marca a confirmar».
- Los pedidos se consultan mediante WhatsApp; no hay checkout ni procesamiento de pagos integrado.

Subí los cambios a la rama publicada por GitHub Pages.
