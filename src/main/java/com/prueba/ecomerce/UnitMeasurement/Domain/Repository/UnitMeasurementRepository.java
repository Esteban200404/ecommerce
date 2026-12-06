package com.prueba.ecomerce.UnitMeasurement.Domain.Repository;

import com.prueba.ecomerce.UnitMeasurement.Domain.Entity.UnitMeasurement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UnitMeasurementRepository extends JpaRepository<UnitMeasurement, Long> {

}
