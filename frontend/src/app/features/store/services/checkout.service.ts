import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { PurchaseMovementRequest, PurchaseMovementResponse, StoreProduct } from '../models/store.model';

@Injectable({ providedIn: 'root' })
export class CheckoutService {
  // Listo para conectar al backend cuando se cree la entidad de movimientos / órdenes
  private readonly http = inject(HttpClient);
  private readonly movementsUrl = `${API_CONFIG.baseUrl}/movements`;

  getCatalog(): Observable<StoreProduct[]> {
    // TODO: Reemplazar con consumo real de /products/get-all cuando se habilite el backend
    return of([
      {
        id: 1,
        code: 'PRD-001',
        name: 'Lámpara de Mesa Travertino',
        description: 'Luminaria cálida con base en piedra natural tallada a mano.',
        categoryName: 'Hogar y Diseño',
        typeName: 'Producto Físico',
        unitMeasurementName: 'Unidad',
        price: 185000,
        availableStock: 18,
      },
      {
        id: 2,
        code: 'PRD-002',
        name: 'Audífonos Studio Minimal',
        description: 'Cancelación activa de ruido, acabado mate y 32h de batería.',
        categoryName: 'Electrónica',
        typeName: 'Edición Limitada',
        unitMeasurementName: 'Unidad',
        price: 420000,
        availableStock: 12,
      },
      {
        id: 3,
        code: 'PRD-003',
        name: 'Set Cerámica Artesanal',
        description: 'Juego de 4 piezas esmaltadas en tono arena y textura orgánica.',
        categoryName: 'Hogar y Diseño',
        typeName: 'Producto Físico',
        unitMeasurementName: 'Caja',
        price: 145000,
        availableStock: 24,
      },
      {
        id: 4,
        code: 'PRD-004',
        name: 'Cargador Inalámbrico Nogal',
        description: 'Base de carga rápida magnética con cubierta en madera natural.',
        categoryName: 'Electrónica',
        typeName: 'Producto Físico',
        unitMeasurementName: 'Unidad',
        price: 110000,
        availableStock: 30,
      },
    ]);
  }

  registerPurchase(request: PurchaseMovementRequest): Observable<PurchaseMovementResponse> {
    // TODO: Descomentar cuando exista la entidad de movimientos en el backend:
    // return this.http.post<PurchaseMovementResponse>(`${this.movementsUrl}/create`, request);

    const ref = `MOV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    return of({
      reference: ref,
      createdAt: new Date().toISOString(),
      total: request.total,
      itemsCount: request.items.reduce((sum, i) => sum + i.quantity, 0),
      status: 'REGISTERED',
    });
  }
}
