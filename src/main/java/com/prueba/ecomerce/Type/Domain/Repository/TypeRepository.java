package com.prueba.ecomerce.Type.Domain.Repository;

import com.prueba.ecomerce.Type.Domain.Entity.Type;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TypeRepository extends JpaRepository<Type, Long> {
}
