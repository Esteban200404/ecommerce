import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { GlobalResponse } from '../../../core/models/api-error.model';
import { ProductResponse } from '../../products/models/product.model';
import { ProductService } from '../../products/services/product.service';
import { MovementRequest, MovementResponse } from '../models/store.model';

export interface DiscountStatusResponse {
  used: boolean;
  hasActivePromo: boolean;
  promoDiscountPercentage: number;
  frequentCustomerBonus: number;
}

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

  buyRandom(): Observable<MovementResponse> {
    return this.http
      .post<GlobalResponse<MovementResponse>>(`${this.movementsUrl}/buy-random`, {})
      .pipe(map((res) => res.content));
  }

  getRandomPreview(): Observable<ProductResponse[]> {
    return this.http
      .get<GlobalResponse<ProductResponse[]>>(`${this.movementsUrl}/random-preview`)
      .pipe(map((res) => res.content ?? []));
  }

  getRandomStatus(): Observable<DiscountStatusResponse> {
    return this.http
      .get<GlobalResponse<DiscountStatusResponse>>(`${this.movementsUrl}/random-status`)
      .pipe(
        map((res) =>
          res.content ?? {
            used: false,
            hasActivePromo: false,
            promoDiscountPercentage: 0,
            frequentCustomerBonus: 0,
          }
        )
      );
  }

  getByReference(reference: string): Observable<MovementResponse> {
    return this.http
      .get<GlobalResponse<MovementResponse>>(`${this.movementsUrl}/get/${reference}`)
      .pipe(map((res) => res.content));
  }
}
