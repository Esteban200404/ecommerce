package com.prueba.ecomerce.Warehouse.Application.DTO;

public record WarehouseRequest(
        String name,
        String description,
        String location,
        Boolean status
) {
}
