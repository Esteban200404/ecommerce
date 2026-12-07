package com.prueba.ecomerce.Audit.Application.Controller;

import com.prueba.ecomerce.Audit.Application.DTO.AuditResponse;
import com.prueba.ecomerce.Audit.Application.Service.MovementAuditService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/audit")
@RequiredArgsConstructor
@Tag(name = "Audit", description = "Consulta de auditoría sobre dbo.movement_audit")
public class MovementAuditController {

    private final MovementAuditService movementAuditService;

    @GetMapping("/get-all")
    public List<AuditResponse> getAll() {
        return movementAuditService.getAll();
    }
}
