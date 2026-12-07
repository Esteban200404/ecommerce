import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, finalize, map, tap } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { GlobalResponse } from '../models/api-error.model';
import { AuthUser, LoginRequest, LoginResponse } from '../../features/auth/models/auth.model';

const TOKEN_KEY = 'ecommerce_token';
const USER_KEY = 'ecommerce_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly apiUrl = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.auth}`;

  private readonly _currentUser = signal<AuthUser | null>(this.loadStoredUser());
  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._currentUser() !== null && !!this.getToken());

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http
      .post<GlobalResponse<LoginResponse>>(`${this.apiUrl}/login`, credentials)
      .pipe(
        map((res) => res.content),
        tap((loginRes) => {
          const user: AuthUser = {
            email: credentials.email,
            name: credentials.email.split('@')[0] || credentials.email,
            role: this.extractRoleFromJwt(loginRes.accessToken),
          };
          localStorage.setItem(TOKEN_KEY, loginRes.accessToken);
          localStorage.setItem(USER_KEY, JSON.stringify(user));
          this._currentUser.set(user);
        })
      );
  }

  logout(): void {
    this.http
      .post<GlobalResponse<void>>(`${this.apiUrl}/logout`, {})
      .pipe(finalize(() => this.clearSessionAndRedirect()))
      .subscribe({ error: () => {} });
  }

  clearSessionAndRedirect(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this._currentUser.set(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  private extractRoleFromJwt(token: string): string | undefined {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.role || payload.roles?.[0] || undefined;
    } catch {
      return undefined;
    }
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
