import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { GlobalResponse } from '../../../core/models/api-error.model';
import { ProductRequest, ProductResponse } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.products}`;

  getAll(): Observable<ProductResponse[]> {
    return this.http
      .get<GlobalResponse<ProductResponse[]>>(`${this.apiUrl}/get-all`)
      .pipe(map((res) => res.content ?? []));
  }

  create(request: ProductRequest): Observable<ProductResponse> {
    return this.http
      .post<GlobalResponse<ProductResponse>>(`${this.apiUrl}/create`, request)
      .pipe(map((res) => res.content));
  }

  update(id: number, request: ProductRequest): Observable<ProductResponse> {
    return this.http
      .put<GlobalResponse<ProductResponse>>(`${this.apiUrl}/update/${id}`, request)
      .pipe(map((res) => res.content));
  }

  delete(id: number): Observable<void> {
    return this.http
      .delete<GlobalResponse<void>>(`${this.apiUrl}/delete/${id}`)
      .pipe(map(() => void 0));
  }
}
