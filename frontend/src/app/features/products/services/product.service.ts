import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { ProductRequest, ProductResponse } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  // Listo para conectar al backend cuando se habilite el consumo HTTP
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.products}`;

  private mockData: ProductResponse[] = [
    {
      id: 1,
      code: 'PRD-001',
      name: 'Lámpara de Mesa Travertino',
      description: 'Luminaria cálida con base en piedra natural.',
      typeId: 1,
      typeName: 'Producto Físico',
      categoryId: 2,
      categoryName: 'Hogar y Diseño',
      unitMeasurementId: 1,
      unitMeasurementName: 'Unidad',
      minStock: '5',
      maxStock: '40',
      status: true,
      createdAt: '2026-12-01T10:00:00',
      updatedAt: '2026-12-05T10:00:00',
    },
    {
      id: 2,
      code: 'PRD-002',
      name: 'Audífonos Studio Minimal',
      description: 'Cancelación activa de ruido y acabado mate.',
      typeId: 2,
      typeName: 'Edición Limitada',
      categoryId: 1,
      categoryName: 'Electrónica',
      unitMeasurementId: 1,
      unitMeasurementName: 'Unidad',
      minStock: '10',
      maxStock: '80',
      status: true,
      createdAt: '2026-12-02T10:00:00',
      updatedAt: '2026-12-05T11:00:00',
    },
    {
      id: 3,
      code: 'PRD-003',
      name: 'Set Cerámica Artesanal',
      description: 'Juego de 4 piezas esmaltadas en tono arena.',
      typeId: 1,
      typeName: 'Producto Físico',
      categoryId: 2,
      categoryName: 'Hogar y Diseño',
      unitMeasurementId: 3,
      unitMeasurementName: 'Caja',
      minStock: '8',
      maxStock: '50',
      status: true,
      createdAt: '2026-12-03T10:00:00',
      updatedAt: '2026-12-05T12:00:00',
    },
    {
      id: 4,
      code: 'PRD-004',
      name: 'Cargador Inalámbrico Madera',
      description: 'Base de carga rápida con cubierta de nogal.',
      typeId: 1,
      typeName: 'Producto Físico',
      categoryId: 1,
      categoryName: 'Electrónica',
      unitMeasurementId: 1,
      unitMeasurementName: 'Unidad',
      minStock: '12',
      maxStock: '60',
      status: false,
      createdAt: '2026-11-25T10:00:00',
      updatedAt: '2026-12-02T09:00:00',
    },
  ];

  getAll(): Observable<ProductResponse[]> {
    // TODO: return this.http.get<ProductResponse[]>(`${this.apiUrl}/get-all`);
    return of([...this.mockData]);
  }

  create(
    request: ProductRequest,
    labels: { typeName: string; categoryName: string; unitMeasurementName: string }
  ): Observable<ProductResponse> {
    // TODO: return this.http.post<ProductResponse>(`${this.apiUrl}/create`, request);
    const now = new Date().toISOString();
    const created: ProductResponse = {
      id: Math.max(0, ...this.mockData.map((p) => p.id)) + 1,
      ...request,
      ...labels,
      createdAt: now,
      updatedAt: now,
    };
    this.mockData = [created, ...this.mockData];
    return of(created);
  }

  update(
    id: number,
    request: ProductRequest,
    labels: { typeName: string; categoryName: string; unitMeasurementName: string }
  ): Observable<ProductResponse> {
    // TODO: return this.http.put<ProductResponse>(`${this.apiUrl}/update/${id}`, request);
    const now = new Date().toISOString();
    let updated!: ProductResponse;
    this.mockData = this.mockData.map((item) => {
      if (item.id === id) {
        updated = { ...item, ...request, ...labels, updatedAt: now };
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
