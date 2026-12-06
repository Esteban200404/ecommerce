package com.prueba.ecomerce.Category.Domain.Repository;

import com.prueba.ecomerce.Category.Domain.Entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
}
