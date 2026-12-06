package com.prueba.ecomerce.Product.Application.DTO;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.prueba.ecomerce.Category.Application.DTO.CategoryResponse;
import com.prueba.ecomerce.Type.Application.DTO.TypeResponse;
import com.prueba.ecomerce.UnitMeasurement.Application.DTO.UnitMeasurementResponse;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ProductResponse {
    private Long id;

    private String code;

    private String name;

    private String description;

    @JsonIgnoreProperties({"createdAt", "updatedAt", "status"})
    private TypeResponse type;

    @JsonIgnoreProperties({"createdAt", "updatedAt", "status"})
    private CategoryResponse category;

    @JsonIgnoreProperties({"createdAt", "updatedAt", "status"})
    private UnitMeasurementResponse unitMeasurement;

    private String minstock;

    private String maxstock;

    private Boolean status;
}
