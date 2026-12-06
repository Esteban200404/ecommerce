import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { WarehouseRequest, WarehouseResponse } from '../models/warehouse.model';

@Injectable({ providedIn: 'root' })
export class WarehouseService {
  // Listo para conectar al backend cuando se habilite el consumo HTTP
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.warehouses}`;

  private mockData: WarehouseResponse[] = [
    {
      id: 1,
      name: 'Bodega Central',
      description: 'Almacén principal de distribución nacional.',
      location: 'Zona Franca Norte, Bloque B',
      createdAt: '2026-12-01T09:00:00',
      updatedAt: '2026-12-05T10:00:00',
      status: true,
    },
    {
      id: 2,
      name: 'Punto Boutique Sur',
      description: 'Inventario de exhibición y entregas rápidas.',
      location: 'Av. Principal #45-18',
      createdAt: '2026-12-02T14:00:00',
      updatedAt: '2026-12-05T12:30:00',
      status: true,
    },
    {
      id: 3,
      name: 'Bodega Auxiliar',
      description: 'Almacenamiento temporal de excedentes.',
      location: 'Parque Industrial Km 4',
      createdAt: '2026-11-20T08:00:00',
      updatedAt: '2026-12-03T16:10:00',
      status: false,
    },
  ];

  getAll(): Observable<WarehouseResponse[]> {
    // TODO: return this.http.get<WarehouseResponse[]>(`${this.apiUrl}/get-all`);
    return of([...this.mockData]);
  }

  create(request: WarehouseRequest): Observable<WarehouseResponse> {
    // TODO: return this.http.post<WarehouseResponse>(`${this.apiUrl}/create`, request);
    const now = new Date().toISOString();
    const created: WarehouseResponse = {
      id: Math.max(0, ...this.mockData.map((w) => w.id)) + 1,
      ...request,
      createdAt: now,
      updatedAt: now,
    };
    this.mockData = [created, ...this.mockData];
    return of(created);
  }

  update(id: number, request: WarehouseRequest): Observable<WarehouseResponse> {
    // TODO: return this.http.put<WarehouseResponse>(`${this.apiUrl}/update/${id}`, request);
    const now = new Date().toISOString();
    let updated!: WarehouseResponse;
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
