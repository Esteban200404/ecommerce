# Documentación Técnica — Frontend Angular 19

## 1. Arquitectura Feature-Based
```text
frontend/src/app/
├── core/                 # Config API, AuthService, NotificationService, AnimationService (GSAP), Guards e Interceptores
├── shared/               # Componentes genéricos: DataTableComponent, ModalComponent, PageHeaderComponent, StatusBadgeComponent
├── layout/               # MainLayoutComponent (Sidebar responsivo + Topbar)
└── features/             # 1 carpeta por módulo con lazy loading
    ├── auth/             # Login (/login) y Registro (/register)
    ├── store/            # Vitrina pública (/store), carrito persistente y checkout (/api/movement/buy)
    ├── dashboard/        # Resumen general (/dashboard)
    ├── products/         # CRUD + subida de imagen en Base64 + search()
    ├── categories/       # CRUD Categorías
    ├── types/            # CRUD Tipos
    ├── unit-measurements/# CRUD Unidades de Medida
    ├── warehouses/       # CRUD Almacenes
    ├── discounts/        # CRUD Descuentos
    ├── users/            # CRUD Usuarios y Roles
    ├── movements/        # Trazabilidad de movimientos + búsqueda por UUID
    └── audit/            # Visor de dbo.movement_audit con modal old_values vs new_values
```

## 2. Decisiones Técnicas Clave
- **Standalone Components + Lazy Loading**: Cada feature se compila en su propio chunk independiente en `app.routes.ts`.
- **Signals (`signal`, `computed`, `effect`)**: Estado reactivo ligero para listas, filtros, sesión (`isAuthenticated`, `isAdmin`) y carrito (`totalItems`, `subtotal`).
- **Tabla Genérica (`app-data-table`)**: Configurable 100% desde TypeScript mediante `TableColumn<T>[]` (`text`, `bold`, `code`, `badge`, `status`, `stacked`, `formatter`), con buscador integrado y animación GSAP de filas.
- **Control de Acceso por Roles**:
  - `authGuard` verifica sesión activa.
  - `adminGuard` valida `authService.isAdmin()`; los usuarios `DEFAULT` son redirigidos a `/store`.
- **Interceptores HTTP**:
  - `authInterceptor`: Adjunta `Authorization: Bearer <token>`.
  - `errorInterceptor`: Muestra mensajes de `GlobalResponse.message` en toasts y cierra sesión en `401`.
- **Estética y Animaciones**: Paleta cálida editorial (`#FDFDFB`, `#F3F1ED`, `#E4E0D8`, `#18181B`, `#71717A`, `#8C6A4A`, `#6F5237`) en Tailwind CSS v4 + `AnimationService` con **GSAP** (`gsap.context` con limpieza en `ngOnDestroy`).
