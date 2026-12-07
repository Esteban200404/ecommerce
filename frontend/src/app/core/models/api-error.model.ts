export interface GlobalResponse<T> {
  timestamp: string;
  code: number;
  message: string;
  content: T;
}

export interface ApiError {
  timestamp?: string;
  code?: number;
  message: string;
  content?: null;
}
