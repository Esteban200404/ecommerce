package com.prueba.ecomerce.Movement.Domain.Repository;

import com.prueba.ecomerce.Movement.Domain.Entity.Movement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface MovementRepository extends JpaRepository<Movement, UUID> {
}
