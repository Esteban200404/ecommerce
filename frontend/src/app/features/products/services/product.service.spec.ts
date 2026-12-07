import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProductService } from './product.service';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should send query params when searching products by criteria', () => {
    service.search({ name: 'Lámpara', categoryId: 2, minPrice: 100000, status: true }).subscribe((res) => {
      expect(res.length).toBe(1);
    });

    const req = httpMock.expectOne(
      (r) =>
        r.url === '/api/product/search' &&
        r.params.get('name') === 'Lámpara' &&
        r.params.get('categoryId') === '2' &&
        r.params.get('minPrice') === '100000' &&
        r.params.get('status') === 'true'
    );
    expect(req.request.method).toBe('GET');
    req.flush({
      timestamp: '2026-12-07T00:00:00',
      code: 200,
      message: 'Operación exitosa',
      content: [{ id: 1, name: 'Lámpara' }],
    });
  });
});
