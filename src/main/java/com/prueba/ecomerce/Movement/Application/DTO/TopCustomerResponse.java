package com.prueba.ecomerce.Movement.Application.DTO;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class TopCustomerResponse {
    private Long userId;
    private String userName;
    private String userEmail;
    private Long purchaseCount;
    private Long totalItemsBought;
    private BigDecimal totalSpent;
}
