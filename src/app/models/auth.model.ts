export interface RegisterRequest {
  carne: string;
  estudiante: string;
  correo: string;
  password: string;
}

export interface LoginRequest {
  usuario: string;
  password: string;
}

export interface AuthUser {
  carne: string;
  nombre: string;
  correo: string;
}

export interface AuthResponse {
  mensaje?: string;
  estudiante?: AuthUser;
  message?: string;
}
