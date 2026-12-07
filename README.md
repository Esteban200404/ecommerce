# CORE — Plataforma Ecommerce Full-Stack

> **Lo esencial para tu día a día.**  
> Sistema integral de comercio electrónico, gestión de inventario multialmacén, descuentos, trazabilidad de movimientos y auditoría en base de datos.

---

## Arquitectura del Repositorio

Monorepositorio organizado por **módulos de dominio (*Vertical Slices*)** en el backend y **arquitectura *Feature-Based*** en el frontend:

```text
ecomerce/
├── src/main/java/com/prueba/ecomerce/   # Backend Spring Boot 4 (Java 17)
│   ├── Auth/                            # Autenticación JWT y filtros de seguridad
│   ├── User/                            # Gestión de usuarios y roles (ADMIN / DEFAULT)
│   ├── Category/                        # Categorías de productos
│   ├── Type/                            # Tipos de productos
│   ├── UnitMeasurement/                 # Unidades de medida
│   ├── Warehouse/                       # Almacenes y ubicaciones
│   ├── Product/                         # Catálogo, stock por almacén y búsqueda multicriterio
│   ├── DiscountParam/                   # Reglas de descuento por vigencia
│   ├── Movement/                        # Compras (/buy), registros de inventario e historial
│   ├── Audit/                           # Consulta de auditoría (dbo.movement_audit)
│   └── Infraestructure/                 # SecurityConfig, OpenApiConfig, GlobalResponse, Seeder
├── frontend/                            # Frontend Angular 19 (Standalone + Signals + Tailwind + GSAP)
├── docs/                                # Documentación técnica general y por módulo
├── Dockerfile                           # Imagen multi-stage del backend
├── docker-compose.yml                   # Orquestación producción (SQL Server + Backend + Frontend Nginx)
└── docker-compose.dev.yml               # Override para ambiente de desarrollo
```

---

## Stack Tecnológico

| Capa | Tecnologías |
|---|---|
| **Backend** | Java 17, Spring Boot 4.2, Spring Security (JWT stateless con `jjwt`), Spring Data JPA + Specifications, SQL Server, MapStruct, Lombok, Springdoc OpenAPI 3 (Swagger UI) |
| **Frontend** | Angular 19 (Standalone Components + Signals + Lazy Loading), Tailwind CSS v4, GSAP, Lucide Icons, Nginx |
| **Pruebas** | JUnit 5, Mockito, AssertJ (Backend) · Jasmine, Karma, `HttpTestingController` (Frontend) |
| **Infraestructura** | Docker, Docker Compose, variables de entorno desacopladas (`.env.dev` / `.env.prod`) |

---

## Funcionalidades Principales

- **Vitrina Pública (`/store`)**: Catálogo navegable sin autenticación, búsqueda dinámica por múltiples criterios (`GET /api/product/search`), carrito persistente en `localStorage` y flujo de compra con redirección automática a Login/Registro.
- **Panel Administrativo (`/dashboard`)**: Acceso exclusivo para `ROLE_ADMIN` protegido en frontend (`adminGuard`) y backend (`SecurityConfig` con `hasRole`).
- **Gestión Completa**: CRUDs de Productos (con carga de imagen en archivo Base64 y eliminación lógica), Categorías, Tipos, Unidades de Medida, Almacenes, Descuentos y Usuarios.
- **Movimientos y Auditoría (`/movements` y `/audit`)**: Trazabilidad de compras/entradas con consulta por referencia UUID y visor de cambios `old_values` vs `new_values` sobre `dbo.movement_audit`.
- **Respuesta API Unificada**: Todas las respuestas de negocio se entregan bajo `GlobalResponse<T>` (`timestamp`, `code`, `message`, `content`).

---

## Ejecución Local (Desarrollo)

### Requisitos Previos
- Java 17+
- Node.js 22+ y npm
- Microsoft SQL Server (con base de datos `ecommerce_db`)

### 1. Backend
```powershell
.\gradlew.bat bootRun
```
- API disponible en: `http://localhost:8080/api`
- **Swagger UI**: `http://localhost:8080/api/swagger-ui/index.html`

### 2. Frontend
```powershell
cd frontend
npm install
npm start
```
- Aplicación disponible en: `http://localhost:4200` (el proxy redirige `/api` hacia `http://localhost:8080/api`).

### Credenciales Semilla (`DatabaseSeeder`)
Al iniciar el backend con tablas vacías se precargan automáticamente:

| Rol | Correo | Contraseña | Acceso |
|---|---|---|---|
| `ADMIN` | `admin@ecommerce.com` | `Admin123*` | Panel Admin (`/dashboard`) + Tienda (`/store`) |
| `DEFAULT` | `cliente@ecommerce.com` | `Cliente123*` | Tienda (`/store`) y compras |

---

## Ejecución con Docker

### Ambiente de Desarrollo
```powershell
Copy-Item .env.dev.example .env.dev
docker compose -f docker-compose.yml -f docker-compose.dev.yml --env-file .env.dev up --build
```
- Frontend: `http://localhost:4200` · Backend/Swagger: `http://localhost:8080/api/swagger-ui/index.html`

> **Primera vez con el contenedor limpio de SQL Server:** crea la base de datos `ecommerce_db` y reinicia el backend para que Hibernate genere las tablas y `DatabaseSeeder` cargue los datos iniciales:
> ```powershell
> docker exec -it ecommerce-sqlserver /opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P "Ecommerce2026_Segura!" -C -Q "IF DB_ID('ecommerce_db') IS NULL CREATE DATABASE ecommerce_db"
> docker compose restart backend
> ```

### Ambiente de Producción
```powershell
Copy-Item .env.prod.example .env.prod
# Actualizar credenciales y SECURITY_JWT_SECRET en .env.prod
docker compose --env-file .env.prod up --build -d
```
- Frontend (Nginx): `http://localhost`

---

## Pruebas Automatizadas

```powershell
# Backend (JUnit 5 + Mockito)
.\gradlew.bat test

# Frontend (Jasmine / Karma)
npm --prefix frontend test
```

---

## Documentación Técnica

- [Arquitectura General](docs/ARQUITECTURA.md)
- [Módulos Auth y Users](docs/modulos/auth-y-users.md)
- [Módulos de Catálogo y Productos](docs/modulos/catalogo.md)
- [Descuentos, Movimientos y Auditoría](docs/modulos/operacion-y-auditoria.md)
- [Arquitectura Frontend Angular](docs/modulos/frontend.md)
