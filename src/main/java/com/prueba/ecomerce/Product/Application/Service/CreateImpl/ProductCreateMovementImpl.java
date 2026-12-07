package com.prueba.ecomerce.Product.Application.Service.CreateImpl;

import com.prueba.ecomerce.Auth.Domain.CustomUserDetails;
import com.prueba.ecomerce.Movement.Domain.Entity.Movement;
import com.prueba.ecomerce.Movement.Domain.Entity.MovementType;
import com.prueba.ecomerce.Movement.Domain.Repository.MovementRepository;
import com.prueba.ecomerce.Product.Application.DTO.ProductRequest;
import com.prueba.ecomerce.Product.Domain.Entity.Products;
import com.prueba.ecomerce.Product.Domain.Repository.ProductRepository;
import com.prueba.ecomerce.User.Domain.Entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.core.annotation.Order;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.UUID;

@Component
@Order(1)
@RequiredArgsConstructor
public class ProductCreateMovementImpl implements ProductCreateMap {

    private final MovementRepository movementRepository;
    private final ProductRepository productRepository;

    @Override
    public void setData(Products entity, ProductRequest request, Boolean isUpdate) {
        if (isUpdate) return;

        Products savedProduct = entity.getId() == null
                ? productRepository.saveAndFlush(entity)
                : entity;

        User currentUser = resolveAuthenticatedUser();
        UUID batchReference = UUID.randomUUID();

        savedProduct.getProductWarehouses().forEach(productWarehouse -> {
            Movement movement = new Movement();
            int qty = Math.toIntExact(productWarehouse.getCurrentStock());

            movement.setProducts(savedProduct);
            movement.setWarehouse(productWarehouse.getWarehouse());
            movement.setUser(currentUser);
            movement.setMovementType(MovementType.CREATED);
            movement.setReference(batchReference);
            movement.setQuantity(qty);
            movement.setProductPrice(savedProduct.getPrice());
            movement.setDiscountPercentage(BigDecimal.ZERO);
            movement.setDiscountAmount(BigDecimal.ZERO);
            movement.setFinalPrice(savedProduct.getPrice().multiply(BigDecimal.valueOf(qty)));
            movement.setDescription("Creación de producto: " + savedProduct.getName());

            movementRepository.save(movement);
        });
    }

    private User resolveAuthenticatedUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null
                && authentication.isAuthenticated()
                && authentication.getPrincipal() instanceof CustomUserDetails userDetails) {
            return userDetails.getUser();
        }
        return null;
    }
}
