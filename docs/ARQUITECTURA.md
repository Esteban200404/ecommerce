# Arquitectura General — Ecommerce Suite

## 1. Visión General
El proyecto es una aplicación **Full-Stack** construida como un **monorepositorio** que integra:
- **Backend (`src/main/java/com/prueba/ecomerce`)**: Monolito modular por dominio (*Vertical Slices*) con **Spring Boot 4.2.0**, **Java 17**, **SQL Server**, **Spring Security + JWT**, **MapStruct** y **OpenAPI 3 (Swagger UI)**.
- **Frontend (`frontend/`)**: SPA modular (*Feature-Based Architecture*) con **Angular 19 (Standalone Components + Signals)**, **Tailwind CSS v4**, **GSAP** y **Lucide Icons**.

```mermaid
flowchart LR
    U["Usuario (Browser)"] --> NG["Nginx / Angular 19 SPA"]
    NG -->|"HTTP + Bearer JWT (/api/*)"| SEC["Spring Security + JwtAuthenticationFilter"]
    SEC --> CTRL["Controllers (@RestController)"]
    CTRL --> SRV["Services (@Service / @Transactional)"]
    SRV --> REPO["JPA Repositories + Specifications"]
    REPO --> DB[("SQL Server 2022 + Triggers dbo.movement_audit")]
    CTRL -.->|"ResponseBodyAdvice"| GR["GlobalResponse<T>"]
```

---

## 2. Capas e Interfaces Principales

### Backend
Cada módulo (`Auth`, `User`, `Category`, `Type`, `UnitMeasurement`, `Warehouse`, `Product`, `DiscountParam`, `Movement`, `Audit`) sigue la misma estructura:
- **`Application/Controller`**: Expone endpoints REST bajo `context-path: /api`.
- **`Application/DTO`**: Contratos de entrada (`record *Request`) y salida (`*Response`).
- **`Application/Service`**: Orquestación de negocio y transacciones (`@Transactional`).
- **`Domain/Entity`**: Entidades JPA mapeadas a SQL Server.
- **`Domain/Mapping`**: Interfaces **MapStruct** (`@Mapper(componentModel = "spring")`).
- **`Domain/Repository`**: Interfaces que extienden `JpaRepository` (y `JpaSpecificationExecutor` en `ProductRepository`).

#### Interfaces de Extensibilidad (Pipeline Pattern)
- **`ProductCreateMap`**: Permite encadenar responsabilidades ordenadas con `@Order` al crear/actualizar un producto (`ProductWarehouseImpl` $\rightarrow$ `ProductCreateMovementImpl`).
- **`MovementCreateMap`**: Encadena validación de stock, cálculo de descuentos (`ValidateDiscountMovement`, `ValidateUserDiscount`), asignación del usuario autenticado (`SetMovementUserImpl`) y armado de respuesta (`CreateMovementResponseImpl`).

#### Capa Transversal (`Infraestructure/`)
- **`GlobalResponse<T>` + `GlobalResponseAdvice`**: Envuelve automáticamente toda respuesta de los controllers en `{ timestamp, code, message, content }`, excluyendo las rutas de Swagger (`/v3/api-docs`, `/swagger-ui`).
- **`GlobalExceptionHandler`**: Intercepta `CustomException` (400) y `Exception` (500) devolviendo siempre `GlobalResponse<Void>`.
- **`SecurityConfig`**: Stateless JWT + autorización granular con `hasRole` / `hasAnyRole` + CORS configurable.
- **`OpenApiConfig`**: Configura Swagger UI en `/api/swagger-ui/index.html` con autenticación `Bearer JWT`.
- **`DatabaseSeeder`**: `CommandLineRunner` idempotente que precarga datos iniciales solo si las tablas están vacías.

---

## 3. Matriz de Seguridad por Endpoints (`SecurityConfig`)

| Grupo de Endpoints | Acceso Permitido |
|---|---|
| `OPTIONS /**`, `/v3/api-docs/**`, `/swagger-ui/**` | Público (`permitAll`) |
| `POST /api/auth/login`, `POST /api/auth/logout`, `POST /api/users/create` | Público (`permitAll`) |
| `GET /api/product/get-all`, `GET /api/product/search`, `GET /api/categories/get-all`, `GET /api/types/get-all`, `GET /api/unit/get-all` | Público (`permitAll`) |
| `POST /api/movement/buy`, `GET /api/movement/get/{reference}` | `ROLE_ADMIN` o `ROLE_DEFAULT` |
| `/api/categories/**`, `/api/types/**`, `/api/unit/**`, `/api/warehouses/**`, `/api/product/**`, `/api/discount/**`, `/api/users/**`, `/api/movement/get-all`, `/api/audit/**` | Solo `ROLE_ADMIN` |

---

## 4. Casos de Uso Principales
1. **Exploración pública (`/store`)**: Cualquier visitante consulta productos, filtra por categoría/nombre y arma un carrito persistente en `localStorage`.
2. **Registro y autenticación (`/register`, `/login`)**: Un cliente crea su cuenta (`ROLE_DEFAULT`), obtiene su JWT y retoma automáticamente la confirmación de compra.
3. **Compra con descuentos y stock (`POST /api/movement/buy`)**: Valida inventario, aplica descuentos vigentes, descuenta existencias, registra movimientos `BOUGHT` y dispara auditoría en `dbo.movement_audit`.
4. **Administración integral (`/dashboard` y CRUDs)**: Exclusiva para `ROLE_ADMIN`; permite gestionar catálogo, almacenes, descuentos, usuarios, movimientos y auditoría.

---

## 5. Librerías y Tecnologías Utilizadas

| Capa | Tecnología / Librería | Propósito |
|---|---|---|
| Backend | Spring Boot 4.2.0 (WebMVC, Data JPA, Security) | Framework principal REST, ORM y seguridad |
| Backend | `jjwt` 0.13.0 | Generación y validación de tokens JWT (HS256) |
| Backend | MapStruct 1.6.3 + Lombok | Mapeo compilado DTO $\leftrightarrow$ Entity y reducción de boilerplate |
| Backend | `springdoc-openapi-starter-webmvc-ui` 3.2.1 | Documentación interactiva OpenAPI 3 / Swagger UI |
| Backend | `mssql-jdbc` 12.8.1 | Driver JDBC para Microsoft SQL Server |
| Backend | JUnit 5 + Mockito + AssertJ | Pruebas unitarias de servicios |
| Frontend | Angular 19.2 (Standalone + Signals) | Framework SPA modular con lazy loading |
| Frontend | Tailwind CSS v4 (`@tailwindcss/postcss`) | Sistema de diseño utility-first con tokens CSS |
| Frontend | GSAP | Animaciones fluidas de entrada, tablas y modales |
| Frontend | `lucide-angular` | Iconografía minimalista |
| Frontend | Jasmine + Karma + `HttpTestingController` | Pruebas unitarias de servicios HTTP y estado |
| Infra | Docker + Docker Compose + Nginx | Contenedorización multi-stage para dev y prod |

---

## 6. Despliegue con Docker
- **Desarrollo**:
  ```powershell
  Copy-Item .env.dev.example .env.dev
  docker compose -f docker-compose.yml -f docker-compose.dev.yml --env-file .env.dev up --build
  ```
- **Producción**:
  ```powershell
  Copy-Item .env.prod.example .env.prod
  # Editar credenciales y SECURITY_JWT_SECRET en .env.prod
  docker compose --env-file .env.prod up --build -d
  ```
- **Documentación por módulo**:
  - [Auth y Users](modulos/auth-y-users.md)
  - [Catálogo y Productos](modulos/catalogo.md)
  - [Descuentos, Movimientos y Auditoría](modulos/operacion-y-auditoria.md)
  - [Frontend Angular](modulos/frontend.md)
