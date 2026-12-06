package com.prueba.ecomerce.UnitMeasurement.Application.DTO;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class UnitMeasurementResponse {
    private Long id;

    private String name;

    private String abbreviation;
}
