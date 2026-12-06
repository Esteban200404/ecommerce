import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  ArrowUpRight,
  Box,
  FolderKanban,
  LucideAngularModule,
  Ruler,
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
  template: `
    <div class="space-y-8">
      <app-page-header
        eyebrow="Resumen General"
        [title]="'Hola, ' + (authService.currentUser()?.name || 'Administrador')"
        subtitle="Accede rápidamente a los módulos configurados. Todos los servicios están listos para conectar al backend."
      />

      <!-- KPI Cards -->
      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        @for (card of moduleCards; track card.route) {
          <a
            [routerLink]="card.route"
            class="anim-fade-up group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 p-6 transition-all duration-300 hover:bg-[var(--bg-surface)] hover:border-[var(--accent-cta)]/50 hover:-translate-y-0.5"
          >
            <div class="flex items-start justify-between">
              <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-[var(--accent-cta)]">
                <lucide-icon [img]="card.icon" [size]="20" />
              </div>
              <lucide-icon
                [img]="ArrowIcon"
                [size]="18"
                class="text-[var(--text-secondary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-cta)]"
              />
            </div>

            <div class="mt-5">
              <p class="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                {{ card.tag }}
              </p>
              <div class="mt-1 flex items-baseline justify-between">
                <h2 class="text-lg font-semibold text-[var(--text-primary)]">{{ card.title }}</h2>
                <span class="text-2xl font-semibold text-[var(--text-primary)]">{{ card.count }}</span>
              </div>
              <p class="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                {{ card.description }}
              </p>
            </div>
          </a>
        }
      </section>

      <!-- Architecture Note -->
      <section class="anim-fade-up rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 p-6">
        <h3 class="text-sm font-semibold text-[var(--text-primary)]">Estado de integración con el Backend</h3>
        <p class="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
          Cada módulo en <code class="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] text-xs text-[var(--text-primary)]">src/app/features/</code>
          cuenta con sus modelos tipados y su servicio HTTP con las rutas de Spring Boot preparadas (<code class="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] text-xs text-[var(--text-primary)]">/categories</code>,
          <code class="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] text-xs text-[var(--text-primary)]">/warehouses</code>,
          <code class="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] text-xs text-[var(--text-primary)]">/types</code>,
          <code class="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] text-xs text-[var(--text-primary)]">/unit</code>,
          <code class="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] text-xs text-[var(--text-primary)]">/products</code>,
          <code class="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] text-xs text-[var(--text-primary)]">/users</code>).
          Actualmente operan con datos locales para probar diseño y animaciones sin consumir el servidor.
        </p>
      </section>
    </div>
  `,
})
export class DashboardPageComponent implements AfterViewInit, OnDestroy {
  protected readonly authService = inject(AuthService);
  private readonly animation = inject(AnimationService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private gsapCtx?: gsap.Context;

  protected readonly ArrowIcon = ArrowUpRight;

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
