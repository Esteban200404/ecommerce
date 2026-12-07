# Módulos: Auth y Users

## 1. Módulo `Auth` (`com.prueba.ecomerce.Auth`)
Responsable de autenticar usuarios y emitir/validar tokens **JWT** sin estado (*stateless*).

### Componentes Clave
- **`AuthController`** (`/api/auth`):
  - `POST /api/auth/login` — Recibe `LoginRequest(email, password)` y retorna `LoginResponse(accessToken, tokenType)`.
  - `POST /api/auth/logout` — Limpia el `SecurityContextHolder`.
- **`AuthenticationService`**: Delega la verificación de credenciales a `AuthenticationManager` y firma el JWT mediante `JwtService`.
- **`JwtService`**: Genera tokens firmados con **HS256** (`security.jwt.secret`, expiración `security.jwt.expiration`) incluyendo el claim `roles` (ej. `["ROLE_ADMIN"]` o `["ROLE_DEFAULT"]`).
- **`CustomUserDetailsService` / `CustomUserDetails`**: Carga el `User` desde `UserRepository` y expone la autoridad `ROLE_<Role>`.
- **`JwtAuthenticationFilter`**: Filtro `OncePerRequestFilter` que inspecciona el header `Authorization: Bearer <token>` en cada petición y puebla el `SecurityContextHolder`.

---

## 2. Módulo `User` (`com.prueba.ecomerce.User`)
Administra cuentas de usuario y roles del sistema.

### Entidad y Enum
- **`User`** (tabla `users`): `id`, `name`, `email` (único), `password` (BCrypt), `active`, `role`, `createdAt`, `updatedAt`.
- **`Role`**: `ADMIN("Administrador")`, `DEFAULT("Por defecto")`.

### Endpoints (`/api/users`)
| Método | Ruta | Rol requerido | Descripción |
|---|---|---|---|
| `POST` | `/api/users/create` | Público | Registro de usuario (encripta contraseña con `BCryptPasswordEncoder`) |
| `GET` | `/api/users/get-all` | `ADMIN` | Lista todos los usuarios |
| `PUT` | `/api/users/update/{id}` | `ADMIN` | Actualiza datos, rol o estado |
| `DELETE` | `/api/users/delete/{id}` | `ADMIN` | Elimina un usuario |

### Usuarios Semilla (`DatabaseSeeder`)
- Admin: `admin@ecommerce.com` / `Admin123*` (`ROLE_ADMIN`)
- Cliente: `cliente@ecommerce.com` / `Cliente123*` (`ROLE_DEFAULT`)
