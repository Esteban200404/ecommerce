import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  const buildJwt = (payload: object): string =>
    `header.${btoa(JSON.stringify(payload))}.signature`;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should authenticate ADMIN and resolve /dashboard as default route', () => {
    const adminToken = buildJwt({ sub: 'admin@ecommerce.com', roles: ['ROLE_ADMIN'] });

    service.login({ email: 'admin@ecommerce.com', password: 'Admin123*' }).subscribe();

    const req = httpMock.expectOne('/api/auth/login');
    expect(req.request.method).toBe('POST');
    req.flush({
      timestamp: '2026-12-07T00:00:00',
      code: 200,
      message: 'Operación exitosa',
      content: { accessToken: adminToken, tokenType: 'Bearer' },
    });

    expect(service.isAuthenticated()).toBeTrue();
    expect(service.isAdmin()).toBeTrue();
    expect(service.getDefaultRoute()).toBe('/dashboard');
  });

  it('should authenticate DEFAULT user and resolve /store as default route', () => {
    const clientToken = buildJwt({ sub: 'cliente@ecommerce.com', roles: ['ROLE_DEFAULT'] });

    service.login({ email: 'cliente@ecommerce.com', password: 'Cliente123*' }).subscribe();

    const req = httpMock.expectOne('/api/auth/login');
    req.flush({
      timestamp: '2026-12-07T00:00:00',
      code: 200,
      message: 'Operación exitosa',
      content: { accessToken: clientToken, tokenType: 'Bearer' },
    });

    expect(service.isAuthenticated()).toBeTrue();
    expect(service.isAdmin()).toBeFalse();
    expect(service.getDefaultRoute()).toBe('/store');
  });
});
