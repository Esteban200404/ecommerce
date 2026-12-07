package com.prueba.ecomerce.Movement.Application.Service.CreateImpl;

import com.prueba.ecomerce.DiscountParam.Domain.Entity.DiscountParam;
import com.prueba.ecomerce.DiscountParam.Domain.Repository.DiscountRepository;
import com.prueba.ecomerce.Movement.Application.DTO.MovementRequest;
import com.prueba.ecomerce.Movement.Application.DTO.MovementResponse;
import com.prueba.ecomerce.Movement.Domain.Entity.Movement;
import lombok.RequiredArgsConstructor;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Component
@RequiredArgsConstructor
@Order(1)
public class ValidateDiscountMovement implements MovementCreateMap{

    private final DiscountRepository discountRepository;

    @Override
    public void setData(
            List<MovementRequest> request,
            MovementResponse response,
            List<Movement> entities
    ) {

        if (entities.isEmpty()) return;

        // Fecha actual según la zona horaria del servidor
        LocalDateTime now = LocalDateTime.now();

        // Buscar promoción vigente
        Optional<DiscountParam> discountOptional =
                discountRepository
                        .findFirstByStatusTrueAndInitialDateLessThanEqualAndFinalDateGreaterThanEqual(
                                now, now
                        );

        DiscountParam discountParam = discountOptional.orElse(null);

        // Obtener porcentaje o cero si no existe promoción
        BigDecimal percentage = discountParam != null
                ? discountParam.getDiscount()
                : BigDecimal.ZERO;

        // Validar porcentaje
        if (percentage.compareTo(BigDecimal.ZERO) < 0 ||
                percentage.compareTo(BigDecimal.valueOf(100)) > 0) {
            throw new IllegalArgumentException(
                    "El porcentaje de descuento debe estar entre 0 y 100"
            );
        }

        for (Movement movement : entities) {

            // Subtotal del movimiento
            BigDecimal subtotal = movement.getProductPrice()
                    .multiply(BigDecimal.valueOf(movement.getQuantity()));

            // Calcular descuento
            BigDecimal discountAmount = subtotal
                    .multiply(percentage)
                    .divide(
                            BigDecimal.valueOf(100),
                            2,
                            RoundingMode.HALF_UP
                    );

            // Total después del descuento
            BigDecimal finalPrice = subtotal.subtract(discountAmount);

            // Guardar información financiera
            movement.setDiscountPercentage(percentage);
            movement.setDiscountAmount(discountAmount);
            movement.setFinalPrice(finalPrice);

            // Asociar promoción aplicada
            movement.setDiscountParam(discountParam);
        }
    }
}
