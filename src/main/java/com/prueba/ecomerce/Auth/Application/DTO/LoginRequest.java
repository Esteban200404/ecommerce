package com.prueba.ecomerce.Auth.Application.DTO;

public record LoginRequest(
        String email,
        String password
) {}
