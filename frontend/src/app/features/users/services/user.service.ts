import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { UserRequest, UserResponse } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  // Listo para conectar al backend cuando se habilite el consumo HTTP
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.users}`;

  private mockData: UserResponse[] = [
    {
      id: 1,
      name: 'Esteban Admin',
      email: 'admin@ecommerce.com',
      role: 'ADMIN',
      status: true,
      createdAt: '2026-12-01T09:00:00',
    },
    {
      id: 2,
      name: 'Camila Rojas',
      email: 'camila@ecommerce.com',
      role: 'OPERATOR',
      status: true,
      createdAt: '2026-12-02T11:15:00',
    },
    {
      id: 3,
      name: 'Andrés Morales',
      email: 'andres@ecommerce.com',
      role: 'VIEWER',
      status: false,
      createdAt: '2026-11-28T16:40:00',
    },
  ];

  getAll(): Observable<UserResponse[]> {
    // TODO: return this.http.get<UserResponse[]>(`${this.apiUrl}/get-all`);
    return of([...this.mockData]);
  }

  create(request: UserRequest): Observable<UserResponse> {
    // TODO: return this.http.post<UserResponse>(`${this.apiUrl}/create`, request);
    const created: UserResponse = {
      id: Math.max(0, ...this.mockData.map((u) => u.id)) + 1,
      name: request.name,
      email: request.email,
      role: request.role,
      status: request.status,
      createdAt: new Date().toISOString(),
    };
    this.mockData = [created, ...this.mockData];
    return of(created);
  }

  update(id: number, request: UserRequest): Observable<UserResponse> {
    // TODO: return this.http.put<UserResponse>(`${this.apiUrl}/update/${id}`, request);
    let updated!: UserResponse;
    this.mockData = this.mockData.map((item) => {
      if (item.id === id) {
        updated = { ...item, name: request.name, email: request.email, role: request.role, status: request.status };
        return updated;
      }
      return item;
    });
    return of(updated);
  }

  delete(id: number): Observable<void> {
    // TODO: return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
    this.mockData = this.mockData.filter((item) => item.id !== id);
    return of(void 0);
  }
}
