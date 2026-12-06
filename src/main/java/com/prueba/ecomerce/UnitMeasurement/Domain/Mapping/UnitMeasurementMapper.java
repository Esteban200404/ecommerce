package com.prueba.ecomerce.UnitMeasurement.Domain.Mapping;

import com.prueba.ecomerce.UnitMeasurement.Application.DTO.UnitMeasurementRequest;
import com.prueba.ecomerce.UnitMeasurement.Application.DTO.UnitMeasurementResponse;
import com.prueba.ecomerce.UnitMeasurement.Domain.Entity.UnitMeasurement;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

import java.util.List;

@Mapper(componentModel = "spring", nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
public interface UnitMeasurementMapper {
    UnitMeasurement toEntity(UnitMeasurementRequest request);

    void update (@MappingTarget UnitMeasurement entity, UnitMeasurementRequest request);

    UnitMeasurementResponse toResponse(UnitMeasurement entity);

    List<UnitMeasurementResponse>toResponses(List<UnitMeasurement> entities);

}
