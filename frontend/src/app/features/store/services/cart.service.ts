import { Injectable, computed, signal } from '@angular/core';
import { ProductResponse } from '../../products/models/product.model';
import { CartItem } from '../models/store.model';

const CART_KEY = 'ecommerce_cart';
const RANDOM_KEY = 'ecommerce_cart_random';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CartItem[]>(this.loadStoredCart());
  private readonly _isRandomOrder = signal<boolean>(this.loadStoredRandom());

  readonly items = this._items.asReadonly();
  readonly isRandomOrder = this._isRandomOrder.asReadonly();
  readonly drawerOpen = signal(false);

  readonly totalItems = computed(() =>
    this._items().reduce((acc, item) => acc + item.quantity, 0)
  );

  readonly subtotal = computed(() =>
    this._items().reduce((acc, item) => acc + (Number(item.product.price) || 0) * item.quantity, 0)
  );

  setRandomCart(products: ProductResponse[]): void {
    const randomItems: CartItem[] = products.map((product) => ({ product, quantity: 1 }));
    this.persist(randomItems, true);
  }

  add(product: ProductResponse): void {
    const current = this._items();
    const existing = current.find((i) => i.product.id === product.id);
    if (existing) {
      this.updateQuantity(product.id, existing.quantity + 1);
      return;
    }
    // Agregar productos manualmente desactiva el modo pedido aleatorio
    this.persist([...current, { product, quantity: 1 }], false);
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.remove(productId);
      return;
    }
    this.persist(
      this._items().map((i) => (i.product.id === productId ? { ...i, quantity } : i)),
      false
    );
  }

  remove(productId: number): void {
    this.persist(
      this._items().filter((i) => i.product.id !== productId),
      false
    );
  }

  clear(): void {
    this.persist([], false);
  }

  private persist(items: CartItem[], isRandom: boolean): void {
    this._items.set(items);
    this._isRandomOrder.set(isRandom && items.length > 0);
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    localStorage.setItem(RANDOM_KEY, String(isRandom && items.length > 0));
  }

  private loadStoredCart(): CartItem[] {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  }

  private loadStoredRandom(): boolean {
    return localStorage.getItem(RANDOM_KEY) === 'true';
  }
}
