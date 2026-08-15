import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Comentario } from '../models/comment.model';

export interface ComentarioPayload {
  carne: string;
  texto: string;
}

export interface ComentarioEliminadoPayload {
  carne: string;
}

@Injectable({
  providedIn: 'root'
})
export class CommentService {
  private readonly apiUrl = environment.apiUrl;
  private readonly http = inject(HttpClient);

  getComments(videoId: number): Observable<Comentario[]> {
    return this.http.get<Comentario[]>(`${this.apiUrl}/api/videos/${videoId}/comentarios`);
  }

  createComment(videoId: number, payload: ComentarioPayload): Observable<Comentario> {
    return this.http.post<Comentario>(`${this.apiUrl}/api/videos/${videoId}/comentarios`, payload);
  }

  replyComment(comentarioId: number, payload: ComentarioPayload): Observable<Comentario> {
    return this.http.post<Comentario>(
      `${this.apiUrl}/api/comentarios/${comentarioId}/respuestas`,
      payload
    );
  }

  deleteComment(comentarioId: number, payload: ComentarioEliminadoPayload): Observable<void> {
    return this.http.request<void>('delete', `${this.apiUrl}/api/comentarios/${comentarioId}`, {
      body: payload
    });
  }
}
