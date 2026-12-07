package com.prueba.ecomerce.Product.Application.Controller;

import com.prueba.ecomerce.Product.Application.DTO.ProductRequest;
import com.prueba.ecomerce.Product.Application.DTO.ProductResponse;
import com.prueba.ecomerce.Product.Application.Service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/product")
@RequiredArgsConstructor
@Tag(name = "Products", description = "Gestión del catálogo de productos y consultas por múltiples criterios")
public class ProductController {
    private final ProductService productService;

    @PostMapping("/create")
    @Operation(summary = "Crear producto", description = "Crea un producto con sus existencias iniciales por almacén y registra movimiento CREATED (Solo ADMIN).")
    public ProductResponse create(@RequestBody ProductRequest request) {
        return productService.create(request);
    }

    @PutMapping("/update/{id}")
    @Operation(summary = "Actualizar producto", description = "Actualiza un producto existente y sus almacenes asociados (Solo ADMIN).")
    public ProductResponse update(@RequestBody ProductRequest request, @PathVariable Long id) {
        return productService.update(request, id);
    }

    @GetMapping("/get-all")
    @Operation(summary = "Listar todos los productos", description = "Retorna el catálogo completo de productos (Público).")
    public List<ProductResponse> getAll() {
        return productService.getAll();
    }

    @GetMapping("/search")
    @Operation(summary = "Buscar productos por criterios", description = "Filtra productos combinando nombre, código, categoría, tipo, unidad, rango de precio, estado y almacén (Público).")
    public List<ProductResponse> search(
            @Parameter(description = "Coincidencia parcial por nombre") @RequestParam(required = false) String name,
            @Parameter(description = "Coincidencia parcial por código") @RequestParam(required = false) String code,
            @Parameter(description = "ID de categoría") @RequestParam(required = false) Long categoryId,
            @Parameter(description = "ID de tipo") @RequestParam(required = false) Long typeId,
            @Parameter(description = "ID de unidad de medida") @RequestParam(required = false) Long unitMeasurementId,
            @Parameter(description = "Precio mínimo") @RequestParam(required = false) BigDecimal minPrice,
            @Parameter(description = "Precio máximo") @RequestParam(required = false) BigDecimal maxPrice,
            @Parameter(description = "Estado activo/inactivo") @RequestParam(required = false) Boolean status,
            @Parameter(description = "ID de almacén donde existe stock") @RequestParam(required = false) Long warehouseId
    ) {
        return productService.search(name, code, categoryId, typeId, unitMeasurementId, minPrice, maxPrice, status, warehouseId);
    }

    @DeleteMapping("/delete/{id}")
    @Operation(summary = "Eliminar producto", description = "Elimina un producto por ID (Solo ADMIN).")
    public void delete(@PathVariable Long id) {
        productService.delete(id);
    }
}
