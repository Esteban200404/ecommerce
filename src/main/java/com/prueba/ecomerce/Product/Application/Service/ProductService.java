package com.prueba.ecomerce.Product.Application.Service;

import com.prueba.ecomerce.Infraestructure.Exception.CustomException;
import com.prueba.ecomerce.Product.Application.DTO.ProductRequest;
import com.prueba.ecomerce.Product.Application.DTO.ProductResponse;
import com.prueba.ecomerce.Product.Application.Service.CreateImpl.ProductCreateMap;
import com.prueba.ecomerce.Product.Domain.Entity.Products;
import com.prueba.ecomerce.Product.Domain.Mapper.ProductMapper;
import com.prueba.ecomerce.Product.Domain.Repository.ProductRepository;
import com.prueba.ecomerce.Product.Domain.Repository.ProductSpecification;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {
    private final ProductRepository productRepository;
    private final ProductMapper productMapper;
    private final List<ProductCreateMap> productCreates;

    @Transactional
    public ProductResponse create(ProductRequest request){
        Products toSave = productMapper.toEntity(request);
        setProductCreates(toSave,request, false);
        Products saved = productRepository.save(toSave);
        return productMapper.toResponse(saved);
    }

    @Transactional
    public ProductResponse update(ProductRequest request, Long id){
        Products toUpdate = getById(id);
        productMapper.update(toUpdate, request);
        setProductCreates(toUpdate,request, true);
        return  productMapper.toResponse(toUpdate);
    }

    public List<ProductResponse> getAll(){
        List<Products> products = productRepository.findAll();
        return productMapper.toResponses(products);
    }

    public List<ProductResponse> search(
            String name,
            String code,
            Long categoryId,
            Long typeId,
            Long unitMeasurementId,
            BigDecimal minPrice,
            BigDecimal maxPrice,
            Boolean status,
            Long warehouseId
    ) {
        List<Products> products = productRepository.findAll(
                ProductSpecification.filterBy(
                        name, code, categoryId, typeId, unitMeasurementId, minPrice, maxPrice, status, warehouseId
                )
        );
        return productMapper.toResponses(products);
    }

    public void delete(Long id){
        try {
            productRepository.deleteById(id);

        }catch (Exception e){
            throw  new CustomException(e.getMessage());
        }
    }


    private Products getById(Long id){
        return productRepository.findById(id).orElseThrow(
                () -> new CustomException("Category not found")
        );
    }

    private void setProductCreates(Products entity, ProductRequest request , Boolean isUpdate){
        productCreates.forEach(
                productCreate -> productCreate.setData(entity,request, isUpdate)
        );
    }
}
