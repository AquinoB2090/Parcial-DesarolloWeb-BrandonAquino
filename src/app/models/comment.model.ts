export interface Comentario {
  id: number;
  carne: string;
  estudiante: string;
  texto: string;
  fecha: string;
  respuestas: Comentario[];
}
