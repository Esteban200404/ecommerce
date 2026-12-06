export interface UserRequest {
  name: string;
  email: string;
  password?: string;
  role: string;
  status: boolean;
}

export interface UserResponse {
  id: number;
  name: string;
  email: string;
  role: string;
  status: boolean;
  createdAt: string;
}
