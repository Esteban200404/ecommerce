package com.prueba.ecomerce.UnitMeasurement.Application.DTO;

public record UnitMeasurementRequest(
        String name,
        String abbreviation,
        Boolean status
) {
}
