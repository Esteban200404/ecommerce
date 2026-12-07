import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const notification = inject(NotificationService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        authService.clearSessionAndRedirect();
      }
      const backendMessage =
        error.error?.message ||
        (error.status === 0
          ? 'No se pudo conectar con el servidor (http://localhost:8080).'
          : `Error HTTP ${error.status}`);
      notification.error(backendMessage);
      return throwError(() => error);
    })
  );
};
