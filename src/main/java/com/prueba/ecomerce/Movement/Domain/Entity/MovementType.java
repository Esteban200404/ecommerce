package com.prueba.ecomerce.Movement.Domain.Entity;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum MovementType {
    CREATED("Registro"),
    BOUGHT("Compra");
    private final String value;
}
