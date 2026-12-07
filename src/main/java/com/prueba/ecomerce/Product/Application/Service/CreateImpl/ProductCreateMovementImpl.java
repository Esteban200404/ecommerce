package com.prueba.ecomerce.Product.Application.Service.CreateImpl;

import com.prueba.ecomerce.Movement.Domain.Entity.Movement;
import com.prueba.ecomerce.Movement.Domain.Entity.MovementType;
import com.prueba.ecomerce.Movement.Domain.Repository.MovementRepository;
import com.prueba.ecomerce.Product.Application.DTO.ProductRequest;
import com.prueba.ecomerce.Product.Domain.Entity.Products;
import lombok.RequiredArgsConstructor;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Component
@Order(1)
@RequiredArgsConstructor
public class ProductCreateMovementImpl implements ProductCreateMap {

    private final MovementRepository movementRepository;

    @Override
    public void setData(Products entity, ProductRequest request , Boolean isUpdate) {
        if(isUpdate) return;
        entity.getProductWarehouses().forEach(productWarehouse -> {

            Movement movement = new Movement();

            movement.setProducts(entity);
            movement.setWarehouse(productWarehouse.getWarehouse());
            movement.setMovementType(MovementType.CREATED);
            movement.setQuantity(
                    Math.toIntExact(productWarehouse.getCurrentStock())
            );
            movement.setProductPrice(entity.getPrice());
            movement.setDescription(
                    "Creación de producto: " + entity.getName()
            );

            movementRepository.save(movement);
        });
    }
}
