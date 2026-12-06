import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { AuthUser, LoginRequest, LoginResponse } from '../../features/auth/models/auth.model';

const TOKEN_KEY = 'ecommerce_token';
const USER_KEY = 'ecommerce_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Listo para conectar al backend cuando se habilite el consumo HTTP
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly apiUrl = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.auth}`;

  private readonly _currentUser = signal<AuthUser | null>(this.loadStoredUser());
  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._currentUser() !== null);

  login(credentials: LoginRequest): Observable<LoginResponse> {
    // TODO: Descomentar cuando el backend de autenticación esté listo para consumir:
    // return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
    //   tap((response) => this.persistSession(response))
    // );

    // Modo mock temporal para navegar la aplicación sin consumir el backend
    const mockResponse: LoginResponse = {
      token: 'mock-jwt-token',
      user: {
        id: 1,
        name: credentials.email.split('@')[0] || 'Administrador',
        email: credentials.email,
        role: 'ADMIN',
      },
    };
    this.persistSession(mockResponse);
    return of(mockResponse);
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this._currentUser.set(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  private persistSession(response: LoginResponse): void {
    localStorage.setItem(TOKEN_KEY, response.token);
    localStorage.setItem(USER_KEY, JSON.stringify(response.user));
    this._currentUser.set(response.user);
  }

  private loadStoredUser(): AuthUser | null {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  }
}
