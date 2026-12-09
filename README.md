# Titan Training Club · Web

Web estática (HTML + CSS + JS, sin dependencias) de Titan Training Club Málaga.

## Estructura

```
index.html          Página completa (una sola página con secciones)
css/styles.css      Estilos: marca negro/blanco, Montserrat
js/main.js          Menú móvil, filtros de horario, galería, animaciones
favicon.svg         Icono del navegador (logo T)
assets/img/centro/  Fotos del centro
assets/img/logos/   Logo Titan, HYROX, ATHX, Ruster, Velites
```

## Ver en local

Abre `index.html` en el navegador (doble clic).

## Publicar (gratis)

- **Netlify**: arrastra la carpeta `TitanWeb` a https://app.netlify.com/drop
- **Vercel / GitHub Pages**: sube la carpeta a un repositorio y actívalo.

Después conecta vuestro dominio y:
1. Añade `<link rel="canonical" href="https://TU-DOMINIO/">` en `index.html` (hay un TODO marcado).
2. Cambia `og:image` a una URL absoluta (`https://TU-DOMINIO/assets/img/centro/sala-principal.jpg`).

## Cómo editar lo habitual

| Qué | Dónde (en `index.html`) |
|---|---|
| Horario | Sección `id="horario"`: cada `<td data-c="strength">` es una clase. Tipos: `strength`, `hyrox`, `team`, `open`. |
| Tarifas | Sección `id="tarifas"`: tarjetas `price-card`. |
| Eventos | Sección `id="comunidad"`: bloques `event`. |
| Preguntas | Sección `id="faq"`: cada `<details>`. |
| Horario de apertura | Sección `id="contacto"` **y** el bloque `application/ld+json` del `<head>` (lo usa Google). |
| Mensaje de WhatsApp | Enlaces `wa.me/34613059106?text=...` |
