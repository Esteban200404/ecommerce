export type MovementType = 'CREATED' | 'BOUGHT';

export interface MovementAuditResponse {
  id: string;
  reference: string;
  movementType: MovementType;
  movementTypeLabel: string;
  productCode: string;
  productName: string;
  warehouseName: string;
  userName: string;
  userEmail: string;
  quantity: number;
  productPrice: number;
  discountPercentage: number | null;
  discountAmount: number | null;
  finalPrice: number | null;
  description: string;
  createdAt: string;
}

export interface TopProductResponse {
  productId: number;
  productCode: string;
  productName: string;
  categoryName: string;
  totalUnitsSold: number;
  totalRevenue: number;
}

export interface TopCustomerResponse {
  userId: number;
  userName: string;
  userEmail: string;
  purchaseCount: number;
  totalItemsBought: number;
  totalSpent: number;
}
