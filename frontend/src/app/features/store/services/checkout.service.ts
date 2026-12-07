import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { GlobalResponse } from '../../../core/models/api-error.model';
import { ProductResponse } from '../../products/models/product.model';
import { ProductService } from '../../products/services/product.service';
import { MovementRequest, MovementResponse } from '../models/store.model';

@Injectable({ providedIn: 'root' })
export class CheckoutService {
  private readonly http = inject(HttpClient);
  private readonly productService = inject(ProductService);
  private readonly movementsUrl = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.movements}`;

  getCatalog(): Observable<ProductResponse[]> {
    return this.productService.getAll().pipe(
      map((products) => products.filter((p) => p.status !== false))
    );
  }

  buy(requests: MovementRequest[]): Observable<MovementResponse> {
    return this.http
      .post<GlobalResponse<MovementResponse>>(`${this.movementsUrl}/buy`, requests)
      .pipe(map((res) => res.content));
  }

  getByReference(reference: string): Observable<MovementResponse> {
    return this.http
      .get<GlobalResponse<MovementResponse>>(`${this.movementsUrl}/get/${reference}`)
      .pipe(map((res) => res.content));
  }
}
