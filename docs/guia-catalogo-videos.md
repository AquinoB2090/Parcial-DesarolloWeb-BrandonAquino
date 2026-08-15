# Guia paso a paso: Catalogo de videos educativos

## Objetivo

Crear una solucion web para la gestion y visualizacion de un catalogo de videos educativos usando un framework basado en TypeScript y consumiendo la API:

```txt
https://backvideo-hpevgdenh7hygvfm.canadacentral-01.azurewebsites.net/
```

La aplicacion debe permitir registro e inicio de sesion de estudiantes, visualizacion de videos, busqueda, reproduccion, likes, comentarios, respuestas y eliminacion de comentarios con verificacion de autoria.

## 1. Crear el proyecto

Se recomienda usar Angular porque trabaja de forma nativa con TypeScript y facilita formularios, rutas, servicios HTTP y validaciones.

```bash
npm install -g @angular/cli
ng new catalogo-videos-educativos
cd catalogo-videos-educativos
ng serve
```

Configurar la URL base de la API:

```ts
// src/environments/environment.ts
export const environment = {
  apiUrl: 'https://backvideo-hpevgdenh7hygvfm.canadacentral-01.azurewebsites.net'
};
```

## 2. Estructura recomendada

```txt
src/
  app/
    components/
      video-card/
      comment-box/
      comment-tree/
    pages/
      login/
      register/
      catalog/
      video-detail/
    services/
      auth.service.ts
      video.service.ts
      comment.service.ts
      reaction.service.ts
    models/
      user.model.ts
      video.model.ts
      comment.model.ts
    guards/
      auth.guard.ts
```

Comandos sugeridos:

```bash
ng generate component pages/register
ng generate component pages/login
ng generate component pages/catalog
ng generate component pages/video-detail
ng generate component components/video-card
ng generate component components/comment-box
ng generate component components/comment-tree
ng generate service services/auth
ng generate service services/video
ng generate service services/comment
ng generate service services/reaction
ng generate guard guards/auth
```

## 3. Serie I: Autenticacion, registro y validaciones

### Requisitos

- Registrar nuevos estudiantes.
- Validar formato de carne.
- Validar formato de correo.
- Validar que el PIN sea numerico.
- Validar unicidad de datos.
- Permitir inicio de sesion con carne o correo.
- Habilitar funcionalidades dinamicas despues del login.

### Validaciones

Formato de carne:

```ts
// Ejemplo valido: 1890-23-18958
const carneRegex = /^\d{4}-\d{2}-\d{5}$/;
```

Formato de correo:

```ts
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
```

PIN numerico:

```ts
const pinRegex = /^\d+$/;
```

### Modelo de registro

```ts
export interface RegisterRequest {
  carne: string;
  nombre: string;
  correo: string;
  pin: string;
}
```

### Modelo de login

```ts
export interface LoginRequest {
  identificador: string; // carne o correo
  pin: string;
}
```

### Servicio de autenticacion

```ts
register(data: RegisterRequest) {
  return this.http.post(`${this.apiUrl}/registro`, data);
}

login(data: LoginRequest) {
  return this.http.post(`${this.apiUrl}/login`, data);
}
```

Nota: los paths `/registro` y `/login` deben confirmarse con la documentacion real de la API si el docente proporciona los endpoints exactos.

### Flujo esperado

1. El estudiante llena el formulario de registro.
2. El sistema valida carne, correo y PIN.
3. La API valida unicidad de carne/correo.
4. Si el registro es exitoso, se muestra confirmacion.
5. El estudiante inicia sesion con carne o correo.
6. Si el login es correcto, se guarda la sesion.
7. Se habilitan likes, comentarios y respuestas.

## 4. Serie II: Interfaz de usuario, catalogo y navegacion

### Requisitos

- Galeria de videos.
- Barra de busqueda.
- Reproductor de video.
- Control visual de acceso para boton "me gusta" y caja de comentarios.
- Consultas a endpoints de videos.

### Modelo de video

```ts
export interface Video {
  id: number;
  titulo: string;
  descripcion: string;
  url: string;
  miniatura?: string;
  autor?: string;
  fechaPublicacion?: string;
  likes?: number;
}
```

### Servicio de videos

```ts
getVideos() {
  return this.http.get<Video[]>(`${this.apiUrl}/videos`);
}

searchVideos(query: string) {
  return this.http.get<Video[]>(`${this.apiUrl}/videos?search=${query}`);
}

getVideoById(id: number) {
  return this.http.get<Video>(`${this.apiUrl}/videos/${id}`);
}
```

Nota: los paths `/videos`, `/videos?search=` y `/videos/:id` deben ajustarse si la API usa nombres distintos.

### Galeria de videos

La pagina de catalogo debe:

1. Cargar videos desde la API.
2. Mostrar tarjetas con miniatura, titulo y descripcion.
3. Incluir una barra de busqueda.
4. Navegar al detalle del video al seleccionar una tarjeta.

### Reproductor

La pagina de detalle debe:

1. Obtener el `id` desde la ruta.
2. Consultar el video por `id`.
3. Mostrar titulo, descripcion y reproductor.
4. Mostrar likes y comentarios.
5. Bloquear visualmente acciones si no hay sesion activa.

Ejemplo de control visual:

```html
<button [disabled]="!isLoggedIn">
  Me gusta
</button>

<app-comment-box *ngIf="isLoggedIn"></app-comment-box>
```

## 5. Serie III: Logica de interaccion

### Requisitos

- Control de likes.
- Comentarios en forma de arbol.
- Respuestas a comentarios.
- Eliminacion de comentarios.
- Verificacion de autoria.

### Modelo de comentario

```ts
export interface Comment {
  id: number;
  videoId: number;
  userId: number;
  authorName: string;
  content: string;
  parentId?: number | null;
  createdAt: string;
  replies?: Comment[];
}
```

### Servicio de reacciones

```ts
likeVideo(videoId: number) {
  return this.http.post(`${this.apiUrl}/videos/${videoId}/like`, {});
}
```

### Servicio de comentarios

```ts
getComments(videoId: number) {
  return this.http.get<Comment[]>(`${this.apiUrl}/videos/${videoId}/comentarios`);
}

createComment(videoId: number, content: string) {
  return this.http.post(`${this.apiUrl}/videos/${videoId}/comentarios`, { content });
}

replyComment(commentId: number, content: string) {
  return this.http.post(`${this.apiUrl}/comentarios/${commentId}/respuestas`, { content });
}

deleteComment(commentId: number) {
  return this.http.delete(`${this.apiUrl}/comentarios/${commentId}`);
}
```

Nota: estos endpoints son una propuesta basada en los requisitos. Deben cambiarse si la API entrega rutas diferentes.

### Comentarios en arbol

Cada comentario puede tener una lista de respuestas:

```ts
comments: Comment[] = [
  {
    id: 1,
    videoId: 10,
    userId: 5,
    authorName: 'Estudiante',
    content: 'Buen video',
    parentId: null,
    createdAt: '2026-08-15',
    replies: [
      {
        id: 2,
        videoId: 10,
        userId: 6,
        authorName: 'Otro estudiante',
        content: 'Estoy de acuerdo',
        parentId: 1,
        createdAt: '2026-08-15'
      }
    ]
  }
];
```

### Verificacion de autoria

El boton eliminar debe mostrarse solo si el comentario pertenece al usuario autenticado:

```html
<button *ngIf="comment.userId === currentUser.id" (click)="deleteComment(comment.id)">
  Eliminar
</button>
```

Tambien debe validarse en backend, porque ocultar el boton en frontend no es suficiente como medida de seguridad.

## 6. Rutas de la aplicacion

```ts
const routes: Routes = [
  { path: '', redirectTo: 'videos', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegisterComponent },
  { path: 'videos', component: CatalogComponent },
  { path: 'videos/:id', component: VideoDetailComponent }
];
```

Para proteger acciones privadas, agregar un guard:

```ts
canActivate(): boolean {
  return this.authService.isLoggedIn();
}
```

## 7. Manejo de sesion

Si la API devuelve token, guardarlo:

```ts
localStorage.setItem('token', response.token);
localStorage.setItem('user', JSON.stringify(response.user));
```

Para verificar sesion:

```ts
isLoggedIn(): boolean {
  return !!localStorage.getItem('token');
}
```

Para cerrar sesion:

```ts
logout(): void {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}
```

## 8. Pruebas recomendadas

### Registro

- Carne valido: `1890-23-18958`.
- Carne invalido: `18902318958`.
- Correo valido: `usuario@dominio.com`.
- Correo invalido: `usuario.com`.
- PIN valido: `1234`.
- PIN invalido: `12ab`.
- Intentar registrar un carne o correo ya existente.

### Login

- Iniciar con correo y PIN.
- Iniciar con carne y PIN.
- Probar credenciales incorrectas.

### Catalogo

- Cargar videos.
- Buscar por titulo.
- Abrir detalle.
- Reproducir video.

### Interacciones

- Dar like con sesion activa.
- Verificar que no se pueda dar like sin sesion.
- Publicar comentario.
- Responder comentario.
- Mostrar respuestas en arbol.
- Eliminar comentario propio.
- Verificar que no aparezca eliminar en comentarios ajenos.

## 9. Flujo final esperado

1. El usuario abre la aplicacion.
2. Puede ver el catalogo de videos.
3. Puede buscar y abrir un video.
4. Si no ha iniciado sesion, solo puede visualizar.
5. Si se registra e inicia sesion, puede dar like y comentar.
6. Puede responder comentarios.
7. Puede eliminar solo sus comentarios.
8. La interfaz se actualiza dinamicamente despues de cada accion.

## 10. Pendientes importantes

- Confirmar los endpoints reales de la API.
- Confirmar si la API devuelve token, usuario o ambos.
- Confirmar nombres exactos de propiedades enviadas y recibidas.
- Confirmar si los comentarios ya vienen en arbol o si deben agruparse en frontend usando `parentId`.
- Confirmar si el like es unico por usuario o si existe endpoint separado para quitar like.
