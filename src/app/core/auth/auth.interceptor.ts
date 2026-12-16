import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { AUTH_CONFIG } from './auth.config';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const { apiUrl } = inject(AUTH_CONFIG);
  const token = inject(AuthService).accessToken();
  if (
    token &&
    (req.url.startsWith(apiUrl) || req.url.startsWith(environment.apiUrl)) &&
    !req.url.includes('/connect/token') &&
    !req.headers.has('Authorization')
  ) {
    return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
  }
  return next(req);
};
