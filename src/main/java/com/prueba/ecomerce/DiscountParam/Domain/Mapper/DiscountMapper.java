package com.prueba.ecomerce.DiscountParam.Domain.Mapper;

import com.prueba.ecomerce.DiscountParam.Application.DTO.DiscountParamRequest;
import com.prueba.ecomerce.DiscountParam.Application.DTO.DiscountParamResponse;
import com.prueba.ecomerce.DiscountParam.Domain.Entity.DiscountParam;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

import java.util.List;

@Mapper(componentModel = "spring", nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
public interface DiscountMapper {

    DiscountParam toEntity(DiscountParamRequest request);

    DiscountParamResponse toResponse(DiscountParam entity);

    List<DiscountParamResponse> toResponseList(List<DiscountParam> entities);

    void update (@MappingTarget DiscountParam entity, DiscountParamRequest request);
}
