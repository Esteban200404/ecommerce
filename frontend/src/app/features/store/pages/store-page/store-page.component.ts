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
  Sparkles,
  User,
  X,
} from 'lucide-angular';
import { AnimationService } from '../../../../core/services/animation.service';
import { AuthService } from '../../../../core/services/auth.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { CategoryResponse } from '../../../categories/models/category.model';
import { CategoryService } from '../../../categories/services/category.service';
import { ProductResponse } from '../../../products/models/product.model';
import { ProductService } from '../../../products/services/product.service';
import { TypeResponse } from '../../../types/models/type.model';
import { TypeService } from '../../../types/services/type.service';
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
  private readonly productService = inject(ProductService);
  private readonly categoryService = inject(CategoryService);
  private readonly typeService = inject(TypeService);
  private readonly notifications = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly animation = inject(AnimationService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private gsapCtx?: gsap.Context;

  protected readonly products = signal<ProductResponse[]>([]);
  protected readonly categories = signal<CategoryResponse[]>([]);
  protected readonly types = signal<TypeResponse[]>([]);
  protected readonly selectedCategoryId = signal<number | undefined>(undefined);
  protected readonly selectedTypeId = signal<number | undefined>(undefined);
  protected readonly searchTerm = signal('');
  protected readonly minPrice = signal<number | undefined>(undefined);
  protected readonly maxPrice = signal<number | undefined>(undefined);
  protected readonly checkoutModalOpen = signal(false);
  protected readonly submitting = signal(false);
  protected readonly randomOrderUsed = signal(false);
  protected readonly hasActivePromo = signal(false);
  protected readonly promoDiscountPercentage = signal(0);
  protected readonly frequentCustomerBonus = signal(0);
  protected readonly lastOrder = signal<MovementResponse | null>(null);

  protected readonly appliedDiscountPercentage = computed(() => {
    if (!this.hasActivePromo()) return 0;
    const base = this.cart.isRandomOrder() ? 50 : this.promoDiscountPercentage();
    return Math.min(100, base + this.frequentCustomerBonus());
  });

  protected readonly estimatedDiscountAmount = computed(() =>
    Math.round((this.cart.subtotal() * this.appliedDiscountPercentage()) / 100)
  );

  protected readonly estimatedTotal = computed(() =>
    Math.max(0, this.cart.subtotal() - this.estimatedDiscountAmount())
  );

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
  protected readonly SparklesIcon = Sparkles;

  ngOnInit(): void {
    this.categoryService.getAll().subscribe((c) => this.categories.set(c));
    this.typeService.getAll().subscribe((t) => this.types.set(t));
    this.applySearch();

    this.checkoutService.getRandomStatus().subscribe((status) => {
      this.randomOrderUsed.set(status.used);
      this.hasActivePromo.set(status.hasActivePromo);
      this.promoDiscountPercentage.set(Number(status.promoDiscountPercentage) || 0);
      this.frequentCustomerBonus.set(Number(status.frequentCustomerBonus) || 0);
    });

    const checkoutParam = this.route.snapshot.queryParamMap.get('checkout');
    if (checkoutParam === 'true' && this.authService.isAuthenticated() && this.cart.totalItems() > 0) {
      this.checkoutModalOpen.set(true);
      this.router.navigate([], { queryParams: {}, replaceUrl: true });
    } else if (checkoutParam === 'random' && this.authService.isAuthenticated()) {
      this.router.navigate([], { queryParams: {}, replaceUrl: true });
      this.loadRandomOrderIntoCart();
    }
  }

  protected selectCategory(categoryId: number | undefined): void {
    this.selectedCategoryId.set(categoryId);
    this.applySearch();
  }

  protected applySearch(): void {
    this.productService
      .search({
        name: this.searchTerm().trim() || undefined,
        categoryId: this.selectedCategoryId(),
        typeId: this.selectedTypeId(),
        minPrice: this.minPrice(),
        maxPrice: this.maxPrice(),
        status: true,
      })
      .subscribe((items) => this.products.set(items));
  }

  protected clearSearch(): void {
    this.selectedCategoryId.set(undefined);
    this.selectedTypeId.set(undefined);
    this.searchTerm.set('');
    this.minPrice.set(undefined);
    this.maxPrice.set(undefined);
    this.applySearch();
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
    const wasRandomOrder = this.cart.isRandomOrder();
    const payload = this.cart.items().map((i) => ({
      productId: i.product.id,
      quantity: i.quantity,
      randomOrder: wasRandomOrder,
    }));

    this.checkoutService.buy(payload).subscribe({
      next: (response) => {
        this.submitting.set(false);
        this.lastOrder.set(response);
        if (wasRandomOrder) {
          this.randomOrderUsed.set(true);
        }
        this.cart.clear();
        this.notifications.success('Compra registrada correctamente');
      },
      error: () => {
        this.submitting.set(false);
      },
    });
  }

  protected requestRandomOrder(): void {
    if (this.randomOrderUsed()) return;
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login'], {
        queryParams: { returnUrl: '/store', checkout: 'random' },
      });
      return;
    }
    this.loadRandomOrderIntoCart();
  }

  private loadRandomOrderIntoCart(): void {
    this.submitting.set(true);
    this.checkoutService.getRandomPreview().subscribe({
      next: (products) => {
        this.submitting.set(false);
        this.cart.setRandomCart(products);
        this.cart.drawerOpen.set(true);
        this.notifications.success('¡Pedido aleatorio cargado en tu carrito! Revisa y confirma si deseas tomarlo.');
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
