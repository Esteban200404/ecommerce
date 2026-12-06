export interface CategoryRequest {
  name: string;
  description: string;
  status: boolean;
}

export interface CategoryResponse {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  status: boolean;
}
