package com.prueba.ecomerce.Type.Domain.Mapping;

import com.prueba.ecomerce.Type.Application.DTO.TypeRequest;
import com.prueba.ecomerce.Type.Application.DTO.TypeResponse;
import com.prueba.ecomerce.Type.Domain.Entity.Type;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

import java.util.List;

@Mapper(componentModel = "spring", nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
public interface TypeMapper {

    Type toEntity(TypeRequest request);

    void update(@MappingTarget Type entity, TypeRequest request);

    TypeResponse toResponse(Type entity);

    List<TypeResponse> toResponses(List<Type> entities);

}
