import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { Video } from '../models/video.model';

@Injectable({
  providedIn: 'root'
})
export class VideoService {
  private readonly apiUrl = environment.apiUrl;
  private readonly http = inject(HttpClient);

  getVideos(): Observable<Video[]> {
    return this.http.get<Video[]>(`${this.apiUrl}/api/videos/`);
  }

  searchVideos(query: string): Observable<Video[]> {
    const term = query.trim().toLowerCase();

    if (!term) {
      return this.getVideos();
    }

    return this.getVideos().pipe(
      map((videos) =>
        videos.filter(
          (video) =>
            video.titulo.toLowerCase().includes(term) ||
            video.descripcion.toLowerCase().includes(term) ||
            video.categoria.toLowerCase().includes(term)
        )
      )
    );
  }

  getVideoById(id: number): Observable<Video> {
    return this.http.get<Video>(`${this.apiUrl}/api/videos/${id}`);
  }

  getCategories(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/api/videos/categorias`);
  }

  getVideosByCategory(categoria: string): Observable<Video[]> {
    return this.http.get<Video[]>(
      `${this.apiUrl}/api/videos/categoria/${encodeURIComponent(categoria)}`
    );
  }
}
