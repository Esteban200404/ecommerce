export interface ProductRequest {
  code: string;
  name: string;
  description: string;
  typeId: number;
  categoryId: number;
  unitMeasurementId: number;
  minStock: string;
  maxStock: string;
  status: boolean;
}

export interface ProductResponse {
  id: number;
  code: string;
  name: string;
  description: string;
  typeId: number;
  typeName: string;
  categoryId: number;
  categoryName: string;
  unitMeasurementId: number;
  unitMeasurementName: string;
  minStock: string;
  maxStock: string;
  status: boolean;
  createdAt: string;
  updatedAt: string;
}
