package com.prueba.ecomerce.Product.Domain.Mapper;

import com.prueba.ecomerce.Category.Domain.Entity.Category;
import com.prueba.ecomerce.Category.Domain.Repository.CategoryRepository;
import com.prueba.ecomerce.Infraestructure.Exception.CustomException;
import com.prueba.ecomerce.Product.Application.DTO.ProductRequest;
import com.prueba.ecomerce.Product.Application.DTO.ProductResponse;
import com.prueba.ecomerce.Product.Domain.Entity.Products;
import com.prueba.ecomerce.Type.Domain.Entity.Type;
import com.prueba.ecomerce.Type.Domain.Repository.TypeRepository;
import com.prueba.ecomerce.UnitMeasurement.Domain.Entity.UnitMeasurement;
import com.prueba.ecomerce.UnitMeasurement.Domain.Repository.UnitMeasurementRepository;
import lombok.RequiredArgsConstructor;
import org.mapstruct.*;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@Mapper(componentModel = "spring", nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
public abstract class ProductMapper {

    @Autowired
    protected  TypeRepository typeRepository;
    @Autowired

    protected  CategoryRepository categoryRepository;
    @Autowired

    protected  UnitMeasurementRepository unitMeasurementRepository;

    //crear
    @Mapping(target = "type", source = "typeId", qualifiedByName = "mapType")
    @Mapping(target = "category", source = "categoryId", qualifiedByName = "mapCategory")
    @Mapping(target = "unitMeasurement", source = "unitMeasurementId", qualifiedByName = "mapUnitMeasurement")
    public abstract Products toEntity(ProductRequest request);


    //actualizar
    @Mapping(target = "type", source = "typeId", qualifiedByName = "mapType")
    @Mapping(target = "category", source = "categoryId", qualifiedByName = "mapCategory")
    @Mapping(target = "unitMeasurement", source = "unitMeasurementId", qualifiedByName = "mapUnitMeasurement")
    public abstract void update(
            @MappingTarget Products product,
            ProductRequest request
    );

    public abstract List<ProductResponse> toResponses(List<Products> entities);

    public abstract ProductResponse toResponse(Products entity);


    //mapear relaciones
    @Named("mapType")
    protected Type mapType(Long typeId) {
        if (typeId == null) {
            return null;
        }

        return typeRepository.findById(typeId)
                .orElseThrow(() -> new CustomException(
                        "Type not found with id: " + typeId
                ));
    }

    @Named("mapCategory")
    protected Category mapCategory(Long categoryId) {
        if (categoryId == null) {
            return null;
        }

        return categoryRepository.findById(categoryId)
                .orElseThrow(() -> new CustomException(
                        "Category not found with id: " + categoryId
                ));
    }

    @Named("mapUnitMeasurement")
    protected UnitMeasurement mapUnitMeasurement(Long unitMeasurementId) {
        if (unitMeasurementId == null) {
            return null;
        }

        return unitMeasurementRepository.findById(unitMeasurementId)
                .orElseThrow(() -> new CustomException(
                        "UnitMeasurement not found with id: " + unitMeasurementId
                ));
    }


}
