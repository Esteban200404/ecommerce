package com.prueba.ecomerce.User.Application.DTO;

import com.prueba.ecomerce.User.Domain.Entity.Role;

public record UserRequest(
        String name,
        String email,
        String password,
        Boolean active,
        Role role
) {
}
