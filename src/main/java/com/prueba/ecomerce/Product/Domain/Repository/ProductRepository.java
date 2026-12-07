package com.prueba.ecomerce.Product.Domain.Repository;

import com.prueba.ecomerce.Product.Domain.Entity.Products;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Products,Long> {

    @EntityGraph(attributePaths = {"type", "category", "unitMeasurement"})
    @Override
    List<Products> findAll();
}
