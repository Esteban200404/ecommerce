# Módulos de Catálogo: Category, Type, UnitMeasurement, Warehouse y Product

## 1. Catálogos Base
Todos siguen el patrón CRUD estándar con MapStruct (`NullValuePropertyMappingStrategy.IGNORE` para actualizaciones parciales):

| Módulo | Ruta Base | Campos principales |
|---|---|---|
| `Category` | `/api/categories` | `id`, `name` (150), `description` (150), `status`, `createdAt`, `updatedAt` |
| `Type` | `/api/types` | `id`, `name` (200), `description` (255), `status`, `createdAt`, `updatedAt` |
| `UnitMeasurement` | `/api/unit` | `id`, `name` (150), `abbreviation` (150), `status` |
| `Warehouse` | `/api/warehouses` | `id`, `name` (150), `description` (255), `location` (255), `status`, `createdAt`, `updatedAt` |

Operaciones en los cuatro módulos: `GET /get-all`, `POST /create`, `PUT /update/{id}`, `DELETE /delete/{id}`.

---

## 2. Módulo `Product` (`/api/product`)
Centraliza el catálogo comercial, su relación con categorías/tipos/unidades, las imágenes en Base64 (`@Lob byte[] photo`) y el inventario por almacén (`ProductWarehouse`).

### Pipeline de Creación (`ProductCreateMap`)
Al ejecutar `POST /api/product/create`:
1. **`@Order(0) ProductWarehouseImpl`**: Valida que los almacenes existan y asocia cada `ProductWarehouse` (`currentStock`, `commitedStock`) al producto.
2. **`@Order(1) ProductCreateMovementImpl`**: Persiste el producto (`saveAndFlush`), resuelve el usuario autenticado del JWT y registra un `Movement` de tipo `CREATED` con `reference` UUID.

### Consultas Dinámicas (`GET /api/product/search`)
Implementado con `JpaSpecificationExecutor<Products>` + `ProductSpecification.filterBy(...)` y `@EntityGraph(attributePaths = {"type", "category", "unitMeasurement"})` para evitar consultas N+1.

Parámetros opcionales combinables:
- `name` (coincidencia parcial case-insensitive)
- `code` (coincidencia parcial)
- `categoryId`, `typeId`, `unitMeasurementId`
- `minPrice`, `maxPrice`
- `status` (`true` / `false`)
- `warehouseId` (join con `product_warehouse`)

Ejemplo:
```http
GET /api/product/search?categoryId=1&minPrice=100000&maxPrice=300000&status=true
```
