# Seguimiento — Catálogo de Plantillas Web

Mostrador de landing pages (sin ecommerce) para clientes. Sitio estático: HTML/CSS/JS sin build.
Abrir `index.html` con doble clic o subir la carpeta a cualquier hosting (Netlify, Vercel, GitHub Pages, cPanel).

## Estructura
```
index.html                 Galería / mostrador
assets/css/gallery.css     Estilos de la galería
assets/js/gallery.js       Filtros, miniaturas, modal de vista previa
data/templates.js          CONFIG (marca, WhatsApp, precios) + lista de plantillas
templates/<id>/index.html  Cada plantilla, autocontenida
```

## Funciones del mostrador
- [x] Filtros: tipo de empresa, estilo, precio (plan) + búsqueda + orden
- [x] Miniaturas en vivo (iframe escalado)
- [x] Vista previa en escritorio / tablet / móvil
- [x] Botón "La quiero" → WhatsApp con nombre de plantilla y precio
- [x] Enlace directo para compartir con cliente: `index.html#plantilla=<id>`
- [x] Sección de planes (Básico / Profesional / Premium) y "Cómo funciona"

## Plantillas
| # | id | Giro | Estilo | Plan | Estado |
|---|----|------|--------|------|--------|
| 1 | sabor-urbano | Restaurante | Elegante, Oscuro | Profesional | ✅ |
| 2 | sonrisa-dental | Salud | Minimalista, Moderno | Básico | ✅ |
| 3 | lex-abogados | Legal | Corporativo, Elegante | Profesional | ✅ |
| 4 | iron-gym | Fitness | Atrevido, Oscuro | Básico | ✅ |
| 5 | casa-nova | Inmobiliaria | Moderno, Elegante | Premium | ✅ |
| 6 | flowly-saas | Tecnología | Moderno, Atrevido | Premium | ✅ |
| 7 | lente-estudio | Creativos | Minimalista | Básico | ✅ |
| 8 | aura-spa | Belleza y bienestar | Orgánico, Elegante | Profesional | ✅ |
| 9 | kafe-tostado | Restaurante | Retro | Básico | ✅ |
| 10 | pixel-agencia | Creativos | Atrevido, Retro | Premium | ✅ |
| 11 | pilar-constructora | Construcción | Corporativo, Atrevido | Profesional | ✅ |
| 11b | nexo-consultoria | Servicios profesionales | Moderno, Corporativo | Profesional | ✅ |
| 12 | peluditos-vet | Salud | Divertido, Moderno | Básico | ✅ |
| 13 | contaplus | Servicios profesionales | Corporativo, Minimalista | Básico | ✅ |
| 14 | academia-nova | Educación | Moderno, Divertido | Profesional | ✅ |

## Pendiente de configurar (tú)
- [ ] `data/templates.js`: número de WhatsApp real (`whatsapp`), correo, nombre de marca
- [ ] `assets/template-kit.html`: número de WhatsApp del botón flotante de las plantillas (`KIT_WA`) y luego correr `tools/inject-kit.ps1`
- [ ] Ajustar precios y entregables de cada plan

## Fotos y kit común
- Cada plantilla tiene sus fotos en `templates/<id>/img/` (fotos de Unsplash, uso libre comercial, sin atribución obligatoria). Para un cliente real, reemplazar por sus fotos con el mismo nombre de archivo.
- `assets/template-kit.html` se inserta en todas las plantillas (menú hamburguesa en móvil, animaciones al hacer scroll, botón flotante de WhatsApp). Si se edita, correr: `powershell -File tools\inject-kit.ps1`.

## Cómo agregar una plantilla nueva
1. Crear `templates/<id>/index.html` (autocontenido, responsive).
2. Añadir su objeto en `window.TEMPLATES` en `data/templates.js` (id, name, industry, styles, tier, colors, description, sections).
3. Aparece sola en filtros y conteos.

## Bitácora
- 2026-12-14: Estructura, galería, config y 15 plantillas terminadas (JS validado con node --check).
- 2026-12-14: Revisión visual con capturas (Chrome headless) de galería y 15 plantillas a 1280px y 390px. Corregido: miniaturas de la galería (iframe recortado), precios con "$", badge de Kafé, banderas de Academia (Windows no muestra emoji de bandera).
- Pendiente: poner WhatsApp/correo/marca/precios reales en data/templates.js.
- 2026-12-14: Fotos reales en las 15 plantillas, rediseño de secciones con imágenes, kit común (menú móvil, animaciones, WhatsApp flotante). Galería: franja animada de portadas, FAQ y CTA final. Verificado con capturas en 1280px y 390px, sin errores de JS ni scroll horizontal.
