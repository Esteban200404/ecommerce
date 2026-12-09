import { ProductResponse } from '../../products/models/product.model';

export interface CartItem {
  product: ProductResponse;
  quantity: number;
}

export interface MovementRequest {
  productId: number;
  quantity: number;
  randomOrder?: boolean;
}

export interface MovementProductResponse {
  productResponse: ProductResponse;
  quantity: number;
  unitaryPrice: number;
  subtotal: number;
  discountAmount: number;
  totalPrice: number;
}

export interface MovementResponse {
  message: string;
  subtotal: number;
  discountPercentage: number;
  discountAmount: number;
  totalPrice: number;
  movementProducts: MovementProductResponse[];
}
