import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, inject, signal } from '@angular/core';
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
  protected readonly lastOrder = signal<MovementResponse | null>(null);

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
    this.categoryService.getAll().subscribe((c) => this.categories.set(c));
    this.typeService.getAll().subscribe((t) => this.types.set(t));
    this.applySearch();

    if (
      this.route.snapshot.queryParamMap.get('checkout') === 'true' &&
      this.authService.isAuthenticated() &&
      this.cart.totalItems() > 0
    ) {
      this.checkoutModalOpen.set(true);
      this.router.navigate([], { queryParams: {}, replaceUrl: true });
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
