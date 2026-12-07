import { AfterViewInit, Component, ElementRef, OnDestroy, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import gsap from 'gsap';
import {
  Activity,
  Box,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  LucideAngularModule,
  Menu,
  Package2,
  Percent,
  Ruler,
  ShieldCheck,
  Store,
  Tags,
  Users,
  Warehouse,
  X,
} from 'lucide-angular';
import { AuthService } from '../../core/services/auth.service';

interface NavGroup {
  label: string;
  items: { label: string; route: string; icon: any }[];
}

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LucideAngularModule],
  templateUrl: './main-layout.component.html',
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
  protected readonly StoreIcon = Store;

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
        { label: 'Movimientos', route: '/movements', icon: Activity },
        { label: 'Auditoría', route: '/audit', icon: ShieldCheck },
        { label: 'Almacenes', route: '/warehouses', icon: Warehouse },
        { label: 'Descuentos', route: '/discounts', icon: Percent },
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
