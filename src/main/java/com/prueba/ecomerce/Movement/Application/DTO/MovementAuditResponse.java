package com.prueba.ecomerce.Movement.Application.DTO;

import com.prueba.ecomerce.Movement.Domain.Entity.MovementType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class MovementAuditResponse {
    private UUID id;
    private UUID reference;
    private MovementType movementType;
    private String movementTypeLabel;
    private String productCode;
    private String productName;
    private String warehouseName;
    private String userName;
    private String userEmail;
    private Integer quantity;
    private BigDecimal productPrice;
    private BigDecimal discountPercentage;
    private BigDecimal discountAmount;
    private BigDecimal finalPrice;
    private String description;
    private LocalDateTime createdAt;
}
