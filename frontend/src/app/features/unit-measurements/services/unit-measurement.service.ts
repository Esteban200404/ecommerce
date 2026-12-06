import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { UnitMeasurementRequest, UnitMeasurementResponse } from '../models/unit-measurement.model';

@Injectable({ providedIn: 'root' })
export class UnitMeasurementService {
  // Listo para conectar al backend cuando se habilite el consumo HTTP
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.unitMeasurements}`;

  private mockData: UnitMeasurementResponse[] = [
    { id: 1, name: 'Unidad', abbreviation: 'UND', status: true },
    { id: 2, name: 'Kilogramo', abbreviation: 'KG', status: true },
    { id: 3, name: 'Caja', abbreviation: 'CJ', status: true },
    { id: 4, name: 'Litro', abbreviation: 'L', status: false },
  ];

  getAll(): Observable<UnitMeasurementResponse[]> {
    // TODO: return this.http.get<UnitMeasurementResponse[]>(`${this.apiUrl}/get-all`);
    return of([...this.mockData]);
  }

  create(request: UnitMeasurementRequest): Observable<UnitMeasurementResponse> {
    // TODO: return this.http.post<UnitMeasurementResponse>(`${this.apiUrl}/create`, request);
    const created: UnitMeasurementResponse = {
      id: Math.max(0, ...this.mockData.map((u) => u.id)) + 1,
      ...request,
    };
    this.mockData = [created, ...this.mockData];
    return of(created);
  }

  update(id: number, request: UnitMeasurementRequest): Observable<UnitMeasurementResponse> {
    // TODO: return this.http.put<UnitMeasurementResponse>(`${this.apiUrl}/update/${id}`, request);
    let updated!: UnitMeasurementResponse;
    this.mockData = this.mockData.map((item) => {
      if (item.id === id) {
        updated = { ...item, ...request };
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
