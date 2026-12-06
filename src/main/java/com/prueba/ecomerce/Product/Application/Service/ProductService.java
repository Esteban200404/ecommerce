package com.prueba.ecomerce.Product.Application.Service;

import com.prueba.ecomerce.Infraestructure.Exception.CustomException;
import com.prueba.ecomerce.Product.Application.DTO.ProductRequest;
import com.prueba.ecomerce.Product.Application.DTO.ProductResponse;
import com.prueba.ecomerce.Product.Application.Service.CreateImpl.ProductCreateImpl;
import com.prueba.ecomerce.Product.Domain.Entity.Products;
import com.prueba.ecomerce.Product.Domain.Mapper.ProductMapper;
import com.prueba.ecomerce.Product.Domain.Repository.ProductRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {
    private final ProductRepository productRepository;
    private final ProductMapper productMapper;
    private final List<ProductCreateImpl> productCreates;

    public ProductResponse create(ProductRequest request){
        try {


        Products toSave = productMapper.toEntity(request);
        setProductCreates(toSave,request);
        Products saved = productRepository.save(toSave);
        return productMapper.toResponse(saved);
        }catch (Exception e){
            System.out.println(e.getMessage());
            e.printStackTrace();
            return null;
        }
    }

    @Transactional
    public ProductResponse update(ProductRequest request, Long id){
        Products toUpdate = getById(id);
        productMapper.update(toUpdate, request);
        setProductCreates(toUpdate,request);
        return  productMapper.toResponse(toUpdate);
    }

    public List<ProductResponse> getAll(){
        List<Products> categories = productRepository.findAll();
        return productMapper.toResponses(categories);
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

    private void setProductCreates(Products entity, ProductRequest request){
        productCreates.forEach(
                productCreate -> productCreate.setData(entity,request)
        );
    }
}
