import { CategoryResponse } from '../../categories/models/category.model';
import { TypeResponse } from '../../types/models/type.model';
import { UnitMeasurementResponse } from '../../unit-measurements/models/unit-measurement.model';

export interface ProductWarehouseRequest {
  warehouseId: number;
  currentStock: number;
  commitedStock: number;
}

export interface ProductRequest {
  id?: number;
  code: string;
  name: string;
  description: string;
  typeId: number;
  categoryId: number;
  unitMeasurementId: number;
  minstock: string;
  maxstock: string;
  price: number;
  photo: string;
  status: boolean;
  productWarehouseRequests: ProductWarehouseRequest[];
}

export interface ProductResponse {
  id: number;
  code: string;
  name: string;
  description: string;
  type: Pick<TypeResponse, 'id' | 'name' | 'description'>;
  category: Pick<CategoryResponse, 'id' | 'name' | 'description'>;
  unitMeasurement: Pick<UnitMeasurementResponse, 'id' | 'name' | 'abbreviation'>;
  minstock: string;
  maxstock: string;
  price: number;
  photo: string;
  status: boolean;
}
