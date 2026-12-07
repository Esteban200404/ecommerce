import { TestBed } from '@angular/core/testing';
import { ProductResponse } from '../../products/models/product.model';
import { CartService } from './cart.service';

describe('CartService', () => {
  let service: CartService;

  const sampleProduct: ProductResponse = {
    id: 1,
    code: 'PRD-001',
    name: 'Lámpara',
    description: 'Lámpara minimalista',
    type: { id: 1, name: 'Físico', description: '' },
    category: { id: 1, name: 'Hogar', description: '' },
    unitMeasurement: { id: 1, name: 'Unidad', abbreviation: 'UND' },
    minstock: '5',
    maxstock: '40',
    price: 100000,
    photo: '',
    status: true,
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('should add products and compute totalItems and subtotal', () => {
    service.add(sampleProduct);
    service.add(sampleProduct);

    expect(service.totalItems()).toBe(2);
    expect(service.subtotal()).toBe(200000);
  });

  it('should remove product when quantity is updated to 0', () => {
    service.add(sampleProduct);
    service.updateQuantity(1, 0);

    expect(service.items().length).toBe(0);
    expect(service.subtotal()).toBe(0);
  });

  it('should clear cart', () => {
    service.add(sampleProduct);
    service.clear();

    expect(service.totalItems()).toBe(0);
  });
});
