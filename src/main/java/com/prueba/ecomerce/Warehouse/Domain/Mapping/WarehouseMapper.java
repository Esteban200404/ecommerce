package com.prueba.ecomerce.Warehouse.Domain.Mapping;

import com.prueba.ecomerce.Warehouse.Application.DTO.WarehouseRequest;
import com.prueba.ecomerce.Warehouse.Application.DTO.WarehouseResponse;
import com.prueba.ecomerce.Warehouse.Domain.Entity.Warehouse;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

import java.util.List;

@Mapper(componentModel = "spring", nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
public interface WarehouseMapper {

    Warehouse toEntity(WarehouseRequest request);

    void update(@MappingTarget Warehouse entity, WarehouseRequest request);

    WarehouseResponse toResponse(Warehouse entity);

    List<WarehouseResponse> toResponses(List<Warehouse> entities);

}
