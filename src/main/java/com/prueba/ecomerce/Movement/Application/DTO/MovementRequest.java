package com.prueba.ecomerce.Movement.Application.DTO;

public record MovementRequest (
        Long productId,
        Integer quantity
) {
}
