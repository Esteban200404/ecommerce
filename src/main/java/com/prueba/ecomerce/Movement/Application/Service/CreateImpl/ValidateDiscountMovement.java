package com.prueba.ecomerce.Movement.Application.Service.CreateImpl;

import com.prueba.ecomerce.Auth.Domain.CustomUserDetails;
import com.prueba.ecomerce.DiscountParam.Domain.Entity.DiscountParam;
import com.prueba.ecomerce.DiscountParam.Domain.Repository.DiscountRepository;
import com.prueba.ecomerce.Infraestructure.Exception.CustomException;
import com.prueba.ecomerce.Movement.Application.DTO.MovementRequest;
import com.prueba.ecomerce.Movement.Application.DTO.MovementResponse;
import com.prueba.ecomerce.Movement.Domain.Entity.Movement;
import com.prueba.ecomerce.Movement.Domain.Repository.MovementRepository;
import com.prueba.ecomerce.User.Domain.Entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.core.annotation.Order;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Component
@RequiredArgsConstructor
@Order(1)
public class ValidateDiscountMovement implements MovementCreateMap {

    public static final String RANDOM_ORDER_PREFIX = "Pedido aleatorio";
    private static final BigDecimal RANDOM_ORDER_DISCOUNT = new BigDecimal("50");

    private final DiscountRepository discountRepository;
    private final MovementRepository movementRepository;

    @Override
    public void setData(
            List<MovementRequest> request,
            MovementResponse response,
            List<Movement> entities
    ) {
        if (entities.isEmpty()) return;

        boolean isRandomOrder = request != null && request.stream()
                .anyMatch(item -> Boolean.TRUE.equals(item.randomOrder()));

        // Validar que el usuario solo tenga UNA oportunidad de pedido aleatorio
        if (isRandomOrder) {
            User currentUser = resolveAuthenticatedUser();
            if (currentUser != null
                    && movementRepository.existsByUserAndDescriptionStartingWith(currentUser, RANDOM_ORDER_PREFIX)) {
                throw new CustomException("Ya utilizaste tu única oportunidad de pedido aleatorio con 50% de descuento");
            }
        }

        LocalDateTime now = LocalDateTime.now();

        // Buscar promoción vigente dentro del rango de tiempo parametrizado
        Optional<DiscountParam> discountOptional =
                discountRepository
                        .findFirstByStatusTrueAndInitialDateLessThanEqualAndFinalDateGreaterThanEqual(
                                now, now
                        );

        DiscountParam discountParam = discountOptional.orElse(null);

        // Los descuentos SOLO aplican si la orden queda dentro del rango de tiempo definido
        BigDecimal percentage;
        if (discountParam == null) {
            percentage = BigDecimal.ZERO;
        } else if (isRandomOrder) {
            percentage = RANDOM_ORDER_DISCOUNT;
        } else {
            percentage = discountParam.getDiscount();
        }

        if (percentage.compareTo(BigDecimal.ZERO) < 0 ||
                percentage.compareTo(BigDecimal.valueOf(100)) > 0) {
            throw new IllegalArgumentException(
                    "El porcentaje de descuento debe estar entre 0 y 100"
            );
        }

        for (Movement movement : entities) {
            BigDecimal subtotal = movement.getProductPrice()
                    .multiply(BigDecimal.valueOf(movement.getQuantity()));

            BigDecimal discountAmount = subtotal
                    .multiply(percentage)
                    .divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);

            BigDecimal finalPrice = subtotal.subtract(discountAmount);

            movement.setDiscountPercentage(percentage);
            movement.setDiscountAmount(discountAmount);
            movement.setFinalPrice(finalPrice);
            movement.setDiscountParam(discountParam);
            if (isRandomOrder) {
                movement.setDescription(RANDOM_ORDER_PREFIX + " (50% promo vigente)");
            }
        }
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
