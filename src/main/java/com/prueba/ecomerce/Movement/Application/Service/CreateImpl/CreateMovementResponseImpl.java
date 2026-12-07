package com.prueba.ecomerce.Movement.Application.Service.CreateImpl;

import com.prueba.ecomerce.Movement.Application.DTO.MovementRequest;
import com.prueba.ecomerce.Movement.Application.DTO.MovementResponse;
import com.prueba.ecomerce.Movement.Domain.Entity.Movement;
import com.prueba.ecomerce.Product.Domain.Entity.Products;
import com.prueba.ecomerce.Product.Domain.Mapper.ProductMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
@Order(9999)
public class CreateMovementResponseImpl implements MovementCreateMap{
    private final ProductMapper productMapper;

    @Override
    public void setData(
            List<MovementRequest> request,
            MovementResponse response,
            List<Movement> entities
    ) {

        List<MovementResponse.MovementProduct> movementProducts =
                new ArrayList<>();

        BigDecimal subtotal = BigDecimal.ZERO;
        BigDecimal discountAmount = BigDecimal.ZERO;
        BigDecimal totalPrice = BigDecimal.ZERO;

        // Agrupar movimientos por producto
        Map<Long, List<Movement>> groupedMovements = entities.stream()
                .collect(Collectors.groupingBy(
                        movement -> movement.getProducts().getId(),
                        LinkedHashMap::new,
                        Collectors.toList()
                ));

        for (List<Movement> movements : groupedMovements.values()) {

            Movement movement = movements.get(0);

            Products product = movement.getProducts();

            // Sumar cantidades distribuidas entre almacenes
            int quantity = movements.stream()
                    .mapToInt(Movement::getQuantity)
                    .sum();

            // Precio unitario original
            BigDecimal unitaryPrice = movement.getProductPrice();

            // Acumular subtotal de los movimientos
            BigDecimal productSubtotal = movements.stream()
                    .map(m -> m.getProductPrice()
                            .multiply(BigDecimal.valueOf(m.getQuantity())))
                    .reduce(BigDecimal.ZERO, BigDecimal::add);

            // Obtener descuento aplicado
            BigDecimal productDiscount = movements.stream()
                    .map(Movement::getDiscountAmount)
                    .filter(Objects::nonNull)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);

            // Obtener total final almacenado
            BigDecimal productTotal = movements.stream()
                    .map(Movement::getFinalPrice)
                    .filter(Objects::nonNull)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);

            // Construir respuesta del producto
            MovementResponse.MovementProduct movementProduct =
                    new MovementResponse.MovementProduct();

            movementProduct.setProductResponse(
                    productMapper.toResponse(product)
            );

            movementProduct.setQuantity(quantity);
            movementProduct.setUnitaryPrice(unitaryPrice);
            movementProduct.setSubtotal(productSubtotal);
            movementProduct.setDiscountAmount(productDiscount);
            movementProduct.setTotalPrice(productTotal);

            movementProducts.add(movementProduct);

            // Acumular totales generales
            subtotal = subtotal.add(productSubtotal);
            discountAmount = discountAmount.add(productDiscount);
            totalPrice = totalPrice.add(productTotal);
        }

        // Obtener porcentaje general aplicado
        BigDecimal discountPercentage = BigDecimal.ZERO;

        if (subtotal.compareTo(BigDecimal.ZERO) > 0) {
            discountPercentage = discountAmount
                    .multiply(BigDecimal.valueOf(100))
                    .divide(subtotal, 2, RoundingMode.HALF_UP);
        }

        response.setMessage("Movimiento generado correctamente");
        response.setSubtotal(subtotal);
        response.setDiscountPercentage(discountPercentage);
        response.setDiscountAmount(discountAmount);
        response.setTotalPrice(totalPrice);
        response.setMovementProducts(movementProducts);
    }
}
