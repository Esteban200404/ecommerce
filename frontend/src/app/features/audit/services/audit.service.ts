import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API_CONFIG } from '../../../core/config/api.config';
import { GlobalResponse } from '../../../core/models/api-error.model';
import { AuditResponse } from '../models/audit.model';

@Injectable({ providedIn: 'root' })
export class AuditService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.audit}`;

  getAll(): Observable<AuditResponse[]> {
    return this.http
      .get<GlobalResponse<AuditResponse[]>>(`${this.apiUrl}/get-all`)
      .pipe(map((res) => res.content ?? []));
  }
}
