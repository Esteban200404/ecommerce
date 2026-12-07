package com.prueba.ecomerce.Audit.Application.DTO;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class AuditResponse {
    private Long id;
    private UUID movementId;
    private Long userId;
    private String action;
    private String oldValues;
    private String newValues;
    private LocalDateTime changedAt;
}
