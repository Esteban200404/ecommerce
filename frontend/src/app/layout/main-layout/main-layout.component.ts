import { AfterViewInit, Component, ElementRef, OnDestroy, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import gsap from 'gsap';
import {
  Box,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  Package2,
  Ruler,
  Tags,
  Users,
  Warehouse,
  X,
} from 'lucide-angular';
import { LucideAngularModule } from 'lucide-angular';
import { AuthService } from '../../core/services/auth.service';

interface NavGroup {
  label: string;
  items: { label: string; route: string; icon: any }[];
}

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LucideAngularModule],
  template: `
    <div class="min-h-screen flex bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <!-- Backdrop móvil -->
      @if (mobileMenuOpen()) {
        <div
          (click)="mobileMenuOpen.set(false)"
          class="fixed inset-0 z-30 bg-black/30 backdrop-blur-[1px] lg:hidden"
        ></div>
      }

      <!-- Sidebar -->
      <aside
        class="fixed lg:sticky top-0 left-0 z-40 h-screen w-68 shrink-0 flex flex-col justify-between border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-transform duration-300 lg:translate-x-0"
        [class]="mobileMenuOpen() ? 'translate-x-0' : '-translate-x-full'"
      >
        <div class="p-6 overflow-y-auto">
          <!-- Brand -->
          <div class="flex items-center justify-between mb-8">
            <a routerLink="/dashboard" class="flex items-center gap-3">
              <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-primary)] text-[#FDFDFB]">
                <lucide-icon [img]="BrandIcon" [size]="18" />
              </div>
              <div>
                <p class="text-sm font-semibold tracking-wide text-[var(--text-primary)]">ATELIER</p>
                <p class="text-[11px] text-[var(--text-secondary)]">Ecommerce Suite</p>
              </div>
            </a>
            <button
              type="button"
              (click)="mobileMenuOpen.set(false)"
              class="lg:hidden rounded-lg p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <lucide-icon [img]="CloseIcon" [size]="18" />
            </button>
          </div>

          <!-- Navigation -->
          <nav class="space-y-6">
            @for (group of navGroups; track group.label) {
              <div>
                <p class="px-3 mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  {{ group.label }}
                </p>
                <ul class="space-y-1">
                  @for (item of group.items; track item.route) {
                    <li class="sidebar-item">
                      <a
                        [routerLink]="item.route"
                        routerLinkActive="bg-[var(--brand-primary)] text-[#FDFDFB] shadow-sm"
                        [routerLinkActiveOptions]="{ exact: item.route === '/dashboard' }"
                        (click)="mobileMenuOpen.set(false)"
                        class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-primary)]/70 hover:text-[var(--text-primary)] transition-all duration-200"
                      >
                        <lucide-icon [img]="item.icon" [size]="17" />
                        <span>{{ item.label }}</span>
                      </a>
                    </li>
                  }
                </ul>
              </div>
            }
          </nav>
        </div>

        <!-- User Footer -->
        <div class="p-4 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <div class="flex items-center justify-between gap-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] px-3 py-2.5">
            <div class="min-w-0">
              <p class="text-xs font-semibold text-[var(--text-primary)] truncate">
                {{ authService.currentUser()?.name || 'Administrador' }}
              </p>
              <p class="text-[11px] text-[var(--text-secondary)] truncate">
                {{ authService.currentUser()?.email || 'admin@ecommerce.com' }}
              </p>
            </div>
            <button
              type="button"
              (click)="authService.logout()"
              title="Cerrar sesión"
              class="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <lucide-icon [img]="LogoutIcon" [size]="16" />
            </button>
          </div>
        </div>
      </aside>

      <!-- Main content area -->
      <div class="flex-1 flex flex-col min-w-0">
        <header class="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-10 h-16 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/85 backdrop-blur-md">
          <div class="flex items-center gap-3">
            <button
              type="button"
              (click)="mobileMenuOpen.set(true)"
              class="lg:hidden rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <lucide-icon [img]="MenuIcon" [size]="20" />
            </button>
            <span class="text-xs font-medium text-[var(--text-secondary)]">
              Panel Administrativo
            </span>
          </div>

          <div class="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs text-[var(--text-secondary)]">
            <span class="h-1.5 w-1.5 rounded-full bg-[var(--accent-cta)]"></span>
            <span>Datos Mock · Listo para API</span>
          </div>
        </header>

        <main class="flex-1 px-6 sm:px-10 py-8 max-w-7xl w-full mx-auto">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class MainLayoutComponent implements AfterViewInit, OnDestroy {
  protected readonly authService = inject(AuthService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private gsapCtx?: gsap.Context;

  protected readonly mobileMenuOpen = signal(false);

  protected readonly BrandIcon = Package2;
  protected readonly MenuIcon = Menu;
  protected readonly CloseIcon = X;
  protected readonly LogoutIcon = LogOut;

  protected readonly navGroups: NavGroup[] = [
    {
      label: 'General',
      items: [{ label: 'Dashboard', route: '/dashboard', icon: LayoutDashboard }],
    },
    {
      label: 'Catálogo',
      items: [
        { label: 'Productos', route: '/products', icon: Box },
        { label: 'Categorías', route: '/categories', icon: FolderKanban },
        { label: 'Tipos', route: '/types', icon: Tags },
        { label: 'Unidades de Medida', route: '/unit-measurements', icon: Ruler },
      ],
    },
    {
      label: 'Operación',
      items: [
        { label: 'Almacenes', route: '/warehouses', icon: Warehouse },
        { label: 'Usuarios', route: '/users', icon: Users },
      ],
    },
  ];

  ngAfterViewInit(): void {
    this.gsapCtx = gsap.context(() => {
      gsap.from('.sidebar-item', {
        x: -12,
        opacity: 0,
        duration: 0.45,
        stagger: 0.04,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, this.host.nativeElement);
  }

  ngOnDestroy(): void {
    this.gsapCtx?.revert();
  }
}
