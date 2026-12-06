export interface TypeRequest {
  name: string;
  description: string;
  status: boolean;
}

export interface TypeResponse {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  status: boolean;
}
