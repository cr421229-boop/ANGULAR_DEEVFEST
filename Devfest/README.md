# Bitácora técnica · DevFest Bogotá 2026

SPA en Angular con la bitácora de tres conferencias de DevFest Bogotá 2026.

## Ejecutar en local
```bash
npm install
npm start        # http://localhost:4200
npm run build    # genera dist/
```

## Dónde está cada cosa
- `src/app/components/` — inicio, conferencias/conferencia-1|2|3 (con aprendizajes y conclusiones adentro), galeria, ponentes.
- `src/app/components/conferencias/conferencia-detalle/` — plantilla compartida que dibuja una conferencia (las tres la reutilizan).
- `src/app/components/conferencias/conferencia-N/conferencia-N.datos.ts` — **todo el texto** de cada conferencia. Edita aquí para cambiar el contenido.
- `src/app/models/` — interfaces de contenido y clase de los archivos multimedia.
- `src/app/services/galeria.service.ts` — rutas de fotos y videos.
- `src/app/app.routes.ts` — rutas; `src/app/app.config.ts` las registra y usa URL con `#` para funcionar en cualquier hosting.
- `public/assets/imagenes/logo` y `ponentes` — reservadas para logo y fotos locales de ponentes.

## Agregar fotos y videos
Copia los archivos con estos nombres (jpg, jpeg, png, webp / mp4, webm):
- `public/assets/galeria/conferencia-N/foto-conferencia-N-01.jpg` … `-06`
- `public/assets/videos/conferencia-N/video-conferencia-N-01.mp4` … `-04`

Mientras un archivo no exista, se muestra un espacio reservado.
