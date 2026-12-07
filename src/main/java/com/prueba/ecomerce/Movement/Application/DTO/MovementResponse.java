package com.prueba.ecomerce.Movement.Application.DTO;


import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.prueba.ecomerce.Product.Application.DTO.ProductResponse;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class MovementResponse {

    private String message;

    private BigDecimal subtotal;

    private BigDecimal discountPercentage;

    private BigDecimal discountAmount;

    private BigDecimal totalPrice;

    private List<MovementProduct> movementProducts;

    @Getter
    @Setter
    @AllArgsConstructor
    @NoArgsConstructor
    public static class MovementProduct {

        private ProductResponse productResponse;

        private Integer quantity;

        private BigDecimal unitaryPrice;

        private BigDecimal subtotal;

        private BigDecimal discountAmount;

        private BigDecimal totalPrice;
    }
}
