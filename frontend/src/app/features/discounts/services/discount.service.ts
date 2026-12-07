import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { GlobalResponse } from '../../../core/models/api-error.model';
import { DiscountParamRequest, DiscountParamResponse } from '../models/discount.model';

@Injectable({ providedIn: 'root' })
export class DiscountService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.discounts}`;

  getAll(): Observable<DiscountParamResponse[]> {
    return this.http
      .get<GlobalResponse<DiscountParamResponse[]>>(`${this.apiUrl}/get-all`)
      .pipe(map((res) => res.content ?? []));
  }

  create(request: DiscountParamRequest): Observable<DiscountParamResponse> {
    return this.http
      .post<GlobalResponse<DiscountParamResponse>>(`${this.apiUrl}/create`, request)
      .pipe(map((res) => res.content));
  }

  update(id: number, request: DiscountParamRequest): Observable<DiscountParamResponse> {
    return this.http
      .put<GlobalResponse<DiscountParamResponse>>(`${this.apiUrl}/update/${id}`, request)
      .pipe(map((res) => res.content));
  }
}
