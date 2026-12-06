import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { CategoryRequest, CategoryResponse } from '../models/category.model';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  // Listo para conectar al backend cuando se habilite el consumo HTTP
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.categories}`;

  private mockData: CategoryResponse[] = [
    {
      id: 1,
      name: 'Electrónica',
      description: 'Dispositivos, audio y accesorios tecnológicos.',
      createdAt: '2026-12-01T10:00:00',
      updatedAt: '2026-12-05T14:20:00',
      status: true,
    },
    {
      id: 2,
      name: 'Hogar y Diseño',
      description: 'Artículos de decoración y mobiliario minimalista.',
      createdAt: '2026-12-02T11:30:00',
      updatedAt: '2026-12-05T15:00:00',
      status: true,
    },
    {
      id: 3,
      name: 'Temporada Anterior',
      description: 'Referencias archivadas fuera de catálogo vigente.',
      createdAt: '2026-11-15T09:00:00',
      updatedAt: '2026-12-01T08:45:00',
      status: false,
    },
  ];

  getAll(): Observable<CategoryResponse[]> {
    // TODO: return this.http.get<CategoryResponse[]>(`${this.apiUrl}/get-all`);
    return of([...this.mockData]);
  }

  create(request: CategoryRequest): Observable<CategoryResponse> {
    // TODO: return this.http.post<CategoryResponse>(`${this.apiUrl}/create`, request);
    const now = new Date().toISOString();
    const created: CategoryResponse = {
      id: Math.max(0, ...this.mockData.map((c) => c.id)) + 1,
      ...request,
      createdAt: now,
      updatedAt: now,
    };
    this.mockData = [created, ...this.mockData];
    return of(created);
  }

  update(id: number, request: CategoryRequest): Observable<CategoryResponse> {
    // TODO: return this.http.put<CategoryResponse>(`${this.apiUrl}/update/${id}`, request);
    const now = new Date().toISOString();
    let updated!: CategoryResponse;
    this.mockData = this.mockData.map((item) => {
      if (item.id === id) {
        updated = { ...item, ...request, updatedAt: now };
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
