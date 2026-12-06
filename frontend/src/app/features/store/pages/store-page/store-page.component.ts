import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  ArrowRight,
  CheckCircle2,
  LayoutDashboard,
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
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { PurchaseMovementResponse, StoreProduct } from '../../models/store.model';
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
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly animation = inject(AnimationService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private gsapCtx?: gsap.Context;

  protected readonly products = signal<StoreProduct[]>([]);
  protected readonly selectedCategory = signal('Todos');
  protected readonly searchTerm = signal('');
  protected readonly checkoutModalOpen = signal(false);
  protected readonly checkoutNote = signal('');
  protected readonly lastOrder = signal<PurchaseMovementResponse | null>(null);

  protected readonly categories = computed(() => {
    const unique = new Set(this.products().map((p) => p.categoryName));
    return ['Todos', ...Array.from(unique)];
  });

  protected readonly filteredProducts = computed(() => {
    const cat = this.selectedCategory();
    const term = this.searchTerm().trim().toLowerCase();
    return this.products().filter((p) => {
      const matchesCat = cat === 'Todos' || p.categoryName === cat;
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
  protected readonly SearchIcon = Search;
  protected readonly PlusIcon = Plus;
  protected readonly MinusIcon = Minus;
  protected readonly CloseIcon = X;
  protected readonly ArrowRightIcon = ArrowRight;
  protected readonly CheckIcon = CheckCircle2;

  ngOnInit(): void {
    this.checkoutService.getCatalog().subscribe((items) => this.products.set(items));

    // Si regresa del login tras pulsar comprar, abre automáticamente la confirmación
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

  protected addToCart(product: StoreProduct): void {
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
    const user = this.authService.currentUser();
    if (!user) return;

    this.checkoutService
      .registerPurchase({
        userId: user.id,
        movementType: 'SALE',
        notes: this.checkoutNote().trim() || undefined,
        total: this.cart.subtotal(),
        items: this.cart.items().map((i) => ({
          productId: i.product.id,
          quantity: i.quantity,
          unitPrice: i.product.price,
        })),
      })
      .subscribe((response) => {
        this.lastOrder.set(response);
        this.checkoutNote.set('');
        this.cart.clear();
      });
  }

  protected closeCheckoutModal(): void {
    this.checkoutModalOpen.set(false);
    this.lastOrder.set(null);
  }

  protected formatCurrency(value: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(value);
  }
}
