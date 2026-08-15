# Endpoints confirmados de la API

Base: `https://backvideo-hpevgdenh7hygvfm.canadacentral-01.azurewebsites.net`

## Autenticación / estudiantes

- **POST** `/api/estudiantes/registrar`
  - Body: `{ "carne": "1890-23-18958", "estudiante": "Nombre Completo", "correo": "est@correo.com", "password": "1234" }`
  - Response: `{ "mensaje": "Estudiante registrado exitosamente.", "estudiante": { "carne", "nombre", "correo" } }`
  - Nota: el campo `estudiante` recibe el nombre completo del estudiante y `password` es el PIN.

- **POST** `/api/login`
  - Body: `{ "usuario": "1890-23-18958", "password": "1234" }` (`usuario` acepta carne o correo)
  - Response: `{ "mensaje": "Inicio de sesión exitoso", "estudiante": { "carne", "nombre", "correo" } }`
  - Nota: la API NO devuelve token; la sesión se identifica con la carne del estudiante devuelta.

## Videos

- **GET** `/api/videos/` → `Video[]`
- **GET** `/api/videos/{id}` → `Video` (incluye `comentarios` anidados en árbol)
- **GET** `/api/videos/categorias` → `string[]`
- **GET** `/api/videos/categoria/{nombreCategoria}` → `Video[]`

## Modelos reales

Video:
```ts
{ id, titulo, descripcion, categoria, duracion, urlVideo, poster, likes, usuariosLikes: string[], comentarios: Comentario[] }
```

Comentario:
```ts
{ id, carne, estudiante, texto, fecha, respuestas: Comentario[] }
```

## Pendientes (propuestos en la guía, por confirmar/ajustar)

- **POST** `/api/videos/{id}/like` — like (body: `carne` del estudiante)
- **POST** `/api/videos/{id}/comentarios` — crear comentario (body: `carne`, `texto`)
- **POST** `/api/comentarios/{id}/respuestas` — responder (body: `carne`, `texto`)
- **DELETE** `/api/comentarios/{id}` — eliminar comentario
