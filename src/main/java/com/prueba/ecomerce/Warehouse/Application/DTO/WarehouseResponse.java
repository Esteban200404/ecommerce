package com.prueba.ecomerce.Warehouse.Application.DTO;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class WarehouseResponse {
    private Long id;

    private String name;

    private String description;

    private String location;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    private Boolean status;
}
