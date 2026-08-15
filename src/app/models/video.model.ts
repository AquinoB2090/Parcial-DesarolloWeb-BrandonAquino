import { Comentario } from './comment.model';

export interface Video {
  id: number;
  titulo: string;
  descripcion: string;
  categoria: string;
  duracion: string;
  urlVideo: string;
  poster: string;
  likes: number;
  usuariosLikes: string[];
  comentarios: Comentario[];
}
