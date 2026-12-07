package com.prueba.ecomerce.Movement.Domain.Repository;

import com.prueba.ecomerce.Movement.Domain.Entity.Movement;
import com.prueba.ecomerce.Movement.Domain.Entity.MovementType;
import com.prueba.ecomerce.User.Domain.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Repository
public interface MovementRepository extends JpaRepository<Movement, UUID> {

    List<Movement> findAllByReference(UUID reference);

    List<Movement> findAllByOrderByCreatedAtDesc();

    @Query("""
        SELECT COUNT(DISTINCT m.reference)
        FROM Movement m
        WHERE m.user = :user
        AND m.movementType = :movementType
        AND m.createdAt >= :initialDate
    """)
    long countCustomerPurchases(
            @Param("user") User user,
            @Param("movementType") MovementType movementType,
            @Param("initialDate") LocalDateTime initialDate
    );
}
