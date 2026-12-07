package com.prueba.ecomerce.Product.Domain.Repository;

import com.prueba.ecomerce.Product.Domain.Entity.Products;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Products, Long>, JpaSpecificationExecutor<Products> {

    @EntityGraph(attributePaths = {"type", "category", "unitMeasurement"})
    @Override
    List<Products> findAll();

    @EntityGraph(attributePaths = {"type", "category", "unitMeasurement"})
    @Override
    List<Products> findAll(Specification<Products> spec);
}
