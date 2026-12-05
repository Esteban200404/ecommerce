package com.prueba.ecomerce.User.Domain.Entity;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum Role {
    ADMIN("Administrador"),
    DEFAULT("Por defecto");
    private final String value;
}
