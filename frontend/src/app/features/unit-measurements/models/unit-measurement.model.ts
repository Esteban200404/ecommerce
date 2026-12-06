export interface UnitMeasurementRequest {
  name: string;
  abbreviation: string;
  status: boolean;
}

export interface UnitMeasurementResponse {
  id: number;
  name: string;
  abbreviation: string;
  status: boolean;
}
