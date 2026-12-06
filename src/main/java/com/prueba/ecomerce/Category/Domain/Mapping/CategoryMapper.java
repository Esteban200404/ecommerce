package com.prueba.ecomerce.Category.Domain.Mapping;

import com.prueba.ecomerce.Category.Application.DTO.CategoryRequest;
import com.prueba.ecomerce.Category.Application.DTO.CategoryResponse;
import com.prueba.ecomerce.Category.Domain.Entity.Category;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

import java.util.List;

@Mapper(componentModel = "spring", nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
public interface CategoryMapper {

    Category toEntity(CategoryRequest request);

    void update (@MappingTarget Category entity, CategoryRequest request);

    CategoryResponse toResponse (Category entity);

    List<CategoryResponse>toResponses(List<Category> entities);

}
