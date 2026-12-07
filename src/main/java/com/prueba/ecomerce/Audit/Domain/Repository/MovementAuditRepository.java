package com.prueba.ecomerce.Audit.Domain.Repository;

import com.prueba.ecomerce.Audit.Domain.Entity.MovementAudit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MovementAuditRepository extends JpaRepository<MovementAudit, Long> {
    List<MovementAudit> findAllByOrderByChangedAtDesc();
}
