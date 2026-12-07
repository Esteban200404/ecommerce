package com.prueba.ecomerce.Auth.Application.DTO;

public record LoginResponse(
        String accessToken,
        String tokenType
) {}
