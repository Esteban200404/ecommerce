import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { GlobalResponse } from '../../../core/models/api-error.model';
import { TypeRequest, TypeResponse } from '../models/type.model';

@Injectable({ providedIn: 'root' })
export class TypeService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.types}`;

  getAll(): Observable<TypeResponse[]> {
    return this.http
      .get<GlobalResponse<TypeResponse[]>>(`${this.apiUrl}/get-all`)
      .pipe(map((res) => res.content ?? []));
  }

  create(request: TypeRequest): Observable<TypeResponse> {
    return this.http
      .post<GlobalResponse<TypeResponse>>(`${this.apiUrl}/create`, request)
      .pipe(map((res) => res.content));
  }

  update(id: number, request: TypeRequest): Observable<TypeResponse> {
    return this.http
      .put<GlobalResponse<TypeResponse>>(`${this.apiUrl}/update/${id}`, request)
      .pipe(map((res) => res.content));
  }

  delete(id: number): Observable<void> {
    return this.http
      .delete<GlobalResponse<void>>(`${this.apiUrl}/delete/${id}`)
      .pipe(map(() => void 0));
  }
}
