import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  ArrowRight,
  CheckCircle2,
  LayoutDashboard,
  LogOut,
  LucideAngularModule,
  Minus,
  Package2,
  Plus,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-angular';
import { AnimationService } from '../../../../core/services/animation.service';
import { AuthService } from '../../../../core/services/auth.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { ProductResponse } from '../../../products/models/product.model';
import { MovementResponse } from '../../models/store.model';
import { CartService } from '../../services/cart.service';
import { CheckoutService } from '../../services/checkout.service';

@Component({
  selector: 'app-store-page',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, ModalComponent],
  templateUrl: './store-page.component.html',
})
export class StorePageComponent implements OnInit, AfterViewInit, OnDestroy {
  protected readonly authService = inject(AuthService);
  protected readonly cart = inject(CartService);
  private readonly checkoutService = inject(CheckoutService);
  private readonly notifications = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly animation = inject(AnimationService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private gsapCtx?: gsap.Context;

  protected readonly products = signal<ProductResponse[]>([]);
  protected readonly selectedCategory = signal('Todos');
  protected readonly searchTerm = signal('');
  protected readonly checkoutModalOpen = signal(false);
  protected readonly submitting = signal(false);
  protected readonly lastOrder = signal<MovementResponse | null>(null);

  protected readonly categories = computed(() => {
    const unique = new Set(this.products().map((p) => p.category?.name || 'General'));
    return ['Todos', ...Array.from(unique)];
  });

  protected readonly filteredProducts = computed(() => {
    const cat = this.selectedCategory();
    const term = this.searchTerm().trim().toLowerCase();
    return this.products().filter((p) => {
      const catName = p.category?.name || 'General';
      const matchesCat = cat === 'Todos' || catName === cat;
      const matchesTerm =
        !term ||
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.code.toLowerCase().includes(term);
      return matchesCat && matchesTerm;
    });
  });

  protected readonly BrandIcon = Package2;
  protected readonly CartIcon = ShoppingBag;
  protected readonly UserIcon = User;
  protected readonly DashboardIcon = LayoutDashboard;
  protected readonly LogoutIcon = LogOut;
  protected readonly SearchIcon = Search;
  protected readonly PlusIcon = Plus;
  protected readonly MinusIcon = Minus;
  protected readonly CloseIcon = X;
  protected readonly ArrowRightIcon = ArrowRight;
  protected readonly CheckIcon = CheckCircle2;

  ngOnInit(): void {
    this.checkoutService.getCatalog().subscribe((items) => this.products.set(items));

    if (
      this.route.snapshot.queryParamMap.get('checkout') === 'true' &&
      this.authService.isAuthenticated() &&
      this.cart.totalItems() > 0
    ) {
      this.checkoutModalOpen.set(true);
      this.router.navigate([], { queryParams: {}, replaceUrl: true });
    }
  }

  ngAfterViewInit(): void {
    this.gsapCtx = this.animation.animatePageEnter(this.host.nativeElement);
  }

  ngOnDestroy(): void {
    this.gsapCtx?.revert();
  }

  protected addToCart(product: ProductResponse): void {
    this.cart.add(product);
    this.cart.drawerOpen.set(true);
  }

  protected proceedToCheckout(): void {
    this.cart.drawerOpen.set(false);
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login'], {
        queryParams: { returnUrl: '/store', checkout: 'true' },
      });
      return;
    }
    this.lastOrder.set(null);
    this.checkoutModalOpen.set(true);
  }

  protected confirmPurchase(): void {
    this.submitting.set(true);
    const payload = this.cart.items().map((i) => ({
      productId: i.product.id,
      quantity: i.quantity,
    }));

    this.checkoutService.buy(payload).subscribe({
      next: (response) => {
        this.submitting.set(false);
        this.lastOrder.set(response);
        this.cart.clear();
        this.notifications.success('Compra registrada correctamente');
      },
      error: () => {
        this.submitting.set(false);
      },
    });
  }

  protected closeCheckoutModal(): void {
    this.checkoutModalOpen.set(false);
    this.lastOrder.set(null);
  }

  protected getPhotoSrc(photo: string | null | undefined): string | null {
    if (!photo) return null;
    if (photo.startsWith('data:') || photo.startsWith('http')) {
      return photo;
    }
    return `data:image/png;base64,${photo}`;
  }

  protected formatCurrency(value: number | undefined): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(Number(value) || 0);
  }
}
