import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface LikePayload {
  carne: string;
}

@Injectable({
  providedIn: 'root'
})
export class ReactionService {
  private readonly apiUrl = environment.apiUrl;
  private readonly http = inject(HttpClient);

  likeVideo(videoId: number, payload: LikePayload): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/api/videos/${videoId}/like`, payload);
  }
}
