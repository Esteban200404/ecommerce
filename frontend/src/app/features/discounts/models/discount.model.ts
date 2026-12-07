export interface DiscountParamRequest {
  discount: number;
  initialDate: string;
  finalDate: string;
  status: boolean;
}

export interface DiscountParamResponse {
  id: number;
  discount: number;
  initialDate: string;
  finalDate: string;
  status: boolean;
  createAt: string;
}
