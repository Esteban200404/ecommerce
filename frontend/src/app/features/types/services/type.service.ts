import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { TypeRequest, TypeResponse } from '../models/type.model';

@Injectable({ providedIn: 'root' })
export class TypeService {
  // Listo para conectar al backend cuando se habilite el consumo HTTP
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.types}`;

  private mockData: TypeResponse[] = [
    {
      id: 1,
      name: 'Producto Físico',
      description: 'Artículo tangible con control de stock en almacén.',
      createdAt: '2026-12-01T10:00:00',
      updatedAt: '2026-12-05T10:00:00',
      status: true,
    },
    {
      id: 2,
      name: 'Edición Limitada',
      description: 'Referencias exclusivas con inventario acotado.',
      createdAt: '2026-12-02T10:00:00',
      updatedAt: '2026-12-05T10:00:00',
      status: true,
    },
    {
      id: 3,
      name: 'Insumo Interno',
      description: 'Empaques y materiales no disponibles para venta directa.',
      createdAt: '2026-11-28T10:00:00',
      updatedAt: '2026-12-04T10:00:00',
      status: false,
    },
  ];

  getAll(): Observable<TypeResponse[]> {
    // TODO: return this.http.get<TypeResponse[]>(`${this.apiUrl}/get-all`);
    return of([...this.mockData]);
  }

  create(request: TypeRequest): Observable<TypeResponse> {
    // TODO: return this.http.post<TypeResponse>(`${this.apiUrl}/create`, request);
    const now = new Date().toISOString();
    const created: TypeResponse = {
      id: Math.max(0, ...this.mockData.map((t) => t.id)) + 1,
      ...request,
      createdAt: now,
      updatedAt: now,
    };
    this.mockData = [created, ...this.mockData];
    return of(created);
  }

  update(id: number, request: TypeRequest): Observable<TypeResponse> {
    // TODO: return this.http.put<TypeResponse>(`${this.apiUrl}/update/${id}`, request);
    const now = new Date().toISOString();
    let updated!: TypeResponse;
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
