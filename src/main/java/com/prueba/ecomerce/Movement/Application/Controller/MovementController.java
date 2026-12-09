package com.prueba.ecomerce.Movement.Application.Controller;

import com.prueba.ecomerce.Movement.Application.DTO.MovementAuditResponse;
import com.prueba.ecomerce.Movement.Application.DTO.MovementRequest;
import com.prueba.ecomerce.Movement.Application.DTO.MovementResponse;
import com.prueba.ecomerce.Movement.Application.DTO.TopCustomerResponse;
import com.prueba.ecomerce.Movement.Application.DTO.TopProductResponse;
import com.prueba.ecomerce.Movement.Application.Service.MovementService;
import com.prueba.ecomerce.Product.Application.DTO.ProductResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/movement")
@RequiredArgsConstructor
@Tag(name = "Movements", description = "Registro de compras, consulta por referencia, historial y reportes Top 5")
public class MovementController {

    private final MovementService movementService;

    @PostMapping("/buy")
    @Operation(summary = "Registrar compra", description = "Procesa una compra de productos aplicando descuentos y descontando inventario.")
    public MovementResponse buy(@RequestBody List<MovementRequest> requests) {
        return movementService.create(requests);
    }

    @GetMapping("/random-preview")
    @Operation(summary = "Generar sugerencia de pedido aleatorio", description = "Selecciona aleatoriamente entre 1 y 3 productos activos con stock para agregarlos al carrito sin registrar aún la compra (1 sola oportunidad por usuario).")
    public List<ProductResponse> getRandomOrderPreview() {
        return movementService.generateRandomOrderPreview();
    }

    @GetMapping("/random-status")
    @Operation(summary = "Consultar estado de descuentos y pedido aleatorio", description = "Retorna si el usuario ya usó el pedido aleatorio, si existe promoción vigente, su porcentaje y si aplica bono de cliente frecuente.")
    public Map<String, Object> getRandomOrderStatus() {
        return movementService.getDiscountStatus();
    }

    @GetMapping("/get/{reference}")
    @Operation(summary = "Consultar compra por referencia", description = "Obtiene el detalle de una compra a partir de su UUID de referencia.")
    public MovementResponse getByReference(@PathVariable UUID reference) {
        return movementService.getByReference(reference);
    }

    @GetMapping("/get-all")
    @Operation(summary = "Listar historial de movimientos", description = "Retorna todos los movimientos ordenados del más reciente al más antiguo (Solo ADMIN).")
    public List<MovementAuditResponse> getAll() {
        return movementService.getAllAudit();
    }

    @GetMapping("/reports/top-products")
    @Operation(summary = "Top 5 productos más vendidos", description = "Retorna los 5 productos con mayor cantidad de unidades vendidas (Solo ADMIN).")
    public List<TopProductResponse> getTop5Products() {
        return movementService.getTop5SellingProducts();
    }

    @GetMapping("/reports/top-customers")
    @Operation(summary = "Top 5 clientes frecuentes", description = "Retorna los 5 clientes con mayor número de compras realizadas (Solo ADMIN).")
    public List<TopCustomerResponse> getTop5Customers() {
        return movementService.getTop5FrequentCustomers();
    }

}
