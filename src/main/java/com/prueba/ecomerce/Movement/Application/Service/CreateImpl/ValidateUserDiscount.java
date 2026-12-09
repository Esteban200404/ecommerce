package com.prueba.ecomerce.Movement.Application.Service.CreateImpl;

import com.prueba.ecomerce.Movement.Application.DTO.MovementRequest;
import com.prueba.ecomerce.Movement.Application.DTO.MovementResponse;
import com.prueba.ecomerce.Movement.Domain.Entity.Movement;
import com.prueba.ecomerce.Movement.Domain.Entity.MovementType;
import com.prueba.ecomerce.Movement.Domain.Repository.MovementRepository;
import com.prueba.ecomerce.User.Domain.Entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;
@Component
@Order(4)
@RequiredArgsConstructor
public class ValidateUserDiscount implements MovementCreateMap{
    private final MovementRepository movementRepository;

    private static final int MIN_PURCHASES = 10;
    private static final int PERIOD_MONTHS = 6;

    private static final BigDecimal FREQUENT_CUSTOMER_DISCOUNT =
            new BigDecimal("5");

    @Override
    public void setData(
            List<MovementRequest> request,
            MovementResponse response,
            List<Movement> entities
    ) {

        if (entities == null || entities.isEmpty()) {
            return;
        }

        // Obtener el usuario asociado a los movimientos
        User user = entities.get(0).getUser();

        if (user == null) {
            return;
        }

        // Consultar las compras realizadas durante los últimos 6 meses
        LocalDateTime initialDate =
                LocalDateTime.now().minusMonths(PERIOD_MONTHS);

        long purchases = movementRepository.countCustomerPurchases(
                user,
                MovementType.BOUGHT,
                initialDate
        );

        // Validar si es cliente frecuente
        if (purchases < MIN_PURCHASES) {
            return;
        }

        // Aplicar el descuento adicional del 5 % (solo si está dentro del rango de promoción vigente)
        for (Movement movement : entities) {
            if (movement.getDiscountParam() == null) {
                continue;
            }

            BigDecimal subtotal = movement.getProductPrice()
                    .multiply(BigDecimal.valueOf(movement.getQuantity()));

            BigDecimal currentDiscountPercentage =
                    movement.getDiscountPercentage() != null
                            ? movement.getDiscountPercentage()
                            : BigDecimal.ZERO;

            BigDecimal totalDiscountPercentage =
                    currentDiscountPercentage.add(FREQUENT_CUSTOMER_DISCOUNT);

            if (totalDiscountPercentage.compareTo(new BigDecimal("100")) > 0) {
                throw new IllegalStateException(
                        "El descuento total no puede superar el 100 %"
                );
            }

            BigDecimal discountAmount = subtotal
                    .multiply(totalDiscountPercentage)
                    .divide(new BigDecimal("100"), 2, RoundingMode.HALF_UP);

            BigDecimal finalPrice = subtotal.subtract(discountAmount);

            movement.setDiscountPercentage(totalDiscountPercentage);
            movement.setDiscountAmount(discountAmount);
            movement.setFinalPrice(finalPrice);
        }
    }
}
