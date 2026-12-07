export type UserRole = 'ADMIN' | 'DEFAULT';

export interface UserRequest {
  name: string;
  email: string;
  password: string;
  active: boolean;
  role: UserRole;
}

export interface UserResponse {
  id: number;
  name: string;
  email: string;
  active: boolean;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}
