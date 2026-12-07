package com.prueba.ecomerce.Movement.Application.Controller;

import com.prueba.ecomerce.Movement.Application.DTO.MovementAuditResponse;
import com.prueba.ecomerce.Movement.Application.DTO.MovementRequest;
import com.prueba.ecomerce.Movement.Application.DTO.MovementResponse;
import com.prueba.ecomerce.Movement.Application.Service.MovementService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/movement")
@RequiredArgsConstructor
@Tag(name = "Movements", description = "Registro de compras, consulta por referencia e historial")
public class MovementController {

    private final MovementService movementService;

    @PostMapping("/buy")
    public MovementResponse buy(@RequestBody List<MovementRequest> requests) {
        return movementService.create(requests);
    }

    @GetMapping("/get/{reference}")
    public MovementResponse getByReference(@PathVariable UUID reference) {
        return movementService.getByReference(reference);
    }

    @GetMapping("/get-all")
    public List<MovementAuditResponse> getAll() {
        return movementService.getAllAudit();
    }

}
