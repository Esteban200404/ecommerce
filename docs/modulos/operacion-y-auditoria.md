# Módulos de Operación y Auditoría: DiscountParam, Movement y Audit

## 1. Módulo `DiscountParam` (`/api/discount`)
Define reglas de descuento porcentual por ventana de fechas (`initialDate` – `finalDate`) y estado (`status`).
- `GET /api/discount/get-all` (`ADMIN`)
- `POST /api/discount/create` (`ADMIN`)
- `PUT /api/discount/update/{id}` (`ADMIN`)

---

## 2. Módulo `Movement` (`/api/movement`)
Registra tanto las entradas iniciales por creación de producto (`MovementType.CREATED`) como las ventas realizadas por clientes (`MovementType.BOUGHT`).

### Endpoints
- `POST /api/movement/buy` (`ADMIN` o `DEFAULT`): Recibe `List<MovementRequest(productId, quantity)>`. Ejecuta el pipeline `MovementCreateMap` (descuento de stock, validación de descuentos vigentes/usuario, asignación del usuario autenticado y cálculo de subtotal/descuento/total).
- `GET /api/movement/get/{reference}` (`ADMIN` o `DEFAULT`): Consulta el desglose completo de una compra por su UUID `reference`.
- `GET /api/movement/get-all` (`ADMIN`): Retorna `List<MovementAuditResponse>` ordenado descendentemente por `createdAt` para trazabilidad operativa.

---

## 3. Módulo `Audit` (`/api/audit`)
Consume la tabla inmutable de auditoría en SQL Server `dbo.movement_audit` (alimentada por triggers de base de datos):

```sql
CREATE TABLE dbo.movement_audit (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    movement_id UNIQUEIDENTIFIER NOT NULL,
    user_id BIGINT NULL,
    action VARCHAR(20) NOT NULL,
    old_values NVARCHAR(MAX) NULL,
    new_values NVARCHAR(MAX) NULL,
    changed_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);
```

- **Entidad**: `MovementAudit` (`@Table(name = "movement_audit", schema = "dbo")`).
- **Endpoint**: `GET /api/audit/get-all` (exclusivo `ROLE_ADMIN`), retorna todos los eventos ordenados por `changedAt DESC` con `oldValues` y `newValues`.
