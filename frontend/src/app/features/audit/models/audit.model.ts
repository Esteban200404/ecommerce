export interface AuditResponse {
  id: number;
  movementId: string;
  userId: number | null;
  action: string;
  oldValues: string | null;
  newValues: string | null;
  changedAt: string;
}
