package com.prueba.ecomerce.DiscountParam.Domain.Repository;

import com.prueba.ecomerce.DiscountParam.Domain.Entity.DiscountParam;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.Optional;

@Repository
public interface DiscountRepository extends JpaRepository<DiscountParam,Long> {

    Optional<DiscountParam>
    findFirstByStatusTrueAndInitialDateLessThanEqualAndFinalDateGreaterThanEqual(
            LocalDateTime now,
            LocalDateTime now2
    );
}
