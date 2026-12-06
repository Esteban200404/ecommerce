package com.prueba.ecomerce.Category.Application.DTO;

public record CategoryRequest(
        String name,
        String description,
        Boolean status
) {
}
