import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { GlobalResponse } from '../../../core/models/api-error.model';
import { MovementResponse } from '../../store/models/store.model';
import { MovementAuditResponse, TopCustomerResponse, TopProductResponse } from '../models/movement-audit.model';

@Injectable({ providedIn: 'root' })
export class MovementAuditService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.movements}`;

  getAll(): Observable<MovementAuditResponse[]> {
    return this.http
      .get<GlobalResponse<MovementAuditResponse[]>>(`${this.apiUrl}/get-all`)
      .pipe(map((res) => res.content ?? []));
  }

  getByReference(reference: string): Observable<MovementResponse> {
    return this.http
      .get<GlobalResponse<MovementResponse>>(`${this.apiUrl}/get/${reference}`)
      .pipe(map((res) => res.content));
  }

  getTopProducts(): Observable<TopProductResponse[]> {
    return this.http
      .get<GlobalResponse<TopProductResponse[]>>(`${this.apiUrl}/reports/top-products`)
      .pipe(map((res) => res.content ?? []));
  }

  getTopCustomers(): Observable<TopCustomerResponse[]> {
    return this.http
      .get<GlobalResponse<TopCustomerResponse[]>>(`${this.apiUrl}/reports/top-customers`)
      .pipe(map((res) => res.content ?? []));
  }
}
