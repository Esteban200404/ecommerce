import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { GlobalResponse } from '../../../core/models/api-error.model';
import { UnitMeasurementRequest, UnitMeasurementResponse } from '../models/unit-measurement.model';

@Injectable({ providedIn: 'root' })
export class UnitMeasurementService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.unitMeasurements}`;

  getAll(): Observable<UnitMeasurementResponse[]> {
    return this.http
      .get<GlobalResponse<UnitMeasurementResponse[]>>(`${this.apiUrl}/get-all`)
      .pipe(map((res) => res.content ?? []));
  }

  create(request: UnitMeasurementRequest): Observable<UnitMeasurementResponse> {
    return this.http
      .post<GlobalResponse<UnitMeasurementResponse>>(`${this.apiUrl}/create`, request)
      .pipe(map((res) => res.content));
  }

  update(id: number, request: UnitMeasurementRequest): Observable<UnitMeasurementResponse> {
    return this.http
      .put<GlobalResponse<UnitMeasurementResponse>>(`${this.apiUrl}/update/${id}`, request)
      .pipe(map((res) => res.content));
  }

  delete(id: number): Observable<void> {
    return this.http
      .delete<GlobalResponse<void>>(`${this.apiUrl}/delete/${id}`)
      .pipe(map(() => void 0));
  }
}
