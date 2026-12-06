package com.prueba.ecomerce.Warehouse.Domain.Repository;

import com.prueba.ecomerce.Warehouse.Domain.Entity.Warehouse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface WarehouseRepository extends JpaRepository<Warehouse, Long> {
}
