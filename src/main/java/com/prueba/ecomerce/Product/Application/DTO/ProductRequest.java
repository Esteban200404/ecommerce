package com.prueba.ecomerce.Product.Application.DTO;

import jakarta.persistence.Column;
import jakarta.persistence.Lob;

import java.math.BigDecimal;
import java.util.List;

public record ProductRequest(
        Long id,

        String code,

        String name,

        String description,

        Long typeId,

        Long categoryId,

        Long unitMeasurementId,

        String minstock,

        String maxstock,

        BigDecimal price,

        String photo,

        Boolean status,

        List<ProductWarehouseRequest> productWarehouseRequests
) {
    public record ProductWarehouseRequest(
            Long warehouseId,
            Long currentStock,
            Long commitedStock
    ){

    }
}
