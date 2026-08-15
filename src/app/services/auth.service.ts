import { HttpClient, HttpInterceptorFn } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthResponse, AuthUser, LoginRequest, RegisterRequest } from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = environment.apiUrl;
  private readonly userKey = 'edu_video_user';

  constructor(
    private readonly http: HttpClient,
    private readonly router: Router
  ) {}

  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/api/estudiantes/registrar`, data);
  }

  login(data: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/api/login`, data).pipe(
      tap((response) => this.saveSession(response))
    );
  }

  saveSession(response: AuthResponse): void {
    const user = response.estudiante;

    if (user) {
      localStorage.setItem(this.userKey, JSON.stringify(user));
    }
  }

  getCurrentUser(): AuthUser | null {
    const rawUser = localStorage.getItem(this.userKey);
    return rawUser ? JSON.parse(rawUser) as AuthUser : null;
  }

  getCarne(): string | null {
    return this.getCurrentUser()?.carne ?? null;
  }

  isLoggedIn(): boolean {
    return !!this.getCurrentUser();
  }

  logout(): void {
    localStorage.removeItem(this.userKey);
    this.router.navigate(['/login']);
  }
}

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  return next(request);
};
