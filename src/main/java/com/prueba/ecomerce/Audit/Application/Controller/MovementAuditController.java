package com.prueba.ecomerce.Audit.Application.Controller;

import com.prueba.ecomerce.Audit.Application.DTO.AuditResponse;
import com.prueba.ecomerce.Audit.Application.Service.MovementAuditService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/audit")
@RequiredArgsConstructor
public class MovementAuditController {

    private final MovementAuditService movementAuditService;

    @GetMapping("/get-all")
    public List<AuditResponse> getAll() {
        return movementAuditService.getAll();
    }
}
