package com.prueba.ecomerce.Product.Application.Service.CreateImpl;

import com.prueba.ecomerce.Product.Application.DTO.ProductRequest;
import com.prueba.ecomerce.Product.Domain.Entity.Products;

public interface ProductCreateImpl {

    void setData(Products entity, ProductRequest request, Boolean isUpdate);
}
