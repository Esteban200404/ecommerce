export interface StoreProduct {
  id: number;
  code: string;
  name: string;
  description: string;
  categoryName: string;
  typeName: string;
  unitMeasurementName: string;
  price: number;
  availableStock: number;
}

export interface CartItem {
  product: StoreProduct;
  quantity: number;
}

export interface PurchaseMovementItemRequest {
  productId: number;
  quantity: number;
  unitPrice: number;
}

/**
 * Payload preparado para conectar con la futura entidad de movimientos / órdenes en el backend.
 */
export interface PurchaseMovementRequest {
  userId: number;
  movementType: 'SALE';
  notes?: string;
  total: number;
  items: PurchaseMovementItemRequest[];
}

export interface PurchaseMovementResponse {
  reference: string;
  createdAt: string;
  total: number;
  itemsCount: number;
  status: 'REGISTERED';
}
