import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  ArrowUpRight,
  Award,
  Box,
  FolderKanban,
  LucideAngularModule,
  Ruler,
  Store,
  Tags,
  Trophy,
  Users,
  Warehouse,
} from 'lucide-angular';
import { AnimationService } from '../../../../core/services/animation.service';
import { AuthService } from '../../../../core/services/auth.service';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { TopCustomerResponse, TopProductResponse } from '../../../movements/models/movement-audit.model';
import { MovementAuditService } from '../../../movements/services/movement-audit.service';
import { ProductResponse } from '../../../products/models/product.model';
import { ProductService } from '../../../products/services/product.service';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, PageHeaderComponent],
  templateUrl: './dashboard-page.component.html',
})
export class DashboardPageComponent implements OnInit, AfterViewInit, OnDestroy {
  protected readonly authService = inject(AuthService);
  private readonly movementService = inject(MovementAuditService);
  private readonly productService = inject(ProductService);
  private readonly animation = inject(AnimationService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private gsapCtx?: gsap.Context;

  protected readonly activeProducts = signal<ProductResponse[]>([]);
  protected readonly topProducts = signal<TopProductResponse[]>([]);
  protected readonly topCustomers = signal<TopCustomerResponse[]>([]);

  protected readonly ArrowIcon = ArrowUpRight;
  protected readonly StoreIcon = Store;
  protected readonly TrophyIcon = Trophy;
  protected readonly CrownIcon = Award;
  protected readonly ActiveBoxIcon = Box;

  protected readonly moduleCards = [
    {
      title: 'Productos',
      tag: 'Catálogo',
      route: '/products',
      icon: Box,
      description: 'Gestión de referencias, stock mínimo/máximo y relaciones.',
    },
    {
      title: 'Categorías',
      tag: 'Catálogo',
      route: '/categories',
      icon: FolderKanban,
      description: 'Clasificación principal del catálogo de productos.',
    },
    {
      title: 'Tipos',
      tag: 'Catálogo',
      route: '/types',
      icon: Tags,
      description: 'Tipologías y agrupaciones específicas de artículos.',
    },
    {
      title: 'Unidades de Medida',
      tag: 'Catálogo',
      route: '/unit-measurements',
      icon: Ruler,
      description: 'Unidades y abreviaturas estándar para inventario.',
    },
    {
      title: 'Almacenes',
      tag: 'Operación',
      route: '/warehouses',
      icon: Warehouse,
      description: 'Bodegas, ubicaciones físicas y control de estado.',
    },
    {
      title: 'Usuarios',
      tag: 'Operación',
      route: '/users',
      icon: Users,
      description: 'Cuentas administrativas, roles y permisos del sistema.',
    },
  ];

  ngOnInit(): void {
    this.productService.search({ status: true }).subscribe((data) => this.activeProducts.set(data));
    this.movementService.getTopProducts().subscribe((data) => this.topProducts.set(data));
    this.movementService.getTopCustomers().subscribe((data) => this.topCustomers.set(data));
  }

  ngAfterViewInit(): void {
    this.gsapCtx = this.animation.animatePageEnter(this.host.nativeElement);
  }

  ngOnDestroy(): void {
    this.gsapCtx?.revert();
  }

  protected getProductBarWidth(units: number): number {
    const max = Math.max(1, ...this.topProducts().map((p) => p.totalUnitsSold));
    return Math.round((units / max) * 100);
  }

  protected getCustomerBarWidth(purchases: number): number {
    const max = Math.max(1, ...this.topCustomers().map((c) => c.purchaseCount));
    return Math.round((purchases / max) * 100);
  }

  protected formatCurrency(value: number | null | undefined): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(Number(value) || 0);
  }
}
