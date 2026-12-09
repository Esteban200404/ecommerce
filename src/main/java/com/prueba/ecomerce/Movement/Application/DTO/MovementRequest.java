package com.prueba.ecomerce.Movement.Application.DTO;

public record MovementRequest(
        Long productId,
        Integer quantity,
        Boolean randomOrder
) {
    public MovementRequest(Long productId, Integer quantity) {
        this(productId, quantity, false);
    }
}
