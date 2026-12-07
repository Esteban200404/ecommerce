import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { GlobalResponse } from '../../../core/models/api-error.model';
import { UserRequest, UserResponse } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.users}`;

  getAll(): Observable<UserResponse[]> {
    return this.http
      .get<GlobalResponse<UserResponse[]>>(`${this.apiUrl}/get-all`)
      .pipe(map((res) => res.content ?? []));
  }

  create(request: UserRequest): Observable<UserResponse> {
    return this.http
      .post<GlobalResponse<UserResponse>>(`${this.apiUrl}/create`, request)
      .pipe(map((res) => res.content));
  }

  update(id: number, request: Partial<UserRequest>): Observable<UserResponse> {
    return this.http
      .put<GlobalResponse<UserResponse>>(`${this.apiUrl}/update/${id}`, request)
      .pipe(map((res) => res.content));
  }

  delete(id: number): Observable<void> {
    return this.http
      .delete<GlobalResponse<void>>(`${this.apiUrl}/delete/${id}`)
      .pipe(map(() => void 0));
  }
}
