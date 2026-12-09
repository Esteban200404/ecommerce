package com.prueba.ecomerce.Movement.Domain.Repository;

import com.prueba.ecomerce.Movement.Application.DTO.TopCustomerResponse;
import com.prueba.ecomerce.Movement.Application.DTO.TopProductResponse;
import com.prueba.ecomerce.Movement.Domain.Entity.Movement;
import com.prueba.ecomerce.Movement.Domain.Entity.MovementType;
import com.prueba.ecomerce.User.Domain.Entity.User;
import org.springframework.data.domain.Pageable;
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

    boolean existsByUserAndDescriptionStartingWith(User user, String descriptionPrefix);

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

    @Query("""
        SELECT new com.prueba.ecomerce.Movement.Application.DTO.TopProductResponse(
            p.id,
            p.code,
            p.name,
            c.name,
            SUM(CAST(m.quantity AS long)),
            COALESCE(SUM(m.finalPrice), SUM(m.productPrice * m.quantity))
        )
        FROM Movement m
        JOIN m.products p
        LEFT JOIN p.category c
        WHERE m.movementType = :movementType
        GROUP BY p.id, p.code, p.name, c.name
        ORDER BY SUM(CAST(m.quantity AS long)) DESC
    """)
    List<TopProductResponse> findTopSellingProducts(
            @Param("movementType") MovementType movementType,
            Pageable pageable
    );

    @Query("""
        SELECT new com.prueba.ecomerce.Movement.Application.DTO.TopCustomerResponse(
            u.id,
            u.name,
            u.email,
            COUNT(DISTINCT m.reference),
            SUM(CAST(m.quantity AS long)),
            COALESCE(SUM(m.finalPrice), SUM(m.productPrice * m.quantity))
        )
        FROM Movement m
        JOIN m.user u
        WHERE m.movementType = :movementType
        GROUP BY u.id, u.name, u.email
        ORDER BY COUNT(DISTINCT m.reference) DESC, COALESCE(SUM(m.finalPrice), SUM(m.productPrice * m.quantity)) DESC
    """)
    List<TopCustomerResponse> findTopFrequentCustomers(
            @Param("movementType") MovementType movementType,
            Pageable pageable
    );
}
