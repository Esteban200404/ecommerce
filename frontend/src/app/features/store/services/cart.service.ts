import { Injectable, computed, signal } from '@angular/core';
import { ProductResponse } from '../../products/models/product.model';
import { CartItem } from '../models/store.model';

const CART_KEY = 'ecommerce_cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CartItem[]>(this.loadStoredCart());
  readonly items = this._items.asReadonly();
  readonly drawerOpen = signal(false);

  readonly totalItems = computed(() =>
    this._items().reduce((acc, item) => acc + item.quantity, 0)
  );

  readonly subtotal = computed(() =>
    this._items().reduce((acc, item) => acc + (Number(item.product.price) || 0) * item.quantity, 0)
  );

  add(product: ProductResponse): void {
    const current = this._items();
    const existing = current.find((i) => i.product.id === product.id);
    if (existing) {
      this.updateQuantity(product.id, existing.quantity + 1);
      return;
    }
    this.persist([...current, { product, quantity: 1 }]);
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.remove(productId);
      return;
    }
    this.persist(
      this._items().map((i) => (i.product.id === productId ? { ...i, quantity } : i))
    );
  }

  remove(productId: number): void {
    this.persist(this._items().filter((i) => i.product.id !== productId));
  }

  clear(): void {
    this.persist([]);
  }

  private persist(items: CartItem[]): void {
    this._items.set(items);
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }

  private loadStoredCart(): CartItem[] {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  }
}
