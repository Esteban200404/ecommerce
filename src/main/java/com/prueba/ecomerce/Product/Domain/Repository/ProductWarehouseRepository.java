package com.prueba.ecomerce.Product.Domain.Repository;

import com.prueba.ecomerce.Product.Domain.Entity.ProductWarehouse;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductWarehouseRepository
        extends JpaRepository<ProductWarehouse, Long> {

    List<ProductWarehouse> findAllByProducts_Id(Long productId);
}
