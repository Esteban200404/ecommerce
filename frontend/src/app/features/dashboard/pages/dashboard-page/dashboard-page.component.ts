import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  ArrowUpRight,
  Box,
  FolderKanban,
  LucideAngularModule,
  Ruler,
  Store,
  Tags,
  Users,
  Warehouse,
} from 'lucide-angular';
import { AnimationService } from '../../../../core/services/animation.service';
import { AuthService } from '../../../../core/services/auth.service';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, PageHeaderComponent],
  templateUrl: './dashboard-page.component.html',
})
export class DashboardPageComponent implements AfterViewInit, OnDestroy {
  protected readonly authService = inject(AuthService);
  private readonly animation = inject(AnimationService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private gsapCtx?: gsap.Context;

  protected readonly ArrowIcon = ArrowUpRight;
  protected readonly StoreIcon = Store;

  protected readonly moduleCards = [
    {
      title: 'Productos',
      tag: 'Catálogo',
      count: 4,
      route: '/products',
      icon: Box,
      description: 'Gestión de referencias, stock mínimo/máximo y relaciones.',
    },
    {
      title: 'Categorías',
      tag: 'Catálogo',
      count: 3,
      route: '/categories',
      icon: FolderKanban,
      description: 'Clasificación principal del catálogo de productos.',
    },
    {
      title: 'Tipos',
      tag: 'Catálogo',
      count: 3,
      route: '/types',
      icon: Tags,
      description: 'Tipologías y agrupaciones específicas de artículos.',
    },
    {
      title: 'Unidades de Medida',
      tag: 'Catálogo',
      count: 4,
      route: '/unit-measurements',
      icon: Ruler,
      description: 'Unidades y abreviaturas estándar para inventario.',
    },
    {
      title: 'Almacenes',
      tag: 'Operación',
      count: 3,
      route: '/warehouses',
      icon: Warehouse,
      description: 'Bodegas, ubicaciones físicas y control de estado.',
    },
    {
      title: 'Usuarios',
      tag: 'Operación',
      count: 3,
      route: '/users',
      icon: Users,
      description: 'Cuentas administrativas, roles y permisos del sistema.',
    },
  ];

  ngAfterViewInit(): void {
    this.gsapCtx = this.animation.animatePageEnter(this.host.nativeElement);
  }

  ngOnDestroy(): void {
    this.gsapCtx?.revert();
  }
}
