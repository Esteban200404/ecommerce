package com.prueba.ecomerce.Product.Domain.Repository;

import com.prueba.ecomerce.Product.Domain.Entity.ProductWarehouse;
import com.prueba.ecomerce.Product.Domain.Entity.Products;
import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

public final class ProductSpecification {

    private ProductSpecification() {
    }

    public static Specification<Products> filterBy(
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
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (name != null && !name.isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("name")), "%" + name.trim().toLowerCase() + "%"));
            }
            if (code != null && !code.isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("code")), "%" + code.trim().toLowerCase() + "%"));
            }
            if (categoryId != null) {
                predicates.add(cb.equal(root.get("category").get("id"), categoryId));
            }
            if (typeId != null) {
                predicates.add(cb.equal(root.get("type").get("id"), typeId));
            }
            if (unitMeasurementId != null) {
                predicates.add(cb.equal(root.get("unitMeasurement").get("id"), unitMeasurementId));
            }
            if (minPrice != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("price"), minPrice));
            }
            if (maxPrice != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("price"), maxPrice));
            }
            if (status != null) {
                predicates.add(cb.equal(root.get("status"), status));
            }
            if (warehouseId != null) {
                Join<Products, ProductWarehouse> pwJoin = root.join("productWarehouses");
                predicates.add(cb.equal(pwJoin.get("warehouse").get("id"), warehouseId));
                if (query != null) {
                    query.distinct(true);
                }
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}
