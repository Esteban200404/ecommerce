export interface WarehouseRequest {
  name: string;
  description: string;
  location: string;
  status: boolean;
}

export interface WarehouseResponse {
  id: number;
  name: string;
  description: string;
  location: string;
  createdAt: string;
  updatedAt: string;
  status: boolean;
}
