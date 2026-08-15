# Convenciones del proyecto

Angular 19 (standalone components, `ng generate component` sin `--module`).
Componentes en `src/app/components`, páginas en `src/app/pages`, servicios en `src/app/services`, modelos en `src/app/models`.

## Comandos
- `npm run start` → `ng serve` (dev).
- `npm run build` → `ng build` (compila y hace type-check).
- `npm run test` → `ng test` (Jasmine/Karma).

## API (backend confirmada)
Base: `https://backvideo-hpevgdenh7hygvfm.canadacentral-01.azurewebsites.net`
- `POST /api/estudiantes/registrar` body `{carne, estudiante, correo, password}`
- `POST /api/login` body `{usuario, password}` → `{mensaje, estudiante:{carne,nombre,correo}}` (no devuelve token)
- `GET /api/videos/` → `Video[]`
- `GET /api/videos/{id}` → `Video` (con comentarios anidados)
- `GET /api/videos/categorias` → `string[]`
- `GET /api/videos/categoria/{nombre}` → `Video[]`

## Modelos reales
Video: `{id, titulo, descripcion, categoria, duracion, urlVideo, poster, likes, usuariosLikes:string[], comentarios:Comentario[]}`
Comentario: `{id, carne, estudiante, texto, fecha, respuestas:Comentario[]}`
