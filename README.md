# ANFID Clothes

Tienda estática optimizada para GitHub Pages. No requiere instalar dependencias ni ejecutar un build: el sitio se sirve desde `index.html`.

## Cómo actualizar la tienda

1. Editá `CONFIG` al principio de `catalog.js` para confirmar el número de WhatsApp (código de país + número sin espacios), Instagram y TikTok. Cambiá `contactoConfirmado` a `true` únicamente cuando los contactos sean correctos.
2. Para cada prenda, actualizá nombre, precio en ARS, categoría, foto relativa a `assets/` y talles consultables. Se puede poner `precio: null` para mostrar «Precio a consultar». Opcionalmente añadí `marca` para incluirla en la búsqueda; incorporala también en el nombre cuando corresponda.
3. Las imágenes iniciales fueron generadas como referencia editorial y de catálogo. No representan productos reales ni autentican ninguna marca. Reemplazalas por fotografías autorizadas del stock real y verificá precios, marcas, talles y disponibilidad antes de desactivar `catalogoDemo`.
4. Subí los cambios a la rama publicada por GitHub Pages.

Los pedidos se consultan mediante WhatsApp; no hay checkout ni procesamiento de pagos integrado. Las fotos de muestra se guardan como WebP livianos en `assets/`. La portada no requiere WebGL.
